import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './CartContext';
import { formatBRL } from '../../utils/currency';

export function CartPage() {
  const { items, subtotal, discount, shipping, total, updateQty, removeItem, applyCoupon } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [couponMessage, setCouponMessage] = useState(null);

  const handleApplyCoupon = () => {
    const result = applyCoupon(couponCode.trim().toUpperCase());
    setCouponMessage(result.message);
  };

  return (
    <section className="container py-5" aria-labelledby="cart-title">
      <h1 id="cart-title" className="h3 mb-4">
        Carrinho de compras
      </h1>
      {items.length === 0 ? (
        <div className="text-center py-5">
          <p className="mb-3">Seu carrinho está vazio.</p>
          <Link to="/" className="btn btn-primary">
            Voltar para a loja
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead>
                      <tr>
                        <th scope="col">Produto</th>
                        <th scope="col">Preço</th>
                        <th scope="col">Quantidade</th>
                        <th scope="col">Subtotal</th>
                        <th scope="col" className="text-end">
                          Ações
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <div className="d-flex align-items-center gap-3">
                              <img
                                src={item.image}
                                alt={item.name}
                                width="64"
                                height="64"
                                className="rounded"
                                style={{ objectFit: 'cover' }}
                              />
                              <span>{item.name}</span>
                            </div>
                          </td>
                          <td>{formatBRL(item.price)}</td>
                          <td style={{ maxWidth: '110px' }}>
                            <input
                              type="number"
                              min="1"
                              className="form-control"
                              value={item.qty}
                              onChange={(event) => updateQty(item.id, Number(event.target.value))}
                              aria-label={`Quantidade de ${item.name}`}
                            />
                          </td>
                          <td>{formatBRL(item.qty * item.price)}</td>
                          <td className="text-end">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => removeItem(item.id)}
                            >
                              Remover
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="card shadow-sm mt-4">
              <div className="card-body">
                <h2 className="h5">Cupom de desconto</h2>
                <div className="d-flex flex-column flex-md-row gap-3 align-items-start align-items-md-center">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Digite seu cupom"
                    value={couponCode}
                    onChange={(event) => setCouponCode(event.target.value)}
                  />
                  <button type="button" className="btn btn-outline-primary" onClick={handleApplyCoupon}>
                    Aplicar
                  </button>
                </div>
                {couponMessage && <p className="text-muted mt-2">{couponMessage}</p>}
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h2 className="h5">Resumo</h2>
                <dl className="row mb-0">
                  <dt className="col-6">Subtotal</dt>
                  <dd className="col-6 text-end">{formatBRL(subtotal)}</dd>
                  <dt className="col-6">Descontos</dt>
                  <dd className="col-6 text-end text-success">- {formatBRL(discount)}</dd>
                  <dt className="col-6">Frete</dt>
                  <dd className="col-6 text-end">{formatBRL(shipping)}</dd>
                  <dt className="col-6 fw-semibold">Total</dt>
                  <dd className="col-6 text-end fw-semibold">{formatBRL(total)}</dd>
                </dl>
                <Link to="/checkout" className="btn btn-primary w-100 mt-3">
                  Finalizar compra
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
