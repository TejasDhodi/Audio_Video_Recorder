import { Mic, Video } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import Recorder from './components/Recorder'
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  const [activeTab, setActiveTab] = useState('audio')
  const [errorMessage, setErrorMessage] = useState("");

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

  const [timer, setTimer] = useState(0)

  const audioRef = useRef([])
  const videoRef = useRef([])

  const mediaRecordRef = useRef({
    audio: null,
    video: null
  })

  const videoStreamRef = useRef(null)
  const timerRef = useRef(0)

  const handleACtiveTabs = (tab) => {
    if (tab === 'audio') {
      if (isRecording.video) {
        toast('Please complete video before changing to audio', {
          autoClose: 1500
        })
        return
      }
      setActiveTab(tab)
    } else {
      if (isRecording.audio) {
        toast('Please complete audio before changing to video',  {
          autoClose: 1500
        })
        return
      }
      setActiveTab(tab)
      setErrorMessage("")
    }
  }

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setTimer((prev) => prev + 1)
    }, 1000)
  }

  const dataURLToBlob = (dataURL) => {
    const [header, base64] = dataURL.split(',')
    const mime = header.match(/:(.*?);/)[1]
    const binary = atob(base64)
    const array = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) {
      array[i] = binary.charCodeAt(i)
    }
    return new Blob([array], { type: mime })
  }

  const recordAudio = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      audioRef.current = []

      const audio = new MediaRecorder(stream)
      mediaRecordRef.current.audio = audio

      audio.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioRef.current.push(e.data)
        }
      }

      audio.onstop = () => {
        const audioBlob = new Blob(audioRef.current, { type: 'audio/webm' })
        const audioUrl = URL.createObjectURL(audioBlob)

        setUrls((prev) => ({
          ...prev,
          audio: [...prev.audio, audioUrl]
        }))

        const reader = new FileReader()
        reader.onloadend = () => {
          const base64 = reader.result
          const stored = JSON.parse(localStorage.getItem('audios') || '[]')
          stored.push(base64)
          localStorage.setItem('audios', JSON.stringify(stored))
        }
        reader.readAsDataURL(audioBlob)

        timerRef.current = null
      }

      audio.onpause = () => {
        setIsPaused((prev) => ({ ...prev, audio: true }))
        clearInterval(timerRef.current)
      }

      audio.onresume = () => {
        setIsPaused((prev) => ({ ...prev, audio: false }))
        startTimer()
      }

      audio.start()
      startTimer()
      setIsRecording((prev) => ({ ...prev, audio: true }))
    } catch (error) {
      const errorMsg = error.toString().split(":");
      setErrorMessage(errorMsg[1])
      console.error(error)
    }
  }

  const recordVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      videoRef.current = []
      videoStreamRef.current = stream

      const video = new MediaRecorder(stream)
      mediaRecordRef.current.video = video

      video.ondataavailable = (e) => {
        if (e.data.size > 0) {
          videoRef.current.push(e.data)
        }
      }

      video.onstop = () => {
        const videoBlob = new Blob(videoRef.current, { type: 'video/webm' })
        const videoUrl = URL.createObjectURL(videoBlob)

        setUrls((prev) => ({
          ...prev,
          video: [...prev.video, videoUrl]
        }))

        const reader = new FileReader()
        reader.onloadend = () => {
          const base64 = reader.result
          const stored = JSON.parse(localStorage.getItem('videos') || '[]')
          stored.push(base64)
          localStorage.setItem('videos', JSON.stringify(stored))
        }
        reader.readAsDataURL(videoBlob)

        setTimer(0); 
        clearInterval(timerRef.current);

        stream.getTracks().forEach((track) => track.stop())
        videoStreamRef.current = null
      }

      video.onpause = () => {
        setIsPaused((prev) => ({ ...prev, video: true }))
        clearInterval(timerRef.current)
      }

      video.onresume = () => {
        setIsPaused((prev) => ({ ...prev, video: false }))
        startTimer()
      }

      video.start()
      startTimer()
      setIsRecording((prev) => ({ ...prev, video: true }))
    } catch (error) {
      const errorMsg = error.toString().split(":");
      setErrorMessage(errorMsg[1])
      console.error(error)
    }
  }

  const handleStop = (media) => {
    const recorder = mediaRecordRef.current[media]
    if (recorder && (recorder.state === 'recording' || recorder.state === 'paused')) {
      recorder.stop()

      if (media === 'audio') {
        setTimer(0)
        clearInterval(timerRef.current)
      }

      if (media === 'video' && videoStreamRef.current) {
        videoStreamRef.current.getTracks().forEach((track) => track.stop())
        videoStreamRef.current = null
      }

      setIsRecording((prev) => ({ ...prev, [media]: false }))
      setIsPaused((prev) => ({ ...prev, [media]: false }))
    }
  }

  const handlePauseResume = (media) => {
    const recorder = mediaRecordRef.current[media]
    if (recorder && recorder.state === 'recording') {
      recorder.pause()
    } else if (recorder && recorder.state === 'paused') {
      recorder.resume()
    }
  }

  const handleDeleteRecording = (media, index) => {
    setUrls((prev) => {
      const updated = [...prev[media]];
      updated.splice(index, 1);

      const storageKey = media === 'audio' ? 'audios' : 'videos';
      const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
      stored.splice(index, 1);
      localStorage.setItem(storageKey, JSON.stringify(stored));

      return {
        ...prev,
        [media]: updated
      };
    });
  };

  useEffect(() => {
    const savedAudios = JSON.parse(localStorage.getItem('audios') || '[]')
    const savedVideos = JSON.parse(localStorage.getItem('videos') || '[]')

    const audioUrls = savedAudios.map((dataUrl) => {
      const blob = dataURLToBlob(dataUrl)
      return URL.createObjectURL(blob)
    })

    const videoUrls = savedVideos.map((dataUrl) => {
      const blob = dataURLToBlob(dataUrl)
      return URL.createObjectURL(blob)
    })

    setUrls({ audio: audioUrls, video: videoUrls })
  }, [])

  return (
    <>
      <header>
        <h1>Media Recorder</h1>
        <p>Record audio and video from your device, preview recordings, and download files locally.</p>
      </header>

      <div className="tabs">
        <div
          className={`audio tab ${activeTab === 'audio' ? 'active' : ''}`}
          onClick={() => handleACtiveTabs('audio')}
        >
          <Mic />
          Audio Recording
        </div>
        <div
          className={`video tab ${activeTab === 'video' ? 'active' : ''}`}
          onClick={() => handleACtiveTabs('video')}
        >
          <Video />
          Video Recording
        </div>
        <div
          className="bg"
          style={{
            transform: activeTab === 'audio' ? 'translateX(0.6%)' : 'translateX(99.4%)'
          }}
        ></div>
      </div>

      <div className="tab_container">
        {activeTab === 'audio' ? (
          <Recorder
            onDelete={(index) => handleDeleteRecording('audio', index)}
            errorMessage={errorMessage}
            recordings={urls.audio}
            isRecording={isRecording.audio}
            timer={timer}
            pauseResume={() => handlePauseResume('audio')}
            isPaused={isPaused.audio}
            record={recordAudio}
            stop={() => handleStop('audio')}
            Title="Audio"
            Icons={<Mic height={50} width={50} color="#824dff" />}
          />
        ) : (
          <Recorder
            onDelete={(index) => handleDeleteRecording('video', index)}
            errorMessage={errorMessage}
            recordings={urls.video}
            isRecording={isRecording.video}
            timer={timer}
            pauseResume={() => handlePauseResume('video')}
            isPaused={isPaused.video}
            record={recordVideo}
            stop={() => handleStop('video')}
            Title="Video"
            Icons={<Video height={50} width={50} color="#9da3af" />}
            streamRef={videoStreamRef}
          />
        )}
      </div>
      <ToastContainer theme='dark'/>
    </>
  )
}

export default App
