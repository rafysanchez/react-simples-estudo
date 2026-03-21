import { useEffect, useState } from 'react';
import { listCustomers } from '../../services/customers';
import { CustomersTable } from '../../components/tables/CustomersTable';

export function AdminCustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const response = await listCustomers();
        setCustomers(response.items || []);
      } catch (error) {
        console.error('Erro ao carregar clientes', error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5" role="status">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h6 mb-0">Clientes</h2>
          <span className="text-muted small">{customers.length} cadastros</span>
        </div>
        <CustomersTable customers={customers} />
      </div>
    </div>
  );
}
