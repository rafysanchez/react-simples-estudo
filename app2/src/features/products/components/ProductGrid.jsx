import { ProductCard } from './ProductCard';

export function ProductGrid({ products }) {
  if (!products.length) {
    return (
      <div className="text-center py-5">
        <h3 className="h5 mb-2">Nenhum produto encontrado</h3>
        <p className="text-muted">Ajuste os filtros ou tente outra busca.</p>
      </div>
    );
  }

  return (
    <div className="row g-4">
      {products.map((product) => (
        <div className="col-12 col-md-6 col-lg-4" key={product.id}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
