import { ArrowLeft, Disc3, Play } from 'lucide-react';
import { getPlaylistTracks } from '../data/musicData';
import { usePlayback } from '../hooks/usePlayback';
import TrackList from '../components/TrackList';
import './PlaylistDetailPage.css';

function PlaylistDetailPage({ playlist, onBack }) {
  const { playPlaylist } = usePlayback();

  if (!playlist) {
    return (
      <div className="playlist-detail">
        <button type="button" className="playlist-detail__back" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back</span>
        </button>
        <p className="playlist-detail__missing">Playlist not found.</p>
      </div>
    );
  }

  const tracks = getPlaylistTracks(playlist);

  return (
    <div className="playlist-detail">
      <button type="button" className="playlist-detail__back" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Back</span>
      </button>

      <header className="playlist-detail__hero">
        <div
          className="playlist-detail__artwork"
          style={{ background: playlist.gradient }}
          aria-hidden="true"
        >
          <Disc3 size={64} strokeWidth={1.5} />
        </div>

        <div className="playlist-detail__info">
          <span className="playlist-detail__badge">
            {playlist.tag || 'Playlist'}
          </span>
          <h1 className="playlist-detail__title">{playlist.title}</h1>
          <p className="playlist-detail__description">
            {playlist.description || playlist.subtitle}
          </p>

          <div className="playlist-detail__actions">
            <button
              type="button"
              className="playlist-detail__play-btn"
              onClick={() => playPlaylist(tracks)}
            >
              <Play size={18} fill="currentColor" aria-hidden="true" />
              <span>Play Playlist</span>
            </button>
            <span className="playlist-detail__meta">
              {tracks.length} track{tracks.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>
      </header>

      <section aria-label="Playlist tracks">
        {tracks.length > 0 ? (
          <TrackList tracks={tracks} />
        ) : (
          <p className="playlist-detail__missing">
            This playlist does not contain any tracks yet.
          </p>
        )}
      </section>
    </div>
  );
}

export default PlaylistDetailPage;
