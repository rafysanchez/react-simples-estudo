import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../cart/CartContext';
import { submitCheckout } from '../../services/checkout';
import { createCardPayment, createPixPayment } from '../../services/mpago/payments';
import { formatBRL } from '../../utils/currency';

const initialCustomer = {
  name: '',
  email: '',
  cpf: '',
};

const initialAddress = {
  cep: '',
  street: '',
  number: '',
  complement: '',
  district: '',
  city: '',
  state: '',
};

const initialCard = {
  holderName: '',
  number: '',
  expiry: '',
  cvv: '',
};

function PaymentTabs({ method, onChange }) {
  return (
    <ul className="nav nav-tabs" role="tablist">
      <li className="nav-item" role="presentation">
        <button
          className={`nav-link ${method === 'card' ? 'active' : ''}`}
          type="button"
          role="tab"
          onClick={() => onChange('card')}
        >
          Cartão de crédito
        </button>
      </li>
      <li className="nav-item" role="presentation">
        <button
          className={`nav-link ${method === 'pix' ? 'active' : ''}`}
          type="button"
          role="tab"
          onClick={() => onChange('pix')}
        >
          Pix
        </button>
      </li>
    </ul>
  );
}

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, discount, shipping, total, clearCart } = useCart();
  const [customer, setCustomer] = useState(initialCustomer);
  const [address, setAddress] = useState(initialAddress);
  const [card, setCard] = useState(initialCard);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pixData, setPixData] = useState(null);

  const freteDescricao = shipping === 0 ? 'Grátis' : formatBRL(shipping);

  const handleChange = (setter) => (event) => {
    const { name, value } = event.target;
    setter((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const payload = {
        customer,
        shippingAddress: address,
        payment: { method: paymentMethod },
        items: items.map((item) => ({ productId: item.id, qty: item.qty, price: item.price })),
      };

      const checkoutResponse = await submitCheckout(payload);

      let paymentResponse = { status: 'pending', paymentId: null };
      if (paymentMethod === 'card') {
        paymentResponse = await createCardPayment({
          orderId: checkoutResponse.orderId,
          amount: total,
          cardToken: card.number.replace(/\s/g, '').slice(-4),
          payer: { name: customer.name, email: customer.email },
        });
      } else {
        paymentResponse = await createPixPayment({
          orderId: checkoutResponse.orderId,
          amount: total,
          payer: { name: customer.name, email: customer.email },
        });
        setPixData(paymentResponse);
      }

      clearCart();
      navigate(`/confirmacao/${checkoutResponse.orderId}`, {
        state: {
          payment: paymentResponse,
          total,
          method: paymentMethod,
          pix: paymentMethod === 'pix' ? paymentResponse : null,
          customer,
        },
      });
    } catch (submitError) {
      console.error('Erro no checkout', submitError);
      setError('Não foi possível concluir o checkout. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container py-5" aria-labelledby="checkout-title">
      <h1 id="checkout-title" className="h3 mb-4">
        Checkout
      </h1>
      <form className="row g-4" onSubmit={handleSubmit}>
        <div className="col-lg-8 d-flex flex-column gap-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="h5 mb-3">Dados do cliente</h2>
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="customer-name" className="form-label">
                    Nome completo
                  </label>
                  <input
                    id="customer-name"
                    className="form-control"
                    name="name"
                    value={customer.name}
                    onChange={handleChange(setCustomer)}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="customer-email" className="form-label">
                    E-mail
                  </label>
                  <input
                    id="customer-email"
                    type="email"
                    className="form-control"
                    name="email"
                    value={customer.email}
                    onChange={handleChange(setCustomer)}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="customer-cpf" className="form-label">
                    CPF (opcional)
                  </label>
                  <input
                    id="customer-cpf"
                    className="form-control"
                    name="cpf"
                    value={customer.cpf}
                    onChange={handleChange(setCustomer)}
                    placeholder="000.000.000-00"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="h5 mb-3">Endereço de entrega</h2>
              <div className="row g-3">
                <div className="col-md-4">
                  <label htmlFor="address-cep" className="form-label">
                    CEP
                  </label>
                  <input
                    id="address-cep"
                    className="form-control"
                    name="cep"
                    value={address.cep}
                    onChange={handleChange(setAddress)}
                    required
                  />
                </div>
                <div className="col-md-8">
                  <label htmlFor="address-street" className="form-label">
                    Rua
                  </label>
                  <input
                    id="address-street"
                    className="form-control"
                    name="street"
                    value={address.street}
                    onChange={handleChange(setAddress)}
                    required
                  />
                </div>
                <div className="col-md-3">
                  <label htmlFor="address-number" className="form-label">
                    Número
                  </label>
                  <input
                    id="address-number"
                    className="form-control"
                    name="number"
                    value={address.number}
                    onChange={handleChange(setAddress)}
                    required
                  />
                </div>
                <div className="col-md-3">
                  <label htmlFor="address-complement" className="form-label">
                    Complemento
                  </label>
                  <input
                    id="address-complement"
                    className="form-control"
                    name="complement"
                    value={address.complement}
                    onChange={handleChange(setAddress)}
                  />
                </div>
                <div className="col-md-3">
                  <label htmlFor="address-district" className="form-label">
                    Bairro
                  </label>
                  <input
                    id="address-district"
                    className="form-control"
                    name="district"
                    value={address.district}
                    onChange={handleChange(setAddress)}
                    required
                  />
                </div>
                <div className="col-md-3">
                  <label htmlFor="address-city" className="form-label">
                    Cidade
                  </label>
                  <input
                    id="address-city"
                    className="form-control"
                    name="city"
                    value={address.city}
                    onChange={handleChange(setAddress)}
                    required
                  />
                </div>
                <div className="col-md-3">
                  <label htmlFor="address-state" className="form-label">
                    Estado
                  </label>
                  <input
                    id="address-state"
                    className="form-control"
                    name="state"
                    value={address.state}
                    onChange={handleChange(setAddress)}
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="card shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 mb-0">Pagamento</h2>
                <span className="text-muted">Ambiente seguro Mercado Pago</span>
              </div>
              <PaymentTabs method={paymentMethod} onChange={setPaymentMethod} />
              <div className="tab-content py-4">
                {paymentMethod === 'card' ? (
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="card-holder" className="form-label">
                        Nome impresso no cartão
                      </label>
                      <input
                        id="card-holder"
                        className="form-control"
                        name="holderName"
                        value={card.holderName}
                        onChange={handleChange(setCard)}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="card-number" className="form-label">
                        Número do cartão
                      </label>
                      <input
                        id="card-number"
                        className="form-control"
                        name="number"
                        value={card.number}
                        onChange={handleChange(setCard)}
                        placeholder="0000 0000 0000 0000"
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label htmlFor="card-expiry" className="form-label">
                        Validade (MM/AA)
                      </label>
                      <input
                        id="card-expiry"
                        className="form-control"
                        name="expiry"
                        value={card.expiry}
                        onChange={handleChange(setCard)}
                        placeholder="12/29"
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label htmlFor="card-cvv" className="form-label">
                        CVV
                      </label>
                      <input
                        id="card-cvv"
                        className="form-control"
                        name="cvv"
                        value={card.cvv}
                        onChange={handleChange(setCard)}
                        placeholder="123"
                        required
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <p>Ao confirmar o pedido, geraremos um QR Code Pix e uma chave copia-e-cola para pagamento.</p>
                    {pixData && (
                      <div className="alert alert-info" role="status">
                        <p className="mb-1 fw-semibold">QR Code gerado</p>
                        <img
                          src={pixData.qr_code_base64}
                          alt="QR Code Pix"
                          width="160"
                          height="160"
                        />
                        <p className="small mt-2 text-break">{pixData.qr_code}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}
          <div className="d-flex justify-content-end">
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading || !items.length}>
              {loading ? 'Processando...' : 'Confirmar pagamento'}
            </button>
          </div>
        </div>
        <aside className="col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="h5">Resumo do pedido</h2>
              <ul className="list-group list-group-flush">
                {items.map((item) => (
                  <li className="list-group-item d-flex justify-content-between align-items-center" key={item.id}>
                    <div>
                      <span className="fw-semibold">{item.name}</span>
                      <span className="d-block text-muted small">x{item.qty}</span>
                    </div>
                    <span>{formatBRL(item.price * item.qty)}</span>
                  </li>
                ))}
              </ul>
              <dl className="row mt-3 mb-0">
                <dt className="col-6">Subtotal</dt>
                <dd className="col-6 text-end">{formatBRL(subtotal)}</dd>
                <dt className="col-6">Descontos</dt>
                <dd className="col-6 text-end">{formatBRL(discount)}</dd>
                <dt className="col-6">Frete</dt>
                <dd className="col-6 text-end">{freteDescricao}</dd>
                <dt className="col-6 fw-semibold">Total</dt>
                <dd className="col-6 text-end fw-semibold">{formatBRL(total)}</dd>
              </dl>
            </div>
          </div>
        </aside>
      </form>
    </section>
  );
}
