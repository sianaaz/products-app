import { useState } from "react";

function Register({ switchToLogin }) {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    fetch("http://localhost:5050/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ fullname, email, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        setFullname("");
        setEmail("");
        setPassword("");
        switchToLogin();
      });
  };

  return (
    <div className="auth-card">
      <h1>Create account</h1>
      <p className="auth-subtitle">Start managing your product inventory</p>

      <form onSubmit={handleRegister} className="auth-form">
        <input
          placeholder="Full name"
          value={fullname}
          onChange={(e) => setFullname(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="auth-btn">
          Register
        </button>
      </form>
      <p className="auth-switch">
        Already have an account?{" "}
        <button type="button" onClick={switchToLogin}>
          Login
        </button>
      </p>
    </div>
  );
}

export default Register;
