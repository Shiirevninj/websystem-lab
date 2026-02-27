import React, { useState, useRef } from 'react';
import { ChevronLeft, Play, Pause, Volume2, VolumeX, Maximize, Settings, SkipBack, SkipForward } from 'lucide-react';
import '../styles/VideoPlayer.css';

const VideoPlayer = ({ video, course, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const videoRef = useRef(null);
  const progressRef = useRef(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleProgressClick = (e) => {
    if (progressRef.current && videoRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = pos * duration;
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const skip = (seconds) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const changePlaybackSpeed = () => {
    const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
    const currentIndex = speeds.indexOf(playbackSpeed);
    const nextIndex = (currentIndex + 1) % speeds.length;
    const newSpeed = speeds[nextIndex];
    setPlaybackSpeed(newSpeed);
    if (videoRef.current) {
      videoRef.current.playbackRate = newSpeed;
    }
  };

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="video-player-page">
      {/* Header Navigation */}
      <header className="video-player-header">
        <div className="video-header-left">
          <button className="video-back-btn" onClick={onBack}>
            <ChevronLeft size={20} />
          </button>
          <div className="video-header-info">
            <h1 className="video-header-title">{video.title}</h1>
            <p className="video-header-course">{course?.title} - {video.week?.title}</p>
          </div>
        </div>
      </header>

      {/* Video Player Container */}
      <div className="video-player-container">
        <div 
          className="video-wrapper"
          onMouseEnter={() => setShowControls(true)}
          onMouseLeave={() => setShowControls(isPlaying ? false : true)}
        >
          <video
            ref={videoRef}
            className="video-element"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onClick={togglePlay}
            poster="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1920&h=1080&fit=crop"
          >
            <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Play/Pause Overlay */}
          {!isPlaying && (
            <div className="play-overlay" onClick={togglePlay}>
              <div className="play-button-large">
                <Play size={48} />
              </div>
            </div>
          )}

          {/* Video Controls */}
          <div className={`video-controls ${showControls ? 'visible' : ''}`}>
            {/* Progress Bar */}
            <div 
              className="progress-container"
              ref={progressRef}
              onClick={handleProgressClick}
            >
              <div className="progress-bar">
                <div 
                  className="progress-filled" 
                  style={{ width: `${progress}%` }}
                />
                <div 
                  className="progress-handle" 
                  style={{ left: `${progress}%` }}
                />
              </div>
            </div>

            {/* Control Buttons */}
            <div className="controls-row">
              <div className="controls-left">
                <button className="control-btn" onClick={togglePlay}>
                  {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                </button>
                <button className="control-btn" onClick={() => skip(-10)}>
                  <SkipBack size={18} />
                </button>
                <button className="control-btn" onClick={() => skip(10)}>
                  <SkipForward size={18} />
                </button>
                <div className="volume-control">
                  <button className="control-btn" onClick={toggleMute}>
                    {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="volume-slider"
                  />
                </div>
                <div className="time-display">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </div>
              </div>

              <div className="controls-right">
                <button className="control-btn speed-btn" onClick={changePlaybackSpeed}>
                  {playbackSpeed}x
                </button>
                <button className="control-btn" onClick={toggleFullscreen}>
                  <Maximize size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Video Information */}
        <div className="video-info-section">
          <div className="video-details">
            <h2 className="video-title">{video.title}</h2>
            <div className="video-metadata">
              <span className="video-duration">{video.duration}</span>
              <span className="video-separator">•</span>
              <span className="video-date">{video.date}</span>
              <span className="video-separator">•</span>
              <span className="video-size">{video.size}</span>
            </div>
            <div className="video-course-info">
              <p className="video-course-name">{course?.title}</p>
              <p className="video-week-info">Week {video.week?.week}: {video.week?.title}</p>
              <p className="video-description">{video.week?.description}</p>
            </div>
          </div>
        </div>

        {/* Related Materials */}
        {video.week?.materials && (
          <div className="related-materials">
            <h3 className="related-title">Холбогдох материалууд</h3>
            <div className="related-materials-list">
              {video.week.materials
                .filter(m => m.title !== video.title)
                .map((material, idx) => (
                  <div key={idx} className="related-material-card">
                    <div className="related-material-icon">
                      {material.type === 'pdf' ? '📄' : '▶️'}
                    </div>
                    <div className="related-material-info">
                      <div className="related-material-name">{material.title}</div>
                      <div className="related-material-meta">{material.size}</div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;