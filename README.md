# 🎙️ Media Recorder App

A **React-based media recorder** that allows users to record **audio** and **video**, preview recordings, and download them locally. It supports **pause/resume**, displays a recording **timer**, and persists recordings using **localStorage**.

Built using:
- ⚡️ Vite (React)
- 🎧 Native Web APIs (`MediaRecorder`)
- 🎨 `lucide-react` for icons
- 🔔 `react-toastify` for Alerts

---

## 📁 Project Structure

```
media-recorder/
├── src/
│   ├── components/
│   │   └── Recorder.jsx     // Reusable UI for recording audio or video
│   ├── App.jsx              // Main logic & state management
│   ├── index.css            // Global styles
│   └── main.jsx             // Entry point
├── public/
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Features

✅ Record **audio** and **video** using your device's microphone/camera  
✅ Live **camera preview** during video recording  
✅ **Pause**, **resume**, and **stop** functionality  
✅ **Timer** to track duration  
✅ **Download** `.webm` files  
✅ Recordings are saved to **localStorage** and restored on page load  
✅ **Playback** for audio and video files  
✅ Built with reusable component logic

---

## 🚀 Getting Started

### 1. **Clone the Repo**

```bash
git clone https://github.com/TejasDhodi/Audio_Video_Recorder.git
cd Audio_Video_Recorder
```

### 2. **Install Dependencies**

```bash
npm install
```

### 3. **Run the App**

```bash
npm run dev
```

The app will run locally at [http://localhost:5173](http://localhost:5173)

---

## 📦 Dependencies

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [`lucide-react`](https://www.npmjs.com/package/lucide-react) – Beautiful, consistent icons
- [`react-toastify`](https://www.npmjs.com/package/react-toastify) – Beautiful, consistent alerts

---

## 🧩 Component Overview

### `Recorder.jsx`

- Used for both **audio** and **video** interfaces
- Accepts props:
  - `record`, `stop`, `pauseResume`
  - `isRecording`, `isPaused`
  - `recordings`: List of recorded media
  - `streamRef`: Used for video stream preview
  - `Icons`, `Title`: Customize for audio/video

---

### `App.jsx`

- Manages:
  - Media stream setup
  - Recording state
  - Playback
  - Local storage logic
- Loads recordings from `localStorage` on mount
- Prevents switching tabs mid-recording

---

### `index.css`

- Contains all styling for:
  - Tabs
  - Buttons
  - Audio/video card UIs
  - Responsive layouts

---

## 📁 Output Files

- Recordings are saved in **WebM** format
  - Audio: `audio/webm`
  - Video: `video/webm`
- Downloads use blob URLs
- Base64 stored in `localStorage` for persistence across reloads

---

## 📝 Notes

- Recording in `.mp3` or `.mp4` is **not natively supported** by `MediaRecorder`. You would need to use FFmpeg or server-side transcoding to convert formats.
- Storing large video files in `localStorage` may hit quota limits. For production, consider using **IndexedDB** or a backend storage.

---

## 📃 License

MIT — Free to use and modify.
