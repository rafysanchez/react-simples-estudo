import { useState, useEffect } from 'react';

export function ProductFilterBar({ filters = {}, onChange }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [diet, setDiet] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);

  useEffect(() => {
    onChange({ q: query, category, diet, tags: selectedTags });
  }, [query, category, diet, selectedTags, onChange]);

  const toggleTag = (tag) => {
    setSelectedTags((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag],
    );
  };

  const clearFilters = () => {
    setQuery('');
    setCategory('');
    setDiet('');
    setSelectedTags([]);
  };

  return (
    <div className="card border-0 shadow-sm mb-4" aria-label="Filtro de produtos">
      <div className="card-body">
        <div className="row g-3 align-items-end">
          <div className="col-12 col-md-4">
            <label htmlFor="product-search" className="form-label">
              Busca
            </label>
            <input
              id="product-search"
              type="search"
              className="form-control"
              placeholder="Buscar produtos"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div className="col-6 col-md-3">
            <label htmlFor="product-category" className="form-label">
              Categoria
            </label>
            <select
              id="product-category"
              className="form-select"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">Todas</option>
              {filters.categories?.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="col-6 col-md-3">
            <label htmlFor="product-diet" className="form-label">
              Estilo alimentar
            </label>
            <select
              id="product-diet"
              className="form-select"
              value={diet}
              onChange={(event) => setDiet(event.target.value)}
            >
              <option value="">Todos</option>
              {filters.diets?.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="col-12 col-md-2 d-grid">
            <button type="button" className="btn btn-outline-secondary" onClick={clearFilters}>
              Limpar
            </button>
          </div>
        </div>
        {filters.tags?.length ? (
          <div className="pt-3 border-top mt-3">
            <span className="d-block fw-semibold mb-2">Restrições e tags</span>
            <div className="d-flex flex-wrap gap-2">
              {filters.tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`btn btn-sm ${selectedTags.includes(tag) ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => toggleTag(tag)}
                  aria-pressed={selectedTags.includes(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
