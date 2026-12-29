import { Disc3, Play } from 'lucide-react';
import { getPlaylistTracks } from '../data/musicData';
import { usePlayback } from '../hooks/usePlayback';
import './PlaylistCard.css';

function PlaylistCard({ item, onSelectPlaylist }) {
  const { id, title, subtitle, tag, gradient } = item;
  const { playPlaylist } = usePlayback();

  function handleOpenPlaylist() {
    onSelectPlaylist?.(id);
  }

  function handlePlayPlaylist(e) {
    e.stopPropagation();
    const tracks = getPlaylistTracks(item);
    playPlaylist(tracks);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpenPlaylist();
    }
  }

  return (
    <article
      className="playlist-card"
      role="button"
      tabIndex={0}
      onClick={handleOpenPlaylist}
      onKeyDown={handleKeyDown}
      aria-label={`Open ${title}`}
    >
      <div className="playlist-card__cover" style={{ background: gradient }}>
        <div className="playlist-card__artwork-pattern" aria-hidden="true">
          <Disc3 size={44} strokeWidth={1.5} />
        </div>
        {tag && <span className="playlist-card__tag">{tag}</span>}
        <button
          type="button"
          className="playlist-card__play-btn"
          aria-label={`Play ${title}`}
          title={`Play ${title}`}
          onClick={handlePlayPlaylist}
        >
          <Play size={20} fill="currentColor" />
        </button>
      </div>

      <div className="playlist-card__body">
        <h3 className="playlist-card__title">{title}</h3>
        <p className="playlist-card__subtitle">{subtitle}</p>
      </div>
    </article>
  );
}

export default PlaylistCard;
