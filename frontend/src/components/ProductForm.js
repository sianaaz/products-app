function ProductForm({
  name,
  price,
  description,
  setName,
  setPrice,
  setDescription,
  onSubmit,
  onCancel,
  editingId,
}) {
  return (
    <form className="product-form" onSubmit={onSubmit}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">{editingId ? "Update item" : "New item"}</p>
          <h2>{editingId ? "Edit product" : "Add product"}</h2>
        </div>
      </div>

      <label>
        Product name
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </label>

      <label>
        Price
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
      </label>

      <label>
        Description
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="4"
        />
      </label>

      <div className="form-actions">
        {editingId && (
          <button className="secondary-button" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button className="primary-button" type="submit">
          {editingId ? "Save changes" : "Create product"}
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
