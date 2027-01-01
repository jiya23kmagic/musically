import axios from "axios";
import { useState, type FormEvent } from "react";
import Layout from "../components/Layout";
import { useUserData } from "../context/userContextState";

const adminApi = axios.create({
  baseURL: `${import.meta.env.VITE_ADMIN_SERVICE_URL ?? "http://localhost:5002"}/api/v1`,
});

export default function Admin() {
  const { user, token } = useUserData();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const upload = async (event: FormEvent<HTMLFormElement>, endpoint: string) => {
    event.preventDefault();
    const form = event.currentTarget;
    const body = new FormData(form);
    setBusy(true);
    setMessage("");
    try {
      await adminApi.post(endpoint, body, {
        headers: { token: token ?? "" },
      });
      form.reset();
      setMessage("Upload complete.");
    } catch {
      setMessage("Upload failed. Check the service settings and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Layout>
      <section className="content-section admin-panel">
        <span className="kicker">CATALOG TOOLS</span>
        <h1>Admin dashboard</h1>
        {user?.role !== "admin" ? <p className="notice" role="alert">An admin account is required to manage the catalog.</p> : (
          <>
            <div className="admin-forms">
              <form className="auth-form" onSubmit={(event) => void upload(event, "/album/new")}>
                <h2>New album</h2>
                <label>Title<input name="title" required /></label>
                <label>Description<input name="description" required /></label>
                <label>Artwork<input name="file" type="file" accept="image/*" required /></label>
                <button className="primary-button" disabled={busy}>Add album</button>
              </form>
              <form className="auth-form" onSubmit={(event) => void upload(event, "/song/new")}>
                <h2>New song</h2>
                <label>Title<input name="title" required /></label>
                <label>Description<input name="description" required /></label>
                <label>Album ID<input name="album" required /></label>
                <label>Audio file<input name="file" type="file" accept="audio/*" required /></label>
                <button className="primary-button" disabled={busy}>Add song</button>
              </form>
            </div>
            {message && <p className="notice" role="status">{message}</p>}
          </>
        )}
      </section>
    </Layout>
  );
}
