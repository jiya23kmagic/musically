import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useUserData } from "../context/userContextState";

export default function Register() {
  const { register } = useUserData();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await register(name, email, password);
      navigate("/");
    } catch {
      setError("We couldn't create your account. Check your details and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Layout>
      <section className="auth-panel">
        <span className="kicker">YOUR NEXT CHAPTER</span>
        <h1>Make room<br /><em>for music.</em></h1>
        <form className="auth-form" onSubmit={submit}>
          <label>Name<input autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} /></label>
          <label>Email<input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
          <label>Password<input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
          {error && <p className="notice" role="alert">{error}</p>}
          <button className="primary-button" disabled={busy}>{busy ? "Creating account..." : "Create account"}</button>
        </form>
        <p className="muted-copy">Already have an account? <Link to="/login">Log in</Link></p>
      </section>
    </Layout>
  );
}
