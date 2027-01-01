import Layout from "../components/Layout";
import { useSongData } from "../context/songContextState";
import { useUserData } from "../context/userContextState";

export default function PlayList() {
  const { user } = useUserData();
  const { songs, playSong } = useSongData();
  const savedSongs = songs.filter((song) => user?.playlist.includes(String(song.id)));

  return (
    <Layout>
      <section className="content-section">
        <span className="kicker">SAVED FOR LATER</span>
        <h1>Your playlist</h1>
        {savedSongs.length ? savedSongs.map((song) => (
          <button className="song-row" key={song.id} onClick={() => playSong(song)}>
            <img src={song.thumbnail || "/music-placeholder.svg"} alt="" />
            <span><strong>{song.title}</strong><small>{song.description}</small></span>
            <span className="song-play">▶</span>
          </button>
        )) : <p className="muted-copy">Your saved songs will show up here.</p>}
      </section>
    </Layout>
  );
}
