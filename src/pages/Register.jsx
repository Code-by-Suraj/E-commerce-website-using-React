import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useStore } from "../Store";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { setUser } = useStore();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !email || password.length < 6) {
      setError("Fill all fields. Password must be 6 characters.");
      return;
    }

    localStorage.setItem(
      "registered",
      JSON.stringify({ name, email, password })
    );
    setUser({ name, email });
    navigate("/");
  }

  return (
    <section className="wrap auth">
      <form onSubmit={handleSubmit}>
        <h1>Register</h1>

        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button>Create Account</button>
        <p>
          Already registered? <Link to="/login">Login</Link>
        </p>
      </form>
    </section>
  );
}
