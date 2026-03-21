import { formatBRL } from '../../utils/currency';

const statusVariants = {
  created: 'badge bg-secondary',
  pending: 'badge bg-warning text-dark',
  paid: 'badge bg-success',
  shipped: 'badge bg-info text-dark',
  delivered: 'badge bg-success',
};

export function OrdersTable({ orders = [], onSelect }) {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th scope="col">Pedido</th>
            <th scope="col">Cliente</th>
            <th scope="col">Data</th>
            <th scope="col">Total</th>
            <th scope="col">Status</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.customerName || order.customerId}</td>
              <td>{new Date(order.createdAt).toLocaleDateString('pt-BR')}</td>
              <td>{formatBRL(order.total)}</td>
              <td>
                <span className={statusVariants[order.status] || 'badge bg-secondary'}>{order.status}</span>
              </td>
              <td className="text-end">
                <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => onSelect?.(order)}>
                  Detalhes
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
