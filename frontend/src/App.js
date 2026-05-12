import { useCallback, useEffect, useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import Login from "./components/Login";
import Register from "./components/Register";
import "./App.css";

const API_URL = "http://localhost:5050";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [authMode, setAuthMode] = useState("login");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  });

  const fetchProducts = useCallback(() => {
    if (!localStorage.getItem("token")) return;

    setIsLoading(true);
    setMessage("");

    fetch(`${API_URL}/products`, {
      headers: getAuthHeaders(),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Could not load products");
        return res.json();
      })
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setMessage("Something went wrong while loading products."))
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      fetchProducts();
    }
  }, [fetchProducts, isLoggedIn]);

  const resetForm = () => {
    setName("");
    setPrice("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    const url = editingId
      ? `${API_URL}/products/${editingId}`
      : `${API_URL}/products`;

    const method = editingId ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: getAuthHeaders(),
      body: JSON.stringify({
        name,
        price,
        description,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Could not save product");
        return res.json();
      })
      .then(() => {
        resetForm();
        fetchProducts();
        setMessage(editingId ? "Product updated." : "Product created.");
      })
      .catch(() => setMessage("Could not save the product. Please try again."));
  };

  const handleEdit = (product) => {
    setName(product.name);
    setPrice(product.price);
    setDescription(product.description);
    setEditingId(product.id);
  };

  const handleDelete = (id) => {
    fetch(`${API_URL}/products/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Could not delete product");
        fetchProducts();
        setMessage("Product deleted.");
      })
      .catch(() => setMessage("Could not delete the product."));
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setProducts([]);
    resetForm();
  };

  return (
    <div className="app">
      {!isLoggedIn ? (
        <div className="auth-page">
          {authMode === "login" ? (
            <Login
              setIsLoggedIn={setIsLoggedIn}
              switchToRegister={() => setAuthMode("register")}
            />
          ) : (
            <Register switchToLogin={() => setAuthMode("login")} />
          )}
        </div>
      ) : (
        <main className="dashboard">
          <header className="dashboard-header">
            <div>
              <h1>Products</h1>
            </div>

            <button className="secondary-button" onClick={handleLogout}>
              Logout
            </button>
          </header>

          <section className="stats-grid" aria-label="Product overview">
            <div className="stat-card">
              <span>Total products</span>
              <strong>{products.length}</strong>
            </div>
            <div className="stat-card">
              <span>Status</span>
              <strong>Active</strong>
            </div>
          </section>

          <section className="workspace">
            <ProductForm
              name={name}
              price={price}
              description={description}
              setName={setName}
              setPrice={setPrice}
              setDescription={setDescription}
              onSubmit={handleSubmit}
              onCancel={resetForm}
              editingId={editingId}
            />

            <ProductList
              products={products}
              isLoading={isLoading}
              message={message}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          </section>
        </main>
      )}
    </div>
  );
}

export default App;
