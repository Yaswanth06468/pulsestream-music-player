import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PlaybackProvider } from './context/PlaybackContext';
import './styles/global.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PlaybackProvider>
      <App />
    </PlaybackProvider>
  </StrictMode>,
);
