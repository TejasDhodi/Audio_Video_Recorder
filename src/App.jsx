import { Mic, Video } from 'lucide-react'
import React, { useState } from 'react'
import Recorder from './components/Recorder'

const App = () => {
  const [activeTab, setActiveTab] = useState('audio');
  
  return (
    <>
      <h1>Media Recorder</h1>
      <p>ecord audio and video from your device, preview recordings, and download files locally.</p>
      <div className="tabs">
        <div className={`audio tab ${activeTab === 'audio' ? 'active' : ""}`} onClick={() => setActiveTab('audio')}>
          <Mic />
          Audio Recording
        </div>
        <div className={`video tab ${activeTab === 'video' ? 'active' : ""}`} onClick={() => setActiveTab('video')}>
          <Video/>
          Video Recording
        </div>
        <div className="bg" style={{transform: activeTab === 'audio' ? 'translateX(0.3%)' : 'translateX(99.7%)'}}></div>
      </div>

      <div className="tab_container">
        {
          activeTab === 'audio' ? <Recorder Title='Audio' Icons={<Mic />}/> : <Recorder Title='Video' Icons={<Video />}/>
        }
      </div>
    </>
  )
}

export default App
