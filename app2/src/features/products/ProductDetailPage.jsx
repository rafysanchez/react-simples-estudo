import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductBySlug } from '../../services/products';
import { useCart } from '../cart/CartContext';
import { formatBRL } from '../../utils/currency';

export function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    async function load() {
      try {
        const data = await getProductBySlug(slug);
        setProduct(data);
      } catch (error) {
        console.error('Erro ao carregar produto', error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <section className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-3">Carregando produto...</p>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="container py-5 text-center">
        <h1 className="h4">Produto não encontrado</h1>
        <p className="text-muted">Ele pode ter sido removido ou está indisponível.</p>
      </section>
    );
  }

  return (
    <section className="container py-5" aria-labelledby="product-title">
      <div className="row g-4">
        <div className="col-md-6">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: '420px', objectFit: 'cover', width: '100%' }}
          />
        </div>
        <div className="col-md-6">
          <h1 id="product-title" className="h3">
            {product.name}
          </h1>
          <p className="text-muted">{product.category}</p>
          <p>{product.description}</p>
          <div className="d-flex align-items-center gap-3 mb-3">
            <span className="display-6 text-primary">{formatBRL(product.price)}</span>
            <span className="badge bg-success">{product.stock} unidades</span>
          </div>
          <div className="d-flex flex-wrap gap-2 mb-4">
            {product.tags?.map((tag) => (
              <span key={tag} className="badge bg-light text-dark border">
                #{tag}
              </span>
            ))}
          </div>
          <button type="button" className="btn btn-primary btn-lg" onClick={() => addItem(product)}>
            Adicionar ao carrinho
          </button>
        </div>
      </div>
    </section>
  );
}
