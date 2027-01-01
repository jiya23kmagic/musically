import { useEffect, useMemo, useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiHeart,
  FiHome,
  FiBookOpen,
  FiList,
  FiMaximize2,
  FiMoreHorizontal,
  FiPause,
  FiPlay,
  FiPlus,
  FiRepeat,
  FiSearch,
  FiShuffle,
  FiSkipBack,
  FiSkipForward,
  FiVolume2,
} from "react-icons/fi";
import { playlists, tracks, type Track } from "./data";

type Page = "home" | "search" | "library";

const formatTime = (time: number) =>
  `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, "0")}`;

function App() {
  const [page, setPage] = useState<Page>("home");
  const [query, setQuery] = useState("");
  const [activePlaylist, setActivePlaylist] = useState<string | null>(null);
  const [currentTrack, setCurrentTrack] = useState<Track>(tracks[0]!);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState<number[]>([2, 6]);
  const [progress, setProgress] = useState(0);

  const visibleTracks = useMemo(() => {
    const search = query.trim().toLowerCase();
    return tracks.filter((track) => {
      const matchesPlaylist = !activePlaylist || track.playlist === activePlaylist;
      const matchesSearch =
        !search ||
        `${track.title} ${track.artist} ${track.album}`
          .toLowerCase()
          .includes(search);
      return matchesPlaylist && matchesSearch;
    });
  }, [activePlaylist, query]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setProgress((current) => {
        if (current + 1 >= currentTrack.seconds) {
          setPlaying(false);
          return 0;
        }
        return current + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [currentTrack, playing]);

  const playTrack = (track: Track) => {
    setCurrentTrack(track);
    setProgress(0);
    setPlaying(true);
  };

  const playNext = (direction: 1 | -1) => {
    const index = tracks.findIndex((track) => track.id === currentTrack.id);
    const next = tracks[(index + direction + tracks.length) % tracks.length];
    if (next) playTrack(next);
  };

  const toggleLike = (trackId: number) => {
    setLiked((current) =>
      current.includes(trackId)
        ? current.filter((id) => id !== trackId)
        : [...current, trackId],
    );
  };

  const openPage = (nextPage: Page) => {
    setPage(nextPage);
    setActivePlaylist(null);
    if (nextPage !== "search") setQuery("");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => openPage("home")}>
          <span className="brand-mark"><i /><i /><i /><i /></span>
          <span>musically</span>
        </a>

        <nav className="primary-nav" aria-label="Main navigation">
          <button className={page === "home" ? "nav-link selected" : "nav-link"} onClick={() => openPage("home")}>
            <FiHome /><span>Home</span>
          </button>
          <button className={page === "search" ? "nav-link selected" : "nav-link"} onClick={() => openPage("search")}>
            <FiSearch /><span>Search</span>
          </button>
        </nav>

        <section className="library-panel">
          <button className="library-heading" onClick={() => openPage("library")}>
            <span><FiBookOpen /> Your library</span>
            <FiPlus className="library-plus" />
          </button>
          <div className="library-prompt">
            <span className="prompt-icon"><FiList /></span>
            <div>
              <strong>Make it yours</strong>
              <p>Save the songs you love and find them here.</p>
            </div>
            <button className="text-button" onClick={() => setLiked((current) => current.includes(1) ? current : [...current, 1])}>
              Explore
            </button>
          </div>
          <div className="sidebar-playlists">
            {playlists.map((playlist) => (
              <button
                className={`sidebar-playlist ${activePlaylist === playlist.title ? "sidebar-playlist-active" : ""}`}
                key={playlist.title}
                onClick={() => {
                  setPage("home");
                  setActivePlaylist(playlist.title);
                  setQuery("");
                }}
              >
                <img src={playlist.image} alt="" />
                <span><strong>{playlist.title}</strong><small>Playlist · Musically</small></span>
              </button>
            ))}
          </div>
          <div className="sidebar-footer">
            <a href="#about">About</a><a href="#privacy">Privacy</a><a href="#cookies">Cookies</a>
            <span>© 2025 Musically</span>
          </div>
        </section>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div className="history-buttons">
            <button aria-label="Go back" onClick={() => openPage("home")}><FiChevronLeft /></button>
            <button aria-label="Go forward"><FiChevronRight /></button>
          </div>
          <div className="topbar-actions">
            <button className="upgrade-button">Explore Premium</button>
            <button className="avatar" aria-label="Your profile">J</button>
          </div>
        </header>

        <div className="content-scroll">
          {page === "home" && !activePlaylist && !query && (
            <section className="welcome-section">
              <div className="welcome-copy">
                <span className="eyebrow"><span className="live-dot" /> YOUR DAILY SOUNDTRACK</span>
                <h1>Find your<br />next <em>favorite.</em></h1>
                <p>A good song can change the whole day. Start somewhere unexpected.</p>
                <button className="green-button" onClick={() => playTrack(tracks[0]!)}><FiPlay fill="currentColor" /> Start listening</button>
              </div>
              <div className="hero-art" aria-hidden="true">
                <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
                <div className="hero-disc"><span className="disc-center" /></div>
                <span className="hero-note note-one">♪</span><span className="hero-note note-two">♫</span>
                <div className="hero-caption">take the<br /><strong>long way home</strong></div>
              </div>
            </section>
          )}

          {page === "home" && !activePlaylist && (
            <section className="quick-picks">
              <div className="section-heading">
                <div><span className="eyebrow">MADE FOR YOUR MOMENT</span><h2>Good to have you back</h2></div>
                <button className="subtle-link" onClick={() => openPage("library")}>See all</button>
              </div>
              <div className="playlist-grid">
                {playlists.slice(0, 4).map((playlist) => (
                  <button
                    className="playlist-tile"
                    key={playlist.title}
                    onClick={() => setActivePlaylist(playlist.title)}
                  >
                    <img src={playlist.image} alt="" />
                    <span>{playlist.title}</span>
                    <span className="tile-play"><FiPlay fill="currentColor" /></span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {page === "search" && (
            <section className="search-section">
              <span className="eyebrow">A WORLD OF SOUND</span>
              <h1>What are you<br />in the mood for?</h1>
              <label className="search-box">
                <FiSearch />
                <input
                  autoFocus
                  placeholder="Search songs, artists, albums..."
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActivePlaylist(null);
                  }}
                />
              </label>
              {!query && <div className="search-categories">
                <button onClick={() => setQuery("indie")}>Indie discoveries <span>✦</span></button>
                <button onClick={() => setQuery("golden")}>Slow mornings <span>☼</span></button>
                <button onClick={() => setQuery("night")}>Late night <span>☾</span></button>
              </div>}
            </section>
          )}

          {page === "library" && (
            <section className="library-view">
              <span className="eyebrow">COLLECTED BY YOU</span>
              <h1>Your library</h1>
              <div className="library-chips"><button className="chip-active">Playlists</button><button onClick={() => setPage("home")}>Artists</button><button onClick={() => setPage("home")}>Albums</button></div>
              <div className="library-grid">
                {playlists.map((playlist) => (
                  <button className="library-card" key={playlist.title} onClick={() => { setPage("home"); setActivePlaylist(playlist.title); }}>
                    <img src={playlist.image} alt="" /><strong>{playlist.title}</strong><span>{playlist.description}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {(page === "home" || page === "search") && (
            <section className="tracks-section">
              <div className="section-heading track-heading">
                <div>
                  <span className="eyebrow">{activePlaylist ? "YOUR MIXTAPE" : query ? "SEARCH RESULTS" : "A FEW GOOD PLACES TO START"}</span>
                  <h2>{activePlaylist || (query ? `Results for “${query}”` : "Made for the moment")}</h2>
                </div>
                {!activePlaylist && <button className="subtle-link" onClick={() => openPage("search")}>Browse all</button>}
              </div>
              <div className="track-table">
                <div className="track-table-head"><span>#</span><span>Title</span><span className="album-column">Album</span><span><FiClock /></span></div>
                {visibleTracks.length === 0 ? (
                  <div className="empty-results">No matches yet. Try another song or artist.</div>
                ) : visibleTracks.map((track, index) => (
                  <div className={`track-row ${currentTrack.id === track.id ? "track-playing" : ""}`} key={track.id}>
                    <button className="track-number" aria-label={`Play ${track.title}`} onClick={() => playTrack(track)}>
                      {currentTrack.id === track.id && playing ? <FiPlay fill="currentColor" /> : <><span className="number">{String(index + 1).padStart(2, "0")}</span><FiPlay className="row-play" fill="currentColor" /></>}
                    </button>
                    <button className="track-info" onClick={() => playTrack(track)}>
                      <img src={track.image} alt="" />
                      <span><strong>{track.title}</strong><small>{track.artist}</small></span>
                    </button>
                    <span className="track-album album-column">{track.album}</span>
                    <div className="track-actions">
                      <button className={liked.includes(track.id) ? "like-button liked" : "like-button"} aria-label={liked.includes(track.id) ? "Unlike song" : "Like song"} onClick={() => toggleLike(track.id)}><FiHeart fill={liked.includes(track.id) ? "currentColor" : "none"} /></button>
                      <span className="track-duration">{track.duration}</span>
                      <button className="more-button" aria-label={`More options for ${track.title}`}><FiMoreHorizontal /></button>
                    </div>
                  </div>
                ))}
              </div>
              <p className="made-note">A little mix of old favorites and new discoveries, just for you.</p>
            </section>
          )}
        </div>
      </main>

      <footer className="player-bar">
        <div className="now-playing">
          <img src={currentTrack.image} alt="" />
          <div><strong>{currentTrack.title}</strong><span>{currentTrack.artist}</span></div>
          <button className={liked.includes(currentTrack.id) ? "like-button liked" : "like-button"} aria-label="Like current song" onClick={() => toggleLike(currentTrack.id)}><FiHeart fill={liked.includes(currentTrack.id) ? "currentColor" : "none"} /></button>
        </div>
        <div className="player-center">
          <div className="player-controls">
            <button aria-label="Shuffle"><FiShuffle /></button>
            <button aria-label="Previous track" onClick={() => playNext(-1)}><FiSkipBack fill="currentColor" /></button>
            <button className="play-toggle" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying((current) => !current)}>
              {playing ? <FiPause fill="currentColor" /> : <FiPlay fill="currentColor" />}
            </button>
            <button aria-label="Next track" onClick={() => playNext(1)}><FiSkipForward fill="currentColor" /></button>
            <button aria-label="Repeat"><FiRepeat /></button>
          </div>
          <div className="progress-row">
            <span>{formatTime(progress)}</span>
            <input
              aria-label="Track progress"
              type="range"
              min="0"
              max={currentTrack.seconds}
              value={progress}
              onChange={(event) => setProgress(Number(event.target.value))}
            />
            <span>{currentTrack.duration}</span>
          </div>
        </div>
        <div className="player-extras">
          <button aria-label="Queue"><FiList /></button>
          <FiVolume2 className="volume-icon" />
          <input aria-label="Volume" type="range" min="0" max="100" defaultValue="72" />
          <button aria-label="Expand player"><FiMaximize2 /></button>
        </div>
      </footer>
    </div>
  );
}

export default App;
