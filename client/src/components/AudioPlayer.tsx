import { useState, useEffect } from 'react';
import { useAudio } from '@/contexts/AudioContext';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Music,
  Loader2,
  ChevronUp,
  ChevronDown,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AudioPlayer() {
  const {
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
  } = useAudio();
  
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [previousVolume, setPreviousVolume] = useState(volume);
  const [isVisible, setIsVisible] = useState(true);
  
  // Don't render if no tracks or if closed
  if (!currentTrack || playlist.length === 0 || !isVisible) {
    return null;
  }
  
  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * duration;
    seek(newTime);
  };
  
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (newVolume > 0) {
      setIsMuted(false);
    }
  };
  
  const toggleMute = () => {
    if (isMuted) {
      setVolume(previousVolume);
      setIsMuted(false);
    } else {
      setPreviousVolume(volume);
      setVolume(0);
      setIsMuted(true);
    }
  };
  
  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;
  
  return (
    <>
      {/* Playlist Modal */}
      <AnimatePresence>
        {showPlaylist && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-24 right-4 w-96 bg-white rounded-2xl shadow-2xl overflow-hidden z-40"
          >
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 flex justify-between items-center">
              <h3 className="font-bold text-lg">Playlist</h3>
              <button
                onClick={() => setShowPlaylist(false)}
                className="p-1 hover:bg-white/20 rounded-lg transition"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {playlist.map((track) => (
                <button
                  key={track.id}
                  onClick={() => {
                    playTrack(track);
                    setShowPlaylist(false);
                  }}
                  className={`w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition ${
                    currentTrack.id === track.id ? 'bg-purple-50' : ''
                  }`}
                >
                  {track.coverImage ? (
                    <img
                      src={track.coverImage}
                      alt={track.title}
                      className="w-12 h-12 rounded object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                      <Music className="w-6 h-6 text-white" />
                    </div>
                  )}
                  <div className="flex-1 text-left">
                    <div className={`font-medium ${currentTrack.id === track.id ? 'text-purple-600' : 'text-gray-900'}`}>
                      {track.title}
                    </div>
                    <div className="text-sm text-gray-600">{track.artist}</div>
                  </div>
                  {currentTrack.id === track.id && isPlaying && (
                    <div className="flex gap-1">
                      <div className="w-1 h-4 bg-purple-600 animate-pulse" style={{ animationDelay: '0ms' }} />
                      <div className="w-1 h-4 bg-purple-600 animate-pulse" style={{ animationDelay: '150ms' }} />
                      <div className="w-1 h-4 bg-purple-600 animate-pulse" style={{ animationDelay: '300ms' }} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Audio Player */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-50"
      >
        {/* Progress Bar */}
        <div
          onClick={handleProgressClick}
          className="h-1 bg-gray-200 cursor-pointer group relative"
        >
          <div
            className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all"
            style={{ width: `${progressPercentage}%` }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-purple-600 rounded-full opacity-0 group-hover:opacity-100 transition"
            style={{ left: `${progressPercentage}%`, marginLeft: '-6px' }}
          />
        </div>
        
        {/* Player Controls */}
        <div className="px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center gap-4">
            {/* Track Info */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {currentTrack.coverImage ? (
                <img
                  src={currentTrack.coverImage}
                  alt={currentTrack.title}
                  className="w-14 h-14 rounded object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0">
                  <Music className="w-7 h-7 text-white" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-gray-900 truncate">
                  {currentTrack.title}
                </div>
                <div className="text-sm text-gray-600 truncate">
                  {currentTrack.artist}
                  {currentTrack.album && ` • ${currentTrack.album}`}
                </div>
              </div>
            </div>
            
            {/* Playback Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={previousTrack}
                className="p-2 hover:bg-gray-100 rounded-full transition"
                title="Previous"
              >
                <SkipBack className="w-5 h-5 text-gray-700" />
              </button>
              
              <button
                onClick={togglePlay}
                disabled={isLoading}
                className="p-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full transition disabled:opacity-50"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isLoading ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : isPlaying ? (
                  <Pause className="w-6 h-6" fill="currentColor" />
                ) : (
                  <Play className="w-6 h-6" fill="currentColor" />
                )}
              </button>
              
              <button
                onClick={nextTrack}
                className="p-2 hover:bg-gray-100 rounded-full transition"
                title="Next"
              >
                <SkipForward className="w-5 h-5 text-gray-700" />
              </button>
            </div>
            
            {/* Time & Volume */}
            <div className="flex items-center gap-4 flex-1 justify-end">
              <div className="text-sm text-gray-600 font-medium whitespace-nowrap">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="p-2 hover:bg-gray-100 rounded-full transition"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-5 h-5 text-gray-700" />
                  ) : (
                    <Volume2 className="w-5 h-5 text-gray-700" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-24 accent-purple-600"
                  title="Volume"
                />
              </div>
              
              <button
                onClick={() => setShowPlaylist(!showPlaylist)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
                title="Playlist"
              >
                {showPlaylist ? (
                  <ChevronDown className="w-5 h-5 text-gray-700" />
                ) : (
                  <ChevronUp className="w-5 h-5 text-gray-700" />
                )}
              </button>
              
              <button
                onClick={() => setIsVisible(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
                title="Close Player"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
