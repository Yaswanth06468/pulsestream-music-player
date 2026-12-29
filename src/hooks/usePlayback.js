import { useContext } from 'react';
import { PlaybackContext } from '../context/playbackStore';

export function usePlayback() {
  const context = useContext(PlaybackContext);
  if (!context) {
    throw new Error('usePlayback must be used within a PlaybackProvider');
  }
  return context;
}
