import { CircleStop, Disc, Pause, Play } from 'lucide-react'
import React, { useState } from 'react'

const Recorder = ({Icons, Title, record, stop, pauseResume, isPaused, timer, isRecording}) => {
  
  const formatTimer = (second) => {
    const minute = Math.floor(second / 60);
    const seconds = second % 60;

    return `${String(minute).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  return (
    <div className='recorder_comp'>
      <div className="recoder_head">
        {Icons}
        {Title} Recorder
      </div>  

      <div className={`main_screen main_screen_${Title}`}>
        {Icons}
      </div>
      {
        (timer || timer === 0) && 
        <p className="time">
          {formatTimer(timer)}
        </p>
      }

      <div className="controls">
        <button className="play_pause btn" onClick={pauseResume}>
          {isPaused ? <Play /> : <Pause />}
        </button>
        <button className="start btn" onClick={() => record()} disabled={isRecording}>
            <Disc />
        </button>
        <button className="stop btn" onClick={stop}>
            <CircleStop />
        </button>
      </div>
    </div>
  )
}

export default Recorder
