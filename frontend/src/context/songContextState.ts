import { createContext, useContext } from "react";

export type Album = {
  id: number | string;
  title: string;
  description: string;
  thumbnail: string;
};

export type Song = {
  id: number | string;
  title: string;
  description: string;
  thumbnail?: string;
  audio?: string;
  album_id?: number | string;
};

export type SongContextValue = {
  albums: Album[];
  songs: Song[];
  loading: boolean;
  error: string | null;
  currentSong: Song | null;
  isPlaying: boolean;
  playSong: (song: Song) => void;
  setIsPlaying: (playing: boolean) => void;
  nextSong: () => void;
  prevSong: () => void;
};

export const SongContext = createContext<SongContextValue | null>(null);

export function useSongData() {
  const context = useContext(SongContext);
  if (!context) throw new Error("useSongData must be used inside SongProvider");
  return context;
}
