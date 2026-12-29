# PulseStream — Music Streaming Web Application

PulseStream is a responsive, dark-themed music streaming web application built with React, Vite, and the HTML5 Audio API.

## Features

- **Dark Music-Streaming Design System**: Built with reusable CSS custom properties (`src/styles/variables.css`) and a global CSS reset (`src/styles/reset.css`).
- **Navigation & Views**:
  - **Home**: Personalized greeting, featured playlist banner, Recently Played, Made For You, and Popular Playlists.
  - **Search**: Live filtering across tracks, artists, albums, and playlists with clear-search and empty state.
  - **Your Library**: Filterable collection (`All`, `Playlists`, `Tracks`).
  - **Playlist Detail**: Artwork, description, track list, and Play Playlist action, plus TopBar back/forward history.
- **HTML5 Audio Playback (`PlaybackContext` + `usePlayback`)**:
  - Play, pause, resume, next track, previous track, and automatic advance on track end.
  - Interactive progress seeking, formatted time display, volume slider, and mute/unmute toggle.
  - Loading and error state handling for unavailable audio or browser autoplay restrictions.

## Project Structure

```text
public/
  audio/          # Original local royalty-free WAV samples (track-1.wav .. track-12.wav)
src/
  assets/         # Static assets
  components/     # Sidebar, TopBar, MainContent, NowPlayingBar, PlaylistCard, MusicGrid, TrackList, TrackRow, FeaturedSection, SectionHeader
  context/        # PlaybackContext (React Context + HTML5 Audio API)
  data/           # musicData.js (configurable track & playlist metadata)
  hooks/          # usePlayback custom hook
  pages/          # LibraryPage, SearchPage, PlaylistDetailPage
  styles/         # reset.css, variables.css, global.css
  utils/          # formatTime.js, greeting.js
```

## Audio Sources & Licensing

All 12 full-length MP3 tracks in `public/audio/` are royalty-free works by **Kevin MacLeod (incompetech.com)**, licensed under **Creative Commons: By Attribution 4.0 License (CC BY 4.0)** (`https://creativecommons.org/licenses/by/4.0/`), covering **Electronic**, **Pop**, **Lo-fi**, **Acoustic**, and **Instrumental** genres. Audio URLs and metadata are configured in `src/data/musicData.js`.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run lint` — Run `oxlint`
- `npm run build` — Build for production into `dist/`
- `npm run preview` — Preview the production build locally

## Vercel Deployment

The project is pre-configured for Vercel with `vercel.json` (SPA rewrite to `/index.html`) and root-relative `/audio/` asset paths:

1. Import the repository in Vercel.
2. Framework Preset: **Vite**.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.
