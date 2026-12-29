import { AudioLines, Music, Pause, Play } from 'lucide-react';
import './TrackRow.css';

function TrackRow({ track, index, isSelected, isPlaying, onSelectTrack }) {
  const actionLabel = isSelected && isPlaying ? 'Pause' : 'Play';

  return (
    <button
      type="button"
      className={`track-row ${isSelected ? 'track-row--selected' : ''}`}
      onClick={() => onSelectTrack?.(track)}
      aria-pressed={isSelected}
      aria-label={`${actionLabel} ${track.title} by ${track.artist}, duration ${track.duration}`}
    >
      <span className="track-row__index" aria-hidden="true">
        {isSelected ? (
          isPlaying ? (
            <AudioLines size={16} className="track-row__active-icon" />
          ) : (
            <Pause size={14} fill="currentColor" className="track-row__active-icon" />
          )
        ) : (
          <>
            <span className="track-row__num">{index + 1}</span>
            <Play size={14} fill="currentColor" className="track-row__hover-icon" />
          </>
        )}
      </span>

      <div className="track-row__main">
        <div
          className="track-row__artwork"
          style={{ background: track.gradient }}
          aria-hidden="true"
        >
          <Music size={16} />
        </div>
        <div className="track-row__info">
          <span className="track-row__title">{track.title}</span>
          <span className="track-row__artist">
            {track.artist}
            {track.genre ? ` · ${track.genre}` : ''}
          </span>
        </div>
      </div>

      <span className="track-row__album">{track.album}</span>
      <span className="track-row__duration">{track.duration}</span>
    </button>
  );
}

export default TrackRow;
