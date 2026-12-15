import React from 'react'
import ReactDOM from 'react-dom/client'
import { Capacitor } from '@capacitor/core'
import { CapacitorUpdater } from '@capgo/capacitor-updater'
import App from './App.jsx'
import './index.css'

if (Capacitor.isNativePlatform()) {
  CapacitorUpdater.notifyAppReady().catch((err) => {
    console.warn('CapacitorUpdater.notifyAppReady failed:', err)
  })
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

