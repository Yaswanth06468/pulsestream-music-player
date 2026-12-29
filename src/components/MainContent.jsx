import {
  FEATURED_PLAYLIST,
  MADE_FOR_YOU,
  POPULAR_PLAYLISTS,
  RECENTLY_PLAYED,
  getPlaylistById,
} from '../data/musicData';
import { getGreeting } from '../utils/greeting';
import LibraryPage from '../pages/LibraryPage';
import PlaylistDetailPage from '../pages/PlaylistDetailPage';
import SearchPage from '../pages/SearchPage';
import FeaturedSection from './FeaturedSection';
import MusicGrid from './MusicGrid';
import SectionHeader from './SectionHeader';
import TopBar from './TopBar';
import './MainContent.css';

function MainContent({
  currentRoute,
  searchQuery,
  onSearchChange,
  onClearSearch,
  canGoBack,
  canGoForward,
  onBack,
  onForward,
  onSelectPlaylist,
}) {
  const greeting = getGreeting();
  const activePlaylist =
    currentRoute.page === 'playlist'
      ? getPlaylistById(currentRoute.playlistId)
      : null;

  function renderView() {
    if (currentRoute.page === 'library') {
      return <LibraryPage onSelectPlaylist={onSelectPlaylist} />;
    }

    if (currentRoute.page === 'search') {
      return (
        <SearchPage
          searchQuery={searchQuery}
          onClearSearch={onClearSearch}
          onSelectPlaylist={onSelectPlaylist}
        />
      );
    }

    if (currentRoute.page === 'playlist') {
      return (
        <PlaylistDetailPage
          playlist={activePlaylist}
          onBack={onBack}
        />
      );
    }

    return (
      <>
        <div className="main-content__welcome">
          <h1 className="main-content__greeting">{greeting}</h1>
          <p className="main-content__subtitle">
            Pick up where you left off or discover something new on PulseStream.
          </p>
        </div>

        <FeaturedSection
          featured={FEATURED_PLAYLIST}
          onSelectPlaylist={onSelectPlaylist}
        />

        <section className="main-content__section" aria-label="Recently Played">
          <SectionHeader title="Recently Played" />
          <MusicGrid
            items={RECENTLY_PLAYED}
            onSelectPlaylist={onSelectPlaylist}
          />
        </section>

        <section className="main-content__section" aria-label="Made For You">
          <SectionHeader title="Made For You" />
          <MusicGrid
            items={MADE_FOR_YOU}
            onSelectPlaylist={onSelectPlaylist}
          />
        </section>

        <section className="main-content__section" aria-label="Popular Playlists">
          <SectionHeader title="Popular Playlists" />
          <MusicGrid
            items={POPULAR_PLAYLISTS}
            onSelectPlaylist={onSelectPlaylist}
          />
        </section>
      </>
    );
  }

  return (
    <main className="main-content" aria-label="Main content">
      <TopBar
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onClearSearch={onClearSearch}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
        onBack={onBack}
        onForward={onForward}
      />

      <div className="main-content__body">{renderView()}</div>
    </main>
  );
}

export default MainContent;
