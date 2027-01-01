import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { useSongData } from "../context/songContextState";
import { useUserData } from "../context/userContextState";

export default function Layout({ children }: { children: ReactNode }) {
  const { currentSong, isPlaying, setIsPlaying, nextSong, prevSong } = useSongData();
  const { user, isAuth, logout } = useUserData();

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="wordmark" to="/">musically<span>♪</span></Link>
        <nav className="site-nav">
          <Link to="/">Discover</Link>
          <Link to="/playlist">Your playlist</Link>
          {user?.role === "admin" && <Link to="/admin/dashboard">Admin</Link>}
        </nav>
        <div className="account-actions">
          {isAuth ? (
            <>
              <span className="account-name">{user?.name}</span>
              <button className="quiet-button" onClick={logout}>Sign out</button>
            </>
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link className="pill-link" to="/register">Join us</Link>
            </>
          )}
        </div>
      </header>
      <main className="site-content">{children}</main>
      <footer className="mini-player">
        <div className="mini-track">
          {currentSong?.thumbnail && <img src={currentSong.thumbnail} alt="" />}
          <span>
            <strong>{currentSong?.title ?? "Pick a song to begin"}</strong>
            <small>{currentSong?.description ?? "Your next favorite is waiting."}</small>
          </span>
        </div>
        <div className="mini-controls">
          <button aria-label="Previous song" onClick={prevSong}>‹</button>
          <button className="mini-play" aria-label={isPlaying ? "Pause" : "Play"} onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? "Ⅱ" : "▶"}
          </button>
          <button aria-label="Next song" onClick={nextSong}>›</button>
        </div>
      </footer>
    </div>
  );
}
