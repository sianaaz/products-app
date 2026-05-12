import ProductItem from "./ProductItem";

function ProductList({ products, isLoading, message, onDelete, onEdit }) {
  return (
    <section className="products-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Catalog</p>
          <h2>Product list</h2>
        </div>
      </div>

      {message && <p className="status-message">{message}</p>}
      {isLoading && <p className="empty-state">Loading products...</p>}

      {!isLoading && products.length === 0 && (
        <p className="empty-state">No products yet. Add your first item.</p>
      )}

      <div className="product-grid">
      {products.map((p) => (
        <ProductItem
          key={p.id}
          product={p}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
      </div>
    </section>
  );
}

export default ProductList;
