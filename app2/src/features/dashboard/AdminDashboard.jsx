import { useEffect, useState } from 'react';
import { getDashboardData } from '../../services/dashboard';
import { formatBRL, formatNumber } from '../../utils/currency';
import { KpiCard } from '../../components/layout/KpiCard';
import { SalesLineChart } from '../../components/charts/SalesLineChart';
import { PaymentPieChart } from '../../components/charts/PaymentPieChart';
import { TopProductsBarChart } from '../../components/charts/TopProductsBarChart';
import { OrdersTable } from '../../components/tables/OrdersTable';
import { CustomersTable } from '../../components/tables/CustomersTable';

export function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const dashboard = await getDashboardData();
        setData(dashboard);
      } catch (error) {
        console.error('Erro ao carregar dashboard', error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading || !data) {
    return (
      <div className="d-flex justify-content-center py-5" role="status" aria-live="polite">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  const { metrics, charts, tables } = data;

  return (
    <div className="d-flex flex-column gap-4">
      <section aria-label="Indicadores principais">
        <div className="row g-3">
          <div className="col-12 col-md-6 col-xl-3">
            <KpiCard title="Vendas do dia" value={formatBRL(metrics.vendasDoDia)} subtitle="+12% vs ontem" icon="💰" />
          </div>
          <div className="col-12 col-md-6 col-xl-3">
            <KpiCard title="Ticket médio" value={formatBRL(metrics.ticketMedio)} subtitle="Meta 320" icon="📈" />
          </div>
          <div className="col-12 col-md-6 col-xl-3">
            <KpiCard title="Pendentes" value={formatNumber(metrics.pedidosPendentes)} subtitle="Priorizar expedição" icon="⏳" />
          </div>
          <div className="col-12 col-md-6 col-xl-3">
            <KpiCard title="Conversão" value={`${metrics.conversao.toFixed(2)}%`} subtitle="+2pts na semana" icon="⚡" />
          </div>
        </div>
      </section>

      <section className="row g-4" aria-label="Gráficos e análises">
        <div className="col-12 col-xl-6">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h2 className="h6 mb-3">Vendas por dia (30 dias)</h2>
              <SalesLineChart data={charts.vendasPorDia} />
            </div>
          </div>
        </div>
        <div className="col-12 col-xl-3">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h2 className="h6 mb-3">Meios de pagamento</h2>
              <PaymentPieChart data={charts.meiosPagamento} />
            </div>
          </div>
        </div>
        <div className="col-12 col-xl-3">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h2 className="h6 mb-3">Top produtos</h2>
              <TopProductsBarChart data={charts.topProdutos} />
            </div>
          </div>
        </div>
      </section>

      <section className="row g-4" aria-label="Tabelas de acompanhamento">
        <div className="col-12 col-xl-7">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h6 mb-0">Pedidos recentes</h2>
                <span className="text-muted small">Últimas movimentações</span>
              </div>
              <OrdersTable orders={tables.pedidosRecentes} />
            </div>
          </div>
        </div>
        <div className="col-12 col-xl-5">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h6 mb-0">Clientes recentes</h2>
                <span className="text-muted small">Top LTV</span>
              </div>
              <CustomersTable customers={tables.clientesRecentes} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
