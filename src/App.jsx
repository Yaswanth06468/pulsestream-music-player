import { useState } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import NowPlayingBar from './components/NowPlayingBar';

const INITIAL_ROUTE = { page: 'home', playlistId: null };

function App() {
  const [history, setHistory] = useState([INITIAL_ROUTE]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const currentRoute = history[historyIndex];
  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;

  function navigateTo(page, playlistId = null) {
    if (
      currentRoute.page === page &&
      currentRoute.playlistId === playlistId
    ) {
      return;
    }

    const nextHistory = history.slice(0, historyIndex + 1);
    nextHistory.push({ page, playlistId });
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
  }

  function handleBack() {
    if (canGoBack) {
      setHistoryIndex((prev) => prev - 1);
    }
  }

  function handleForward() {
    if (canGoForward) {
      setHistoryIndex((prev) => prev + 1);
    }
  }

  function handleSelectPlaylist(playlistId) {
    navigateTo('playlist', playlistId);
  }

  function handleSearchChange(value) {
    setSearchQuery(value);
    if (value.trim() && currentRoute.page !== 'search') {
      navigateTo('search');
    }
  }

  function handleClearSearch() {
    setSearchQuery('');
  }

  return (
    <div className="app-shell">
      <div className="app-body">
        <Sidebar
          activePage={currentRoute.page}
          activePlaylistId={currentRoute.playlistId}
          onNavigate={(page) => navigateTo(page)}
          onSelectPlaylist={handleSelectPlaylist}
        />
        <MainContent
          currentRoute={currentRoute}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          onClearSearch={handleClearSearch}
          canGoBack={canGoBack}
          canGoForward={canGoForward}
          onBack={handleBack}
          onForward={handleForward}
          onSelectPlaylist={handleSelectPlaylist}
        />
      </div>
      <NowPlayingBar />
    </div>
  );
}

export default App;
