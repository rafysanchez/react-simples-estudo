import { formatBRL } from '../../utils/currency';

export function CustomersTable({ customers = [] }) {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th scope="col">Cliente</th>
            <th scope="col">E-mail</th>
            <th scope="col">Pedidos</th>
            <th scope="col">LTV</th>
            <th scope="col">Último pedido</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>{customer.orders}</td>
              <td>{formatBRL(customer.ltv)}</td>
              <td>{customer.lastOrderId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
