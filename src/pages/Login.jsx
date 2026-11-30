import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useStore } from "../Store";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { setUser } = useStore();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const savedUser = JSON.parse(localStorage.getItem("registered") || "null");
    const isDemoUser = email === "suraj7232@gmail.com" && password === "123456";
    const isRegisteredUser =
      savedUser && savedUser.email === email && savedUser.password === password;

    if (isDemoUser || isRegisteredUser) {
      setUser({ name: savedUser?.name || "Student", email });
      navigate("/");
    } else {
      setError("Wrong login details. Try the demo login below.");
    }
  }

  return (
    <section className="wrap auth">
      <form onSubmit={handleSubmit}>
        <h1>Login</h1>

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

        <button>Login</button>
        <p>
          New user? <Link to="/register">Register</Link>
        </p>
      </form>
    </section>
  );
}
