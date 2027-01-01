import axios from "axios";
import { useEffect, useState, type ReactNode } from "react";
import { SongContext, type Album, type Song } from "./songContextState";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_SONG_SERVICE_URL ?? "http://localhost:5001"}/api/v1`,
});

export function SongProvider({ children }: { children: ReactNode }) {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([api.get<Album[]>("/album/all"), api.get<Song[]>("/song/all")])
      .then(([albumResponse, songResponse]) => {
        if (!active) return;
        setAlbums(albumResponse.data);
        setSongs(songResponse.data);
        setError(null);
      })
      .catch(() => {
        if (active) setError("Could not load music. Check that the song service is running.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const playSong = (song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const moveTrack = (offset: number) => {
    if (songs.length === 0) return;
    const index = songs.findIndex((song) => song.id === currentSong?.id);
    const nextIndex = index < 0 ? 0 : (index + offset + songs.length) % songs.length;
    const next = songs[nextIndex];
    if (next) playSong(next);
  };

  return (
    <SongContext.Provider
      value={{
        albums,
        songs,
        loading,
        error,
        currentSong,
        isPlaying,
        playSong,
        setIsPlaying,
        nextSong: () => moveTrack(1),
        prevSong: () => moveTrack(-1),
      }}
    >
      {children}
    </SongContext.Provider>
  );
}
