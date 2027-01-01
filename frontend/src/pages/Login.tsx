import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useUserData } from "../context/userContextState";

export default function Login() {
  const { login } = useUserData();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await login(email, password);
      navigate("/");
    } catch {
      setError("We couldn't log you in. Check your details and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Layout>
      <section className="auth-panel">
        <span className="kicker">WELCOME BACK</span>
        <h1>Log in to<br /><em>your sound.</em></h1>
        <form className="auth-form" onSubmit={submit}>
          <label>Email<input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
          <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
          {error && <p className="notice" role="alert">{error}</p>}
          <button className="primary-button" disabled={busy}>{busy ? "Logging in..." : "Log in"}</button>
        </form>
        <p className="muted-copy">New here? <Link to="/register">Create an account</Link></p>
      </section>
    </Layout>
  );
}
