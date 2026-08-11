'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { apiFetch } from '@/components/views'

// =====================================================================
// PROCTORED EXAM — Hook de surveillance
// =====================================================================
// Détecte :
// - Changements d'onglet (visibilitychange)
// - Perte de focus (window blur)
// - Copier/coller (copy, paste, cut)
// - Clic droit (contextmenu)
// - Webcam (getUserMedia)
// - Plein écran (fullscreenchange)
// =====================================================================

export interface Violation {
  type: string
  timestamp: string
  details?: string
}

export function useProctor({
  proctorSessionId,
  enabled = true,
}: {
  proctorSessionId?: string
  enabled?: boolean
}) {
  const [violations, setViolations] = useState<Violation[]>([])
  const [warnings, setWarnings] = useState(0)
  const [terminated, setTerminated] = useState(false)
  const [webcamActive, setWebcamActive] = useState(false)
  const [fullscreenActive, setFullscreenActive] = useState(false)
  const [lastWarning, setLastWarning] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const reportViolation = useCallback(async (type: string, details?: string) => {
    if (!proctorSessionId || terminated) return
    const violation: Violation = {
      type,
      timestamp: new Date().toISOString(),
      details,
    }
    setViolations((v) => [...v, violation])

    try {
      const res = await apiFetch('/api/proctor/violation', {
        method: 'POST',
        body: JSON.stringify({ proctorSessionId, type, details }),
      })
      setWarnings(res.proctorSession.warnings || 0)
      if (res.warning) setLastWarning(res.warning)
      if (res.terminated) {
        setTerminated(true)
      }
    } catch (e) {
      console.error('[Proctor] Report violation failed:', e)
    }
  }, [proctorSessionId, terminated])

  // Set up event listeners
  useEffect(() => {
    if (!enabled || !proctorSessionId) return

    const handleVisibility = () => {
      if (document.hidden) {
        reportViolation('tab_switch', 'L\'élève a changé d\'onglet')
      }
    }
    const handleBlur = () => reportViolation('window_blur', 'Fenêtre a perdu le focus')
    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault()
      reportViolation('copy', 'Tentative de copie')
    }
    const handlePaste = (e: ClipboardEvent) => {
      e.preventDefault()
      reportViolation('paste', 'Tentative de collage')
    }
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
      reportViolation('right_click', 'Clic droit détecté')
    }
    const handleFullscreen = () => {
      const isFs = !!document.fullscreenElement
      setFullscreenActive(isFs)
      if (!isFs) {
        reportViolation('fullscreen_exit', 'Sortie du plein écran')
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)
    window.addEventListener('blur', handleBlur)
    document.addEventListener('copy', handleCopy)
    document.addEventListener('paste', handlePaste)
    document.addEventListener('cut', handleCopy)
    document.addEventListener('contextmenu', handleContextMenu)
    document.addEventListener('fullscreenchange', handleFullscreen)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener('blur', handleBlur)
      document.removeEventListener('copy', handleCopy)
      document.removeEventListener('paste', handlePaste)
      document.removeEventListener('cut', handleCopy)
      document.removeEventListener('contextmenu', handleContextMenu)
      document.removeEventListener('fullscreenchange', handleFullscreen)
    }
  }, [enabled, proctorSessionId, reportViolation])

  // Start webcam
  const startWebcam = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240, facingMode: 'user' },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.play()
      }
      setWebcamActive(true)

      // Send periodic snapshots metadata
      if (proctorSessionId) {
        intervalRef.current = setInterval(async () => {
          try {
            // Capture frame
            if (videoRef.current) {
              const canvas = document.createElement('canvas')
              canvas.width = 320
              canvas.height = 240
              const ctx = canvas.getContext('2d')
              if (ctx) {
                ctx.drawImage(videoRef.current, 0, 0, 320, 240)
                // Compute simple "presence" detection : check if image has variance
                const data = ctx.getImageData(0, 0, 320, 240).data
                let variance = 0
                let avg = 0
                for (let i = 0; i < data.length; i += 4) {
                  avg += data[i] // R
                }
                avg /= (data.length / 4)
                for (let i = 0; i < data.length; i += 4) {
                  variance += Math.abs(data[i] - avg)
                }
                variance /= (data.length / 4)
                // If variance < threshold, likely no face (blank wall)
                const score = variance > 10 ? Math.min(0.95, variance / 50) : 0.1

                await apiFetch('/api/proctor/snapshot', {
                  method: 'POST',
                  body: JSON.stringify({
                    proctorSessionId,
                    score,
                  }),
                })

                if (score < 0.2) {
                  reportViolation('webcam_off', 'Visage non détecté ou webcam couverte')
                }
              }
            }
          } catch (e) {
            // Silent fail
          }
        }, 30000) // every 30 seconds
      }
      return true
    } catch (e: any) {
      console.error('[Proctor] Webcam error:', e)
      reportViolation('webcam_off', `Webcam refusée : ${e.message}`)
      return false
    }
  }, [proctorSessionId, reportViolation])

  const stopWebcam = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setWebcamActive(false)
  }, [])

  const enterFullscreen = useCallback(async () => {
    try {
      await document.documentElement.requestFullscreen()
      setFullscreenActive(true)
      return true
    } catch (e) {
      return false
    }
  }, [])

  const exitFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen()
    }
    setFullscreenActive(false)
  }, [])

  // Cleanup
  useEffect(() => {
    return () => {
      stopWebcam()
    }
  }, [stopWebcam])

  return {
    violations,
    warnings,
    terminated,
    webcamActive,
    fullscreenActive,
    lastWarning,
    videoRef,
    startWebcam,
    stopWebcam,
    enterFullscreen,
    exitFullscreen,
    reportViolation,
  }
}
