import { CircleStop, Disc, Pause, Play, DownloadIcon, Trash } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'

const Recorder = ({ Icons, Title, record, stop, pauseResume, isPaused, timer, isRecording, streamRef, recordings, errorMessage, onDelete }) => {

  const [playingIndex, setPlayingIndex] = useState(null);

  const videoRef = useRef(null);
  const audioRef = useRef([]);

  const handlePlayPause = (index) => {
    const currentAudio = audioRef.current[index];
    if(!currentAudio) return;

    if(playingIndex === index) {
      currentAudio.pause();
      setPlayingIndex(null);
    } else {
      if(playingIndex !== null && audioRef.current[playingIndex]) {
        audioRef.current[playingIndex].pause();
        audioRef.current[playingIndex].currentTime = 0;
      }

      currentAudio.play();
      setPlayingIndex(index);
    }
  };

  useEffect(() => {
    if (Title === 'Video' && videoRef.current && streamRef?.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [streamRef, Title, isRecording]);

  const formatTimer = (second) => {
    const minute = Math.floor(second / 60);
    const seconds = second % 60;
    return `${String(minute).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  return (
    <div className="recorder">
      <div className='recorder_comp'>
        <div className="recoder_head">
          {Icons}
          {Title} Recorder
        </div>

        <div className={`main_screen main_screen_${Title}`}>
          {Title === "Video" && isRecording && streamRef?.current ? (
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              style={{ width: "100%", height: "100%", borderRadius: 10 }}
            />
          ) : (
            Icons
          )}
        </div>

        {(timer || timer === 0) && (
          <p className="time">
            {formatTimer(timer)}
          </p>
        )}

        <div className="controls">
          <button className="play_pause btn" onClick={pauseResume} disabled={!isRecording}>
            {isPaused ? <Play /> : <Pause />}
          </button>
          <button className="start btn" onClick={record} disabled={isRecording}>
            <Disc />
          </button>
          <button className="stop btn" onClick={stop} disabled={!isRecording}>
            <CircleStop />
          </button>
        </div>

        {
          errorMessage && <p className='errorMsg'>{errorMessage}</p>
        }
      </div>

      <div className={`recordings_container recordings_container_${Title}`}>
        {recordings.map((rec, index) => (
          Title === 'Audio' ? (
            <div className="audio-card" key={index}>
              <div className="logo" onClick={() => handlePlayPause(index)}>
                {playingIndex === index ? <Pause size={32} color="#fff" /> : <Play size={32} color="#fff" />}
              </div>
              <audio
                ref={(el) => (audioRef.current[index] = el)}
                src={rec}
                preload="auto"
                onEnded={() => setPlayingIndex(null)}
              />
              <p className="title">Click to {playingIndex === index ? "Pause" : "Play"}</p>
              <a href={rec} download={rec}><DownloadIcon color='#fff' /></a>
              <button className="delete_btn" onClick={() => onDelete(index)}><Trash color='red'/></button>
            </div>
          ) : (
            <div className="recordings" key={index}>
              <video src={rec} controls />
              <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                <a href={rec} download={rec}>Download <DownloadIcon color='#fff' /></a>
                <button className="delete_btn" onClick={() => onDelete(index)}><Trash color='red'/></button>
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  );
};

export default Recorder;
