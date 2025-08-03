import { Mic, Video } from 'lucide-react'
import React, { useRef, useState } from 'react'
import Recorder from './components/Recorder'

const App = () => {
  const [activeTab, setActiveTab] = useState('audio');

  const [isPaused, setIsPaused] = useState({
    audio: false,
    video: false
  })

  const [urls, setUrls] = useState({
    audio: [],
    video: []
  })

  const [isRecording, setIsRecording] = useState({
    audio: false,
    video: false
  })

  const [timer, setTimer] = useState(0);

  const audioRef = useRef([]);
  const videoRef = useRef([]);

  const mediaRecordRef = useRef({
    audio: null,
    video: null
  });
  const timerRef = useRef(0);

  const handleACtiveTabs = (tab) => {
    if (tab === 'audio') {
      if (isRecording.video) {
        alert('Plese complete video before changing to audio')
        return;
      }
      setActiveTab(tab);
    } else {
      if (isRecording.audio) {
        alert('Plese complete audio before changing to video')
        return;
      }
      setActiveTab(tab)
    }
  }

  const recordAudio = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioRef.current = [];

      const audio = new MediaRecorder(stream);

      mediaRecordRef.current.audio = audio

      audio.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioRef.current.push(e.data)
        }
      }

      audio.onstop = () => {
        const audioBlog = new Blob(audioRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlog);

        setUrls(prev => ({
          ...prev,
          audio: [...prev.audio, audioUrl]
        }))
        timerRef.current = null;
      }

      audio.onpause = () => {
        setIsPaused(prev => ({
          ...prev,
          audio: true
        }));

        clearInterval(timerRef.current);
      };

      audio.onresume = () => {
        setIsPaused(prev => ({
          ...prev,
          audio: false
        }));

        startTimer();
      };

      audio.start();
      startTimer();
      setIsRecording(prev => ({
        ...prev,
        audio: true
      }))

    } catch (error) {
      console.log(error);
    }
  }

  const handleStop = (media) => {

    if (mediaRecordRef.current[media] && mediaRecordRef.current[media].state === 'recording' || mediaRecordRef.current[media].state === 'paused') {
      mediaRecordRef.current[media].stop();

      if (media === 'audio') {
        setTimer(0)
        clearInterval(timerRef.current)
      }

      setIsRecording(prev => ({
        ...prev,
        [media]: false
      }))

      setIsPaused(prev => ({
        ...prev,
        [media]: false
      }))
    }
  }

  const recordVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current = []

      const video = new MediaRecorder(stream);
      mediaRecordRef.current.video = video;

      console.log('1', mediaRecordRef.current.video);

      video.ondataavailable = (e) => {
        if (e.data.size > 0) {
          videoRef.current.push(e.data)
        }
      }

      video.onstop = () => {
        const videoBlog = new Blob(videoRef.current, { type: "video/webm" });
        const videoUrl = URL.createObjectURL(videoBlog);

        setUrls(prev => ({
          ...prev,
          video: [...prev.video, videoUrl]
        }))

        videoRef.current = null
      }

      video.onpause = () => {
        setIsPaused(prev => ({
          ...prev,
          video: true
        }));
      };

      video.onresume = () => {
        setIsPaused(prev => ({
          ...prev,
          video: false
        }));
      };

      video.start();
      setIsRecording(prev => ({
        ...prev,
        video: true
      }))
    } catch (error) {
      console.log(error);
    }
  }

  const handlePauseResume = (media) => {
    if (mediaRecordRef.current[media] && mediaRecordRef.current[media].state === 'recording') {
      mediaRecordRef.current[media].pause();
    } else if (mediaRecordRef.current[media] && mediaRecordRef.current[media].state === 'paused') {
      mediaRecordRef.current[media].resume();
    }
  }

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
  }

  return (
    <>
      <h1>Media Recorder</h1>
      <p>ecord audio and video from your device, preview recordings, and download files locally.</p>
      <div className="tabs">
        <div className={`audio tab ${activeTab === 'audio' ? 'active' : ""}`} onClick={() => handleACtiveTabs('audio')}>
          <Mic />
          Audio Recording
        </div>
        <div className={`video tab ${activeTab === 'video' ? 'active' : ""}`} onClick={() => handleACtiveTabs('video')}>
          <Video />
          Video Recording
        </div>
        <div className="bg" style={{ transform: activeTab === 'audio' ? 'translateX(0.3%)' : 'translateX(99.7%)' }}></div>
      </div>

      <div className="tab_container">
        {
          activeTab === 'audio' ?
            <Recorder isRecording={isRecording.audio} timer={timer} pauseResume={() => handlePauseResume('audio')} isPaused={isPaused.audio} record={recordAudio} stop={() => handleStop('audio')} Title='Audio' Icons={<Mic height={50} width={50} color='#824dff' />} /> :
            <Recorder isRecording={isRecording.video} pauseResume={() => handlePauseResume('video')} isPaused={isPaused.video} record={recordVideo} stop={() => handleStop('video')} Title='Video' Icons={<Video height={50} width={50} color='#9da3af' />} />
        }

        {
          urls.audio.map(currElem => {
            return <audio src={currElem} controls key={currElem} />
          })
        }

        {
          urls.video.map(currElem => {
            return <video src={currElem} controls />
          })
        }
      </div>
    </>
  )
}

export default App
