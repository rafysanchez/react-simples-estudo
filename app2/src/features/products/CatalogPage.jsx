import { useEffect, useState, useCallback } from 'react';
import { getProducts } from '../../services/products';
import { ProductGrid } from './components/ProductGrid';
import { ProductFilterBar } from '../../components/forms/ProductFilterBar';

export function CatalogPage() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({ categories: [], diets: [], tags: [] });
  const [params, setParams] = useState({});

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProducts(params);
      setProducts(data.items || []);
      setFilters(data.filters || { categories: [], diets: [], tags: [] });
    } catch (error) {
      console.error('Erro ao carregar produtos', error);
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleFilterChange = useCallback((nextParams) => {
    setParams(nextParams);
  }, []);

  return (
    <section className="container py-5" aria-labelledby="catalog-title">
      <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3 mb-4">
        <div>
          <h1 id="catalog-title" className="h3 mb-1">
            Produtos de nutrição balanceada
          </h1>
          <p className="text-muted mb-0">Encontre kits semanais, snacks saudáveis e suplementos selecionados.</p>
        </div>
      </div>
      <ProductFilterBar filters={filters} onChange={handleFilterChange} />
      {loading ? (
        <div className="text-center py-5" role="status" aria-live="polite">
          <div className="spinner-border text-primary" />
          <p className="mt-3">Carregando produtos...</p>
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
    </section>
  );
}
