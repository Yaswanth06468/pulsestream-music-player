import PlaylistCard from './PlaylistCard';
import './MusicGrid.css';

function MusicGrid({ items, onSelectPlaylist }) {
  return (
    <div className="music-grid">
      {items.map((item) => (
        <PlaylistCard
          key={item.id}
          item={item}
          onSelectPlaylist={onSelectPlaylist}
        />
      ))}
    </div>
  );
}

export default MusicGrid;
