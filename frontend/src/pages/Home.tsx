import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { useSongData } from "../context/songContextState";

export default function Home() {
  const { albums, songs, loading, error, playSong } = useSongData();

  return (
    <Layout>
      <section className="welcome-panel">
        <span className="kicker">MUSIC FOR RIGHT NOW</span>
        <h1>Find your next<br /><em>favorite sound.</em></h1>
        <p>Good songs find their way into every kind of day.</p>
        {songs[0] && <button className="primary-button" onClick={() => playSong(songs[0]!)}>Play something good</button>}
      </section>
      {error && <p className="notice" role="alert">{error}</p>}
      {loading ? <p className="muted-copy">Loading music...</p> : (
        <>
          <section className="content-section">
            <div className="section-title"><span className="kicker">THE COLLECTION</span><h2>Featured albums</h2></div>
            {albums.length ? <div className="album-grid">
              {albums.map((album) => (
                <Link className="album-card" to={`/album/${album.id}`} key={album.id}>
                  <img src={album.thumbnail} alt="" />
                  <strong>{album.title}</strong>
                  <span>{album.description}</span>
                </Link>
              ))}
            </div> : <p className="muted-copy">Albums will show up here once the catalog is connected.</p>}
          </section>
          <section className="content-section">
            <div className="section-title"><span className="kicker">A FEW GOOD PLACES TO START</span><h2>All songs</h2></div>
            {songs.length ? <div className="song-list">
              {songs.map((song) => (
                <button className="song-row" key={song.id} onClick={() => playSong(song)}>
                  <img src={song.thumbnail || "/music-placeholder.svg"} alt="" />
                  <span><strong>{song.title}</strong><small>{song.description}</small></span>
                  <span className="song-play">▶</span>
                </button>
              ))}
            </div> : <p className="muted-copy">No songs found yet.</p>}
          </section>
        </>
      )}
    </Layout>
  );
}
