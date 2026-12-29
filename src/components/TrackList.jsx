import { Clock } from 'lucide-react';
import { usePlayback } from '../hooks/usePlayback';
import TrackRow from './TrackRow';
import './TrackList.css';

function TrackList({ tracks }) {
  const { currentTrack, isPlaying, playTrack, togglePlayPause } = usePlayback();

  function handleTrackClick(track) {
    if (currentTrack?.id === track.id) {
      togglePlayPause();
    } else {
      playTrack(track, tracks);
    }
  }

  return (
    <div className="track-list">
      <div className="track-list__header" aria-hidden="true">
        <span className="track-list__col-index">#</span>
        <span>Title</span>
        <span className="track-list__col-album">Album</span>
        <span className="track-list__col-duration">
          <Clock size={14} />
        </span>
      </div>

      <div className="track-list__rows" role="list">
        {tracks.map((track, index) => (
          <div key={track.id} role="listitem">
            <TrackRow
              track={track}
              index={index}
              isSelected={currentTrack?.id === track.id}
              isPlaying={currentTrack?.id === track.id && isPlaying}
              onSelectTrack={handleTrackClick}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrackList;
