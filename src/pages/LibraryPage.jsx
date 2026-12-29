import { useState } from 'react';
import { ALL_PLAYLISTS, TRACKS } from '../data/musicData';
import MusicGrid from '../components/MusicGrid';
import SectionHeader from '../components/SectionHeader';
import TrackList from '../components/TrackList';
import './LibraryPage.css';

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'playlists', label: 'Playlists' },
  { id: 'tracks', label: 'Tracks' },
];

function LibraryPage({ onSelectPlaylist }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const showPlaylists = activeFilter === 'all' || activeFilter === 'playlists';
  const showTracks = activeFilter === 'all' || activeFilter === 'tracks';

  return (
    <div className="library-page">
      <div className="library-page__header">
        <div>
          <h1 className="library-page__title">Your Library</h1>
          <p className="library-page__subtitle">
            Browse your saved playlists and full track collection.
          </p>
        </div>

        <div className="library-page__filters" role="tablist" aria-label="Library filter">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === tab.id}
              className={`library-page__chip ${
                activeFilter === tab.id ? 'library-page__chip--active' : ''
              }`}
              onClick={() => setActiveFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {showPlaylists && (
        <section aria-label="Library playlists">
          <SectionHeader
            title={`Playlists (${ALL_PLAYLISTS.length})`}
            actionLabel={null}
          />
          <MusicGrid
            items={ALL_PLAYLISTS}
            onSelectPlaylist={onSelectPlaylist}
          />
        </section>
      )}

      {showTracks && (
        <section aria-label="Library tracks">
          <SectionHeader
            title={`Tracks (${TRACKS.length})`}
            actionLabel={null}
          />
          <TrackList tracks={TRACKS} />
        </section>
      )}
    </div>
  );
}

export default LibraryPage;
