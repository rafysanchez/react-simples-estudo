import { useEffect, useState } from 'react';
import { listOrders, updateOrder } from '../../services/orders';
import { OrdersTable } from '../../components/tables/OrdersTable';
import { formatBRL } from '../../utils/currency';

const STATUS_OPTIONS = [
  { value: 'created', label: 'Criado' },
  { value: 'pending', label: 'Pagamento pendente' },
  { value: 'paid', label: 'Pago' },
  { value: 'shipped', label: 'Enviado' },
  { value: 'delivered', label: 'Entregue' },
];

export function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const response = await listOrders();
        setOrders(response.items || []);
      } catch (error) {
        console.error('Erro ao carregar pedidos', error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleSelect = (order) => {
    setSelectedOrder(order);
  };

  const handleUpdateStatus = async (status) => {
    if (!selectedOrder) return;
    setUpdating(true);
    try {
      const updated = await updateOrder(selectedOrder.id, { status, payment: { ...selectedOrder.payment, status } });
      setOrders((current) => current.map((order) => (order.id === updated.id ? updated : order)));
      setSelectedOrder(updated);
    } catch (error) {
      console.error('Erro ao atualizar pedido', error);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5" role="status">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  return (
    <div className="row g-4">
      <div className="col-lg-7">
        <div className="card shadow-sm">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h6 mb-0">Pedidos</h2>
              <span className="text-muted small">{orders.length} registros</span>
            </div>
            <OrdersTable orders={orders} onSelect={handleSelect} />
          </div>
        </div>
      </div>
      <div className="col-lg-5">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h2 className="h6 mb-3">Detalhes do pedido</h2>
            {!selectedOrder ? (
              <p className="text-muted">Selecione um pedido para visualizar detalhes.</p>
            ) : (
              <div className="d-flex flex-column gap-3">
                <div>
                  <span className="text-muted d-block">Pedido</span>
                  <strong>{selectedOrder.id}</strong>
                </div>
                <div>
                  <span className="text-muted d-block">Cliente</span>
                  <strong>{selectedOrder.customerName}</strong>
                </div>
                <div>
                  <span className="text-muted d-block">Total</span>
                  <strong>{formatBRL(selectedOrder.total)}</strong>
                </div>
                <div>
                  <span className="text-muted d-block">Status</span>
                  <div className="d-flex gap-2 align-items-center">
                    <select
                      className="form-select"
                      value={selectedOrder.status}
                      onChange={(event) => handleUpdateStatus(event.target.value)}
                      disabled={updating}
                    >
                      {STATUS_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {updating && <span className="spinner-border spinner-border-sm text-primary" role="status" />}
                  </div>
                </div>
                <div>
                  <span className="text-muted d-block">Itens</span>
                  <ul className="list-group list-group-flush">
                    {selectedOrder.items.map((item) => (
                      <li key={item.productId} className="list-group-item px-0 d-flex justify-content-between">
                        <span>
                          {item.qty}x {item.productName}
                        </span>
                        <span>{formatBRL(item.price * item.qty)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
