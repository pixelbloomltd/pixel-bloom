import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { trpc } from '@/lib/trpc';

interface Track {
  id: number;
  title: string;
  artist: string;
  album?: string;
  duration?: number;
  audioUrl: string;
  coverImage?: string;
  genre?: string;
}

interface AudioContextType {
  // State
  currentTrack: Track | null;
  playlist: Track[];
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isLoading: boolean;
  
  // Actions
  playTrack: (track: Track) => void;
  togglePlay: () => void;
  nextTrack: () => void;
  previousTrack: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  
  // Audio element ref
  audioRef: React.RefObject<HTMLAudioElement>;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: React.Node }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [playlist, setPlaylist] = useState<Track[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.7);
  const [isLoading, setIsLoading] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  
  // Fetch playlist from backend
  const { data: tracks } = trpc.audioTracks.getAll.useQuery();
  const incrementPlayCountMutation = trpc.audioTracks.incrementPlayCount.useMutation();
  
  // Update playlist when tracks are loaded
  useEffect(() => {
    if (tracks && tracks.length > 0) {
      setPlaylist(tracks);
      // Auto-load first track if no track is selected
      if (!currentTrack) {
        setCurrentTrack(tracks[0]);
      }
    }
  }, [tracks]);
  
  // Load track from localStorage on mount (persistence)
  useEffect(() => {
    const savedTrackId = localStorage.getItem('currentTrackId');
    const savedTime = localStorage.getItem('currentTime');
    const savedVolume = localStorage.getItem('volume');
    
    if (savedVolume) {
      const vol = parseFloat(savedVolume);
      setVolumeState(vol);
      if (audioRef.current) {
        audioRef.current.volume = vol;
      }
    }
    
    if (savedTrackId && tracks) {
      const track = tracks.find(t => t.id === parseInt(savedTrackId));
      if (track) {
        setCurrentTrack(track);
        if (savedTime && audioRef.current) {
          audioRef.current.currentTime = parseFloat(savedTime);
        }
      }
    }
  }, [tracks]);
  
  // Save state to localStorage
  useEffect(() => {
    if (currentTrack) {
      localStorage.setItem('currentTrackId', currentTrack.id.toString());
    }
  }, [currentTrack]);
  
  useEffect(() => {
    localStorage.setItem('currentTime', currentTime.toString());
  }, [currentTime]);
  
  useEffect(() => {
    localStorage.setItem('volume', volume.toString());
  }, [volume]);
  
  // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };
    
    const handleDurationChange = () => {
      setDuration(audio.duration);
    };
    
    const handleEnded = () => {
      nextTrack();
    };
    
    const handleCanPlay = () => {
      setIsLoading(false);
    };
    
    const handleWaiting = () => {
      setIsLoading(true);
    };
    
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('durationchange', handleDurationChange);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('waiting', handleWaiting);
    
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('durationchange', handleDurationChange);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('waiting', handleWaiting);
    };
  }, []);
  
  const playTrack = (track: Track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    setIsLoading(true);
    
    // Increment play count
    incrementPlayCountMutation.mutate({ id: track.id });
    
    // Play audio
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.src = track.audioUrl;
        audioRef.current.play().catch(error => {
          console.error('Error playing audio:', error);
          setIsPlaying(false);
          setIsLoading(false);
        });
      }
    }, 100);
  };
  
  const togglePlay = () => {
    if (!audioRef.current || !currentTrack) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(error => {
        console.error('Error playing audio:', error);
      });
      setIsPlaying(true);
    }
  };
  
  const nextTrack = () => {
    if (!currentTrack || playlist.length === 0) return;
    
    const currentIndex = playlist.findIndex(t => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % playlist.length;
    playTrack(playlist[nextIndex]);
  };
  
  const previousTrack = () => {
    if (!currentTrack || playlist.length === 0) return;
    
    // If more than 3 seconds into the track, restart it
    if (currentTime > 3) {
      seek(0);
      return;
    }
    
    const currentIndex = playlist.findIndex(t => t.id === currentTrack.id);
    const previousIndex = currentIndex === 0 ? playlist.length - 1 : currentIndex - 1;
    playTrack(playlist[previousIndex]);
  };
  
  const seek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };
  
  const setVolume = (vol: number) => {
    setVolumeState(vol);
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
  };
  
  return (
    <AudioContext.Provider
      value={{
        currentTrack,
        playlist,
        isPlaying,
        currentTime,
        duration,
        volume,
        isLoading,
        playTrack,
        togglePlay,
        nextTrack,
        previousTrack,
        seek,
        setVolume,
        audioRef,
      }}
    >
      {/* Hidden audio element */}
      <audio ref={audioRef} />
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
