import { Link, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { useSongData } from "../context/songContextState";

export default function Album() {
  const { id } = useParams();
  const { albums, songs, playSong } = useSongData();
  const album = albums.find((item) => String(item.id) === id);
  const albumSongs = songs.filter((song) => String(song.album_id) === id);

  return (
    <Layout>
      {album ? (
        <section className="album-detail">
          <div className="album-hero">
            <img src={album.thumbnail} alt="" />
            <div><span className="kicker">ALBUM</span><h1>{album.title}</h1><p>{album.description}</p></div>
          </div>
          <h2>Songs in this album</h2>
          {albumSongs.length ? albumSongs.map((song) => (
            <button className="song-row" key={song.id} onClick={() => playSong(song)}>
              <img src={song.thumbnail || "/music-placeholder.svg"} alt="" />
              <span><strong>{song.title}</strong><small>{song.description}</small></span>
              <span className="song-play">▶</span>
            </button>
          )) : <p className="muted-copy">This album has no songs yet.</p>}
        </section>
      ) : <section className="empty-panel"><h1>Album not found</h1><Link to="/">Back to discovery</Link></section>}
    </Layout>
  );
}
