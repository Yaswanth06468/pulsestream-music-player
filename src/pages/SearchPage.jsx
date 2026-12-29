import { SearchX, X } from 'lucide-react';
import { ALL_PLAYLISTS, TRACKS } from '../data/musicData';
import MusicGrid from '../components/MusicGrid';
import SectionHeader from '../components/SectionHeader';
import TrackList from '../components/TrackList';
import './SearchPage.css';

function SearchPage({ searchQuery, onClearSearch, onSelectPlaylist }) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const hasQuery = normalizedQuery.length > 0;

  const matchingTracks = hasQuery
    ? TRACKS.filter(
        (track) =>
          track.title.toLowerCase().includes(normalizedQuery) ||
          track.artist.toLowerCase().includes(normalizedQuery) ||
          track.album.toLowerCase().includes(normalizedQuery) ||
          (track.genre && track.genre.toLowerCase().includes(normalizedQuery))
      )
    : TRACKS;

  const matchingPlaylists = hasQuery
    ? ALL_PLAYLISTS.filter(
        (playlist) =>
          playlist.title.toLowerCase().includes(normalizedQuery) ||
          playlist.subtitle.toLowerCase().includes(normalizedQuery) ||
          (playlist.tag && playlist.tag.toLowerCase().includes(normalizedQuery))
      )
    : ALL_PLAYLISTS.slice(0, 5);

  const hasResults = matchingTracks.length > 0 || matchingPlaylists.length > 0;

  return (
    <div className="search-page">
      <div className="search-page__header">
        <div>
          <h1 className="search-page__title">
            {hasQuery ? `Results for "${searchQuery.trim()}"` : 'Search PulseStream'}
          </h1>
          <p className="search-page__subtitle">
            {hasQuery
              ? `Found ${matchingTracks.length} track${matchingTracks.length === 1 ? '' : 's'} and ${matchingPlaylists.length} playlist${matchingPlaylists.length === 1 ? '' : 's'}.`
              : 'Type in the search bar above to filter tracks, artists, albums, and playlists.'}
          </p>
        </div>

        {hasQuery && (
          <button
            type="button"
            className="search-page__clear-btn"
            onClick={onClearSearch}
          >
            <X size={16} aria-hidden="true" />
            <span>Clear search</span>
          </button>
        )}
      </div>

      {!hasResults ? (
        <div className="search-page__empty">
          <div className="search-page__empty-icon" aria-hidden="true">
            <SearchX size={32} />
          </div>
          <h2 className="search-page__empty-title">No matches found</h2>
          <p className="search-page__empty-text">
            We could not find any tracks, artists, or playlists matching &ldquo;
            {searchQuery.trim()}&rdquo;. Try a different keyword.
          </p>
          <button
            type="button"
            className="search-page__empty-btn"
            onClick={onClearSearch}
          >
            Clear search
          </button>
        </div>
      ) : (
        <>
          {matchingTracks.length > 0 && (
            <section aria-label="Matching tracks">
              <SectionHeader
                title={hasQuery ? 'Tracks' : 'Browse Tracks'}
                actionLabel={null}
              />
              <TrackList tracks={matchingTracks} />
            </section>
          )}

          {matchingPlaylists.length > 0 && (
            <section aria-label="Matching playlists">
              <SectionHeader
                title={hasQuery ? 'Playlists & Albums' : 'Featured Playlists'}
                actionLabel={null}
              />
              <MusicGrid
                items={matchingPlaylists}
                onSelectPlaylist={onSelectPlaylist}
              />
            </section>
          )}
        </>
      )}
    </div>
  );
}

export default SearchPage;
