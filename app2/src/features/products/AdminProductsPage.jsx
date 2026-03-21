import { useEffect, useState } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../services/products';
import { formatBRL } from '../../utils/currency';
import { ProductForm } from './components/ProductForm';

export function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const response = await getProducts();
        setProducts(response.items || []);
      } catch (error) {
        console.error('Erro ao buscar produtos', error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleSubmit = async (payload) => {
    setSaving(true);
    try {
      if (selected) {
        const updated = await updateProduct(selected.id, payload);
        setProducts((current) => current.map((product) => (product.id === updated.id ? updated : product)));
        setSelected(updated);
      } else {
        const created = await createProduct(payload);
        setProducts((current) => [created, ...current]);
        setSelected(created);
      }
    } catch (error) {
      console.error('Erro ao salvar produto', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Remover ${product.name}?`)) return;
    try {
      await deleteProduct(product.id);
      setProducts((current) => current.filter((item) => item.id !== product.id));
      setSelected(null);
    } catch (error) {
      console.error('Erro ao remover produto', error);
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
      <div className="col-xl-7">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h6 mb-0">Produtos</h2>
              <span className="text-muted small">{products.length} itens</span>
            </div>
            <div className="table-responsive">
              <table className="table table-striped table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th scope="col">Produto</th>
                    <th scope="col">Categoria</th>
                    <th scope="col">Preço</th>
                    <th scope="col">Estoque</th>
                    <th scope="col" className="text-end">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            src={product.image}
                            alt={product.name}
                            width="48"
                            height="48"
                            className="rounded"
                            style={{ objectFit: 'cover' }}
                          />
                          <div>
                            <strong>{product.name}</strong>
                            <div className="small text-muted">{product.diet}</div>
                          </div>
                        </div>
                      </td>
                      <td>{product.category}</td>
                      <td>{formatBRL(product.price)}</td>
                      <td>{product.stock}</td>
                      <td className="text-end">
                        <div className="btn-group btn-group-sm" role="group" aria-label="Ações">
                          <button type="button" className="btn btn-outline-primary" onClick={() => setSelected(product)}>
                            Editar
                          </button>
                          <button type="button" className="btn btn-outline-danger" onClick={() => handleDelete(product)}>
                            Remover
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div className="col-xl-5">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h6 mb-0">{selected ? 'Editar produto' : 'Novo produto'}</h2>
              {saving && <span className="spinner-border spinner-border-sm text-primary" role="status" />}
            </div>
            <ProductForm product={selected} onSubmit={handleSubmit} onReset={() => setSelected(null)} />
          </div>
        </div>
      </div>
    </div>
  );
}
