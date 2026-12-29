import { AudioWaveform, Play, Sparkles } from 'lucide-react';
import { getPlaylistTracks } from '../data/musicData';
import { usePlayback } from '../hooks/usePlayback';
import './FeaturedSection.css';

function FeaturedSection({ featured, onSelectPlaylist }) {
  const { id, badge, title, description, meta, gradient } = featured;
  const { playPlaylist } = usePlayback();

  function handleListenNow() {
    const tracks = getPlaylistTracks(featured);
    playPlaylist(tracks);
  }

  return (
    <section className="featured" aria-label="Featured playlist">
      <button
        type="button"
        className="featured__artwork"
        style={{ background: gradient }}
        onClick={() => onSelectPlaylist?.(id)}
        aria-label={`Open ${title} playlist`}
      >
        <AudioWaveform size={56} strokeWidth={1.6} aria-hidden="true" />
      </button>

      <div className="featured__content">
        <span className="featured__badge">
          <Sparkles size={13} aria-hidden="true" />
          {badge}
        </span>
        <h2 className="featured__title">{title}</h2>
        <p className="featured__description">{description}</p>
        <div className="featured__footer">
          <button
            type="button"
            className="featured__play-btn"
            onClick={handleListenNow}
          >
            <Play size={16} fill="currentColor" aria-hidden="true" />
            <span>Listen Now</span>
          </button>
          <button
            type="button"
            className="featured__meta featured__meta-btn"
            onClick={() => onSelectPlaylist?.(id)}
          >
            {meta}
          </button>
        </div>
      </div>
    </section>
  );
}

export default FeaturedSection;
