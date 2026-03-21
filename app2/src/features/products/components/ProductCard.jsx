import { Link } from 'react-router-dom';
import { useCart } from '../../cart/CartContext';
import { formatBRL } from '../../../utils/currency';

export function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.image}
        className="card-img-top"
        alt={product.name}
        style={{ objectFit: 'cover', height: '180px' }}
      />
      <div className="card-body d-flex flex-column">
        <p className="text-uppercase text-muted small mb-1">{product.category}</p>
        <h3 className="h6">{product.name}</h3>
        <p className="text-muted small flex-grow-1">{product.description}</p>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <strong className="text-primary">{formatBRL(product.price)}</strong>
          <span className="badge bg-success" aria-label={`Estoque de ${product.stock} unidades`}>
            {product.stock} em estoque
          </span>
        </div>
      </div>
      <div className="card-footer bg-white border-top-0 d-flex gap-2">
        <Link className="btn btn-outline-secondary flex-grow-1" to={`/produto/${product.slug}`}>
          Ver detalhes
        </Link>
        <button
          type="button"
          className="btn btn-primary flex-grow-1"
          onClick={() => addItem(product, 1)}
          aria-label={`Adicionar ${product.name} ao carrinho`}
        >
          Adicionar
        </button>
      </div>
    </div>
  );
}
