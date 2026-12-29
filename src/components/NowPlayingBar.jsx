import {
  AlertCircle,
  Loader2,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { usePlayback } from '../hooks/usePlayback';
import { formatTime } from '../utils/formatTime';
import './NowPlayingBar.css';

function NowPlayingBar() {
  const {
    currentTrack,
    queue,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isLoading,
    error,
    togglePlayPause,
    playNext,
    playPrevious,
    seek,
    setVolume,
    toggleMute,
    clearError,
  } = usePlayback();

  const hasTrack = Boolean(currentTrack);
  const effectiveDuration = duration || currentTrack?.durationSeconds || 0;
  const progressPercent =
    effectiveDuration > 0
      ? Math.min(100, (currentTime / effectiveDuration) * 100)
      : 0;
  const volumePercent = isMuted ? 0 : Math.round(volume * 100);
  const canGoNext = hasTrack && currentIndex + 1 < queue.length;

  function renderVolumeIcon() {
    if (isMuted || volume === 0) return <VolumeX size={18} />;
    if (volume < 0.5) return <Volume1 size={18} />;
    return <Volume2 size={18} />;
  }

  return (
    <footer className="now-playing" aria-label="Now playing bar">
      {error && (
        <div className="now-playing__error" role="alert">
          <AlertCircle size={15} aria-hidden="true" />
          <span>{error}</span>
          <button
            type="button"
            className="now-playing__error-close"
            onClick={clearError}
            aria-label="Dismiss playback error"
          >
            <X size={14} />
          </button>
        </div>
      )}

      <div className="now-playing__track">
        <div
          className="now-playing__cover"
          style={currentTrack ? { background: currentTrack.gradient } : undefined}
          aria-hidden="true"
        >
          <Music size={20} />
        </div>

        <div className="now-playing__meta">
          <div className="now-playing__title-row">
            <p className="now-playing__title">
              {currentTrack ? currentTrack.title : 'No track selected'}
            </p>
            {isPlaying && (
              <span
                className="now-playing__live-dot"
                title="Playing"
                aria-label="Active playback"
              />
            )}
          </div>
          <p className="now-playing__artist">
            {currentTrack
              ? currentTrack.artist
              : 'Select a track or playlist to listen'}
          </p>
        </div>
      </div>

      <div className="now-playing__controls">
        <div className="now-playing__buttons">
          <button
            type="button"
            className="now-playing__icon-btn"
            aria-label="Previous track"
            title="Previous track"
            disabled={!hasTrack}
            onClick={playPrevious}
          >
            <SkipBack size={18} />
          </button>

          <button
            type="button"
            className="now-playing__play-btn"
            aria-label={isPlaying ? 'Pause' : 'Play'}
            title={isPlaying ? 'Pause' : 'Play'}
            disabled={!hasTrack}
            onClick={togglePlayPause}
          >
            {isLoading ? (
              <Loader2 size={18} className="now-playing__spinner" />
            ) : isPlaying ? (
              <Pause size={18} fill="currentColor" />
            ) : (
              <Play size={18} fill="currentColor" />
            )}
          </button>

          <button
            type="button"
            className="now-playing__icon-btn"
            aria-label="Next track"
            title="Next track"
            disabled={!canGoNext}
            onClick={playNext}
          >
            <SkipForward size={18} />
          </button>
        </div>

        <div className="now-playing__progress">
          <span className="now-playing__time">{formatTime(currentTime)}</span>
          <input
            type="range"
            className="now-playing__slider"
            min={0}
            max={effectiveDuration || 0}
            step={0.1}
            value={Math.min(currentTime, effectiveDuration || 0)}
            disabled={!hasTrack || effectiveDuration === 0}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Seek playback position"
            style={{ '--range-progress': `${progressPercent}%` }}
          />
          <span className="now-playing__time">
            {formatTime(effectiveDuration)}
          </span>
        </div>
      </div>

      <div className="now-playing__volume">
        <button
          type="button"
          className="now-playing__icon-btn"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute volume' : 'Mute volume'}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {renderVolumeIcon()}
        </button>
        <input
          type="range"
          className="now-playing__slider now-playing__volume-slider"
          min={0}
          max={1}
          step={0.01}
          value={isMuted ? 0 : volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          aria-label="Volume level"
          style={{ '--range-progress': `${volumePercent}%` }}
        />
      </div>
    </footer>
  );
}

export default NowPlayingBar;
