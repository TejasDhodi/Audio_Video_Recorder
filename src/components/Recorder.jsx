import { CircleStop, Disc, Pause, Play } from 'lucide-react'
import React from 'react'

const Recorder = ({Icons, Title}) => {
  return (
    <div className='recorder_comp'>
      <div className="recoder_head">
        {Icons}
        {Title} Recorder
      </div>

      <div className="main_screen">
        {Icons}
      </div>
      <div className="time">
        00:00
      </div>

      <div className="controls">
        <div className="play_pause">
            <Play />
            <Pause />
        </div>
        <div className="start">
            <Disc />
        </div>
        <div className="stop">
            <CircleStop />
        </div>
      </div>
    </div>
  )
}

export default Recorder
