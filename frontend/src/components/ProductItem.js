function ProductItem({ product, onDelete, onEdit }) {
  return (
    <article className="product-card">
      <div>
        <h3>{product.name}</h3>
        <p className="product-description">
          {product.description || "No description provided."}
        </p>
      </div>

      <div className="product-footer">
        <strong>${product.price}</strong>
        <div className="button-group">
          <button className="secondary-button" onClick={() => onEdit(product)}>
            Edit
          </button>
          <button className="danger-button" onClick={() => onDelete(product.id)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductItem;
