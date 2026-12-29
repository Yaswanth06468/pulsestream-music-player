import { ChevronLeft, ChevronRight, Search, User, X } from 'lucide-react';
import './TopBar.css';

function TopBar({
  searchQuery,
  onSearchChange,
  onClearSearch,
  canGoBack,
  canGoForward,
  onBack,
  onForward,
}) {
  return (
    <header className="top-bar" aria-label="Top navigation">
      <div className="top-bar__history">
        <button
          type="button"
          className="top-bar__nav-btn"
          aria-label="Go back"
          title="Back"
          disabled={!canGoBack}
          onClick={onBack}
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className="top-bar__nav-btn"
          aria-label="Go forward"
          title="Forward"
          disabled={!canGoForward}
          onClick={onForward}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="top-bar__search">
        <Search size={18} className="top-bar__search-icon" aria-hidden="true" />
        <input
          type="text"
          className="top-bar__search-input"
          placeholder="What do you want to listen to?"
          aria-label="Search tracks, artists, or playlists"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="top-bar__clear-btn"
            aria-label="Clear search"
            onClick={onClearSearch}
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="top-bar__actions">
        <button
          type="button"
          className="top-bar__profile"
          aria-label="User profile"
        >
          <span className="top-bar__avatar" aria-hidden="true">
            <User size={16} />
          </span>
          <span className="top-bar__username">Alex</span>
        </button>
      </div>
    </header>
  );
}

export default TopBar;
