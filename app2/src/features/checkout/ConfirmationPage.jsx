import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { getOrder } from '../../services/orders';
import { getPaymentStatus } from '../../services/mpago/payments';
import { formatBRL } from '../../utils/currency';

export function ConfirmationPage() {
  const { orderId } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState(location.state?.payment?.status || 'pending');
  const [loading, setLoading] = useState(true);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [pix] = useState(location.state?.pix || null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getOrder(orderId);
        setOrder(data);
        if (data.payment?.status) {
          setStatus(data.payment.status);
        }
      } catch (error) {
        console.error('Erro ao buscar pedido', error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [orderId]);

  const checkStatus = async () => {
    if (!location.state?.payment?.paymentId) return;
    setCheckingStatus(true);
    try {
      const response = await getPaymentStatus(location.state.payment.paymentId);
      setStatus(response.status);
    } catch (error) {
      console.error('Erro ao consultar status', error);
    } finally {
      setCheckingStatus(false);
    }
  };

  if (loading) {
    return (
      <section className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-3">Carregando pedido...</p>
      </section>
    );
  }

  if (!order) {
    return (
      <section className="container py-5 text-center">
        <h1 className="h4">Pedido não encontrado</h1>
        <p className="text-muted">Verifique o código do pedido informado.</p>
      </section>
    );
  }

  const isApproved = status === 'approved';
  const isPending = status === 'pending';

  return (
    <section className="container py-5" aria-labelledby="confirmation-title">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <div className="d-flex flex-column flex-md-row justify-content-between gap-3">
                <div>
                  <h1 id="confirmation-title" className="h4 mb-1">
                    Pedido #{order.id}
                  </h1>
                  <p className="text-muted mb-0">
                    Recebemos o seu pedido. Enviamos uma confirmação para {location.state?.customer?.email || 'seu e-mail'}.
                  </p>
                </div>
                <span className={`badge ${isApproved ? 'bg-success' : isPending ? 'bg-warning text-dark' : 'bg-secondary'}`}>Pagamento {status}</span>
              </div>

              <hr className="my-4" />

              <h2 className="h6 text-uppercase text-muted">Itens</h2>
              <ul className="list-group list-group-flush mb-4">
                {order.items.map((item) => (
                  <li key={item.productId} className="list-group-item d-flex justify-content-between">
                    <span>
                      {item.qty}x {item.productName}
                    </span>
                    <span>{formatBRL(item.price * item.qty)}</span>
                  </li>
                ))}
              </ul>

              <div className="d-flex justify-content-between align-items-center">
                <span className="fw-semibold">Total pago</span>
                <span className="display-6 text-primary">{formatBRL(order.total)}</span>
              </div>

              {location.state?.payment?.paymentId ? (
                <div className="mt-4">
                  <p className="mb-2">Identificador de pagamento: {location.state.payment.paymentId}</p>
                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    onClick={checkStatus}
                    disabled={checkingStatus}
                  >
                    {checkingStatus ? 'Consultando...' : 'Atualizar status'}
                  </button>
                </div>
              ) : null}

              {pix && (
                <div className="alert alert-info mt-4" role="status">
                  <h3 className="h6">Pagamento via Pix</h3>
                  <p className="mb-3">Escaneie o QR Code ou copie a chave abaixo para concluir o pagamento.</p>
                  <div className="d-flex flex-column flex-md-row gap-3 align-items-start">
                    <img src={pix.qr_code_base64} alt="QR Code Pix" width="180" height="180" />
                    <div className="small text-break">
                      <strong>Chave copia-e-cola:</strong>
                      <p>{pix.qr_code}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
