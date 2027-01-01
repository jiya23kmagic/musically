export type Track = {
  id: number;
  title: string;
  artist: string;
  album: string;
  duration: string;
  seconds: number;
  image: string;
  playlist: string;
};

export type Playlist = {
  title: string;
  description: string;
  image: string;
  color: string;
};

export const playlists: Playlist[] = [
  {
    title: "Easy on Sunday",
    description: "Soft sounds for slow mornings.",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=700&q=85",
    color: "#b59678",
  },
  {
    title: "Indie forever",
    description: "The songs that stay with you.",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85",
    color: "#586d77",
  },
  {
    title: "Night drive",
    description: "Windows down, world on mute.",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85",
    color: "#44466c",
  },
  {
    title: "Good energy",
    description: "A little lift for your day.",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=700&q=85",
    color: "#945957",
  },
];

export const tracks: Track[] = [
  {
    id: 1,
    title: "Golden Hour",
    artist: "Kacey Musgraves",
    album: "Golden Hour",
    duration: "3:27",
    seconds: 207,
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=160&q=80",
    playlist: "Easy on Sunday",
  },
  {
    id: 2,
    title: "Sweet Disposition",
    artist: "The Temper Trap",
    album: "Conditions",
    duration: "3:54",
    seconds: 234,
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=160&q=80",
    playlist: "Indie forever",
  },
  {
    id: 3,
    title: "Sunset Lover",
    artist: "Petit Biscuit",
    album: "Presence",
    duration: "3:57",
    seconds: 237,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=160&q=80",
    playlist: "Night drive",
  },
  {
    id: 4,
    title: "Pink + White",
    artist: "Frank Ocean",
    album: "Blonde",
    duration: "3:04",
    seconds: 184,
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=160&q=80",
    playlist: "Easy on Sunday",
  },
  {
    id: 5,
    title: "The Less I Know The Better",
    artist: "Tame Impala",
    album: "Currents",
    duration: "3:36",
    seconds: 216,
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=160&q=80",
    playlist: "Indie forever",
  },
  {
    id: 6,
    title: "Space Song",
    artist: "Beach House",
    album: "Depression Cherry",
    duration: "5:20",
    seconds: 320,
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=160&q=80",
    playlist: "Night drive",
  },
  {
    id: 7,
    title: "Electric Feel",
    artist: "MGMT",
    album: "Oracular Spectacular",
    duration: "3:49",
    seconds: 229,
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=160&q=80",
    playlist: "Good energy",
  },
  {
    id: 8,
    title: "Dreams",
    artist: "Fleetwood Mac",
    album: "Rumours",
    duration: "4:17",
    seconds: 257,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=160&q=80",
    playlist: "Easy on Sunday",
  },
];
