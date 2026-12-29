import {
  AudioWaveform,
  Home,
  Library,
  ListMusic,
  Plus,
  Search,
} from 'lucide-react';
import { SIDEBAR_PLAYLISTS } from '../data/musicData';
import './Sidebar.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'library', label: 'Your Library', icon: Library },
];

function Sidebar({
  activePage,
  activePlaylistId,
  onNavigate,
  onSelectPlaylist,
}) {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar__brand">
        <div className="sidebar__logo" aria-hidden="true">
          <AudioWaveform size={22} />
        </div>
        <span className="sidebar__title">PulseStream</span>
      </div>

      <nav className="sidebar__nav">
        <ul className="sidebar__list">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activePage === id;
            return (
              <li key={id}>
                <button
                  type="button"
                  className={`sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigate(id)}
                >
                  <Icon size={20} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sidebar__library">
        <div className="sidebar__library-header">
          <span className="sidebar__library-title">Playlists</span>
          <button
            type="button"
            className="sidebar__add-btn"
            aria-label="Open Your Library"
            title="Open Your Library"
            onClick={() => onNavigate('library')}
          >
            <Plus size={16} />
          </button>
        </div>

        <ul className="sidebar__playlists" aria-label="Saved playlists">
          {SIDEBAR_PLAYLISTS.map((playlist) => {
            const isSelected =
              activePage === 'playlist' && activePlaylistId === playlist.id;
            return (
              <li key={playlist.id}>
                <button
                  type="button"
                  className={`sidebar__playlist-item ${
                    isSelected ? 'sidebar__playlist-item--active' : ''
                  }`}
                  onClick={() => onSelectPlaylist(playlist.id)}
                >
                  <span className="sidebar__playlist-icon" aria-hidden="true">
                    <ListMusic size={16} />
                  </span>
                  <span className="sidebar__playlist-info">
                    <span className="sidebar__playlist-name">{playlist.name}</span>
                    <span className="sidebar__playlist-count">
                      {playlist.trackCount} tracks
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

export default Sidebar;
