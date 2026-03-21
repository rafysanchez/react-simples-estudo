import { useEffect, useState } from 'react';

const INITIAL_DATA = {
  name: '',
  slug: '',
  price: '',
  category: '',
  diet: '',
  tags: '',
  stock: '',
  image: '',
  description: '',
};

export function ProductForm({ product, onSubmit, onReset }) {
  const [form, setForm] = useState(INITIAL_DATA);

  useEffect(() => {
    if (product) {
      setForm({
        ...product,
        tags: (product.tags || []).join(', '),
      });
    } else {
      setForm(INITIAL_DATA);
    }
  }, [product]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      tags: form.tags ? form.tags.split(',').map((tag) => tag.trim()).filter(Boolean) : [],
    };
    onSubmit?.(payload);
  };

  return (
    <form className="d-flex flex-column gap-3" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="product-name" className="form-label">
          Nome
        </label>
        <input
          id="product-name"
          name="name"
          className="form-control"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="product-slug" className="form-label">
            Slug
          </label>
          <input
            id="product-slug"
            name="slug"
            className="form-control"
            value={form.slug}
            onChange={handleChange}
            placeholder="kit-nutri-low-carb"
          />
        </div>
        <div className="col-md-3">
          <label htmlFor="product-price" className="form-label">
            Preço (R$)
          </label>
          <input
            id="product-price"
            name="price"
            type="number"
            step="0.01"
            className="form-control"
            value={form.price}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-3">
          <label htmlFor="product-stock" className="form-label">
            Estoque
          </label>
          <input
            id="product-stock"
            name="stock"
            type="number"
            className="form-control"
            value={form.stock}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <div className="row g-3">
        <div className="col-md-4">
          <label htmlFor="product-category" className="form-label">
            Categoria
          </label>
          <input
            id="product-category"
            name="category"
            className="form-control"
            value={form.category}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-4">
          <label htmlFor="product-diet" className="form-label">
            Estilo alimentar
          </label>
          <input
            id="product-diet"
            name="diet"
            className="form-control"
            value={form.diet}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-4">
          <label htmlFor="product-tags" className="form-label">
            Tags
          </label>
          <input
            id="product-tags"
            name="tags"
            className="form-control"
            value={form.tags}
            onChange={handleChange}
            placeholder="low-carb, sem açucar"
          />
        </div>
      </div>
      <div>
        <label htmlFor="product-image" className="form-label">
          URL da imagem
        </label>
        <input
          id="product-image"
          name="image"
          className="form-control"
          value={form.image}
          onChange={handleChange}
          placeholder="https://..."
        />
      </div>
      <div>
        <label htmlFor="product-description" className="form-label">
          Descrição
        </label>
        <textarea
          id="product-description"
          name="description"
          className="form-control"
          rows={3}
          value={form.description}
          onChange={handleChange}
        />
      </div>
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {product ? 'Atualizar produto' : 'Criar produto'}
        </button>
        {product && (
          <button type="button" className="btn btn-outline-secondary" onClick={onReset}>
            Novo produto
          </button>
        )}
      </div>
    </form>
  );
}
