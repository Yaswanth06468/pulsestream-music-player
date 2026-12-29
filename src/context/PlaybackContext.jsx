import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { PlaybackContext } from './playbackStore';

export function PlaybackProvider({ children }) {
  const audioRef = useRef(null);

  const [currentTrack, setCurrentTrack] = useState(null);
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Refs keep event listeners in sync with latest queue/index without re-binding.
  const queueRef = useRef(queue);
  const currentIndexRef = useRef(currentIndex);
  const playRequestIdRef = useRef(0);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = 'auto';
      audio.volume = 0.75;
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const startAudioForTrack = useCallback(
    (track) => {
      const audio = getAudio();
      const requestId = ++playRequestIdRef.current;

      if (!track || !track.audioUrl) {
        audio.pause();
        audio.removeAttribute('src');
        setIsPlaying(false);
        setIsLoading(false);
        setCurrentTime(0);
        setDuration(track?.durationSeconds ?? 0);
        setError('Audio source is unavailable for this track.');
        return;
      }

      setError(null);
      setIsLoading(true);
      setCurrentTime(0);
      setDuration(track.durationSeconds ?? 0);

      audio.pause();
      audio.src = track.audioUrl;
      audio.load();

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          if (requestId !== playRequestIdRef.current) return;
          if (err.name === 'AbortError') {
            setIsLoading(false);
            return;
          }
          setIsPlaying(false);
          setIsLoading(false);
          if (err.name === 'NotAllowedError') {
            setError('Playback was blocked by your browser. Click Play to start.');
          } else {
            setError(`Unable to play "${track.title}".`);
          }
        });
      }
    },
    [getAudio]
  );

  const playTrack = useCallback(
    (track, trackList = null) => {
      if (!track) return;

      let nextQueue = queueRef.current;
      let nextIndex = -1;

      if (Array.isArray(trackList) && trackList.length > 0) {
        nextQueue = trackList;
        nextIndex = trackList.findIndex((item) => item.id === track.id);
      } else {
        const existingIndex = nextQueue.findIndex((item) => item.id === track.id);
        if (existingIndex !== -1) {
          nextIndex = existingIndex;
        } else {
          nextQueue = [track];
          nextIndex = 0;
        }
      }

      if (nextIndex === -1) {
        nextQueue = [track];
        nextIndex = 0;
      }

      setQueue(nextQueue);
      setCurrentIndex(nextIndex);
      setCurrentTrack(track);
      startAudioForTrack(track);
    },
    [startAudioForTrack]
  );

  const playPlaylist = useCallback(
    (playlistTracks) => {
      if (!Array.isArray(playlistTracks) || playlistTracks.length === 0) {
        setError('This playlist is empty.');
        return;
      }
      playTrack(playlistTracks[0], playlistTracks);
    },
    [playTrack]
  );

  const togglePlayPause = useCallback(() => {
    if (!currentTrack) return;

    const audio = getAudio();
    if (!currentTrack.audioUrl) {
      setError('Audio source is unavailable for this track.');
      return;
    }

    if (!audio.paused) {
      audio.pause();
      return;
    }

    if (!audio.getAttribute('src') || audio.error) {
      startAudioForTrack(currentTrack);
      return;
    }

    setError(null);
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        if (err.name === 'AbortError') {
          setIsLoading(false);
          return;
        }
        setIsPlaying(false);
        setIsLoading(false);
        if (err.name === 'NotAllowedError') {
          setError('Browser autoplay blocked. Click Play again to start.');
        } else {
          setError('Unable to resume playback.');
        }
      });
    }
  }, [currentTrack, getAudio, startAudioForTrack]);

  const playNext = useCallback(() => {
    const activeQueue = queueRef.current;
    const idx = currentIndexRef.current;

    if (activeQueue.length === 0) return;

    if (idx + 1 < activeQueue.length) {
      const nextTrack = activeQueue[idx + 1];
      setCurrentIndex(idx + 1);
      setCurrentTrack(nextTrack);
      startAudioForTrack(nextTrack);
    } else {
      const audio = getAudio();
      audio.pause();
      audio.currentTime = 0;
      setCurrentTime(0);
      setIsPlaying(false);
    }
  }, [getAudio, startAudioForTrack]);

  const playPrevious = useCallback(() => {
    const audio = getAudio();
    const activeQueue = queueRef.current;
    const idx = currentIndexRef.current;

    if (!currentTrack) return;

    if (audio.currentTime > 3 || idx <= 0) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }

    const prevTrack = activeQueue[idx - 1];
    if (prevTrack) {
      setCurrentIndex(idx - 1);
      setCurrentTrack(prevTrack);
      startAudioForTrack(prevTrack);
    }
  }, [currentTrack, getAudio, startAudioForTrack]);

  const seek = useCallback(
    (time) => {
      if (!currentTrack) return;
      const audio = getAudio();
      const maxDuration = Number.isFinite(audio.duration) && audio.duration > 0
        ? audio.duration
        : duration;
      const clamped = Math.max(0, Math.min(time, maxDuration || 0));
      audio.currentTime = clamped;
      setCurrentTime(clamped);
    },
    [currentTrack, duration, getAudio]
  );

  const setVolume = useCallback(
    (nextVolume) => {
      const audio = getAudio();
      const clamped = Math.max(0, Math.min(1, nextVolume));
      audio.volume = clamped;
      setVolumeState(clamped);
      if (clamped > 0 && audio.muted) {
        audio.muted = false;
        setIsMuted(false);
      } else if (clamped === 0) {
        audio.muted = true;
        setIsMuted(true);
      }
    },
    [getAudio]
  );

  const toggleMute = useCallback(() => {
    const audio = getAudio();
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, [getAudio]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  useEffect(() => {
    const audio = getAudio();

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
      setIsLoading(false);
    };

    const handleCanPlay = () => {
      setIsLoading(false);
    };

    const handleWaiting = () => {
      setIsLoading(true);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handlePlay = () => {
      setIsPlaying(true);
      setIsLoading(false);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleEnded = () => {
      playNext();
    };

    const handleError = () => {
      if (!audio.getAttribute('src')) return;
      setIsLoading(false);
      setIsPlaying(false);
      setError('Failed to load audio source. Please try another track.');
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.pause();
    };
  }, [getAudio, playNext]);

  const value = {
    currentTrack,
    queue,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isLoading,
    error,
    playTrack,
    playPlaylist,
    togglePlayPause,
    playNext,
    playPrevious,
    seek,
    setVolume,
    toggleMute,
    clearError,
  };

  return (
    <PlaybackContext.Provider value={value}>
      {children}
    </PlaybackContext.Provider>
  );
}
