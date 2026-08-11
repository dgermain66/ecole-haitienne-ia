'use client'

// =====================================================================
// IA VOCALE — Web Speech API (STT + TTS)
// =====================================================================
// Utilise les APIs natives du navigateur :
// - SpeechRecognition (reconnaissance vocale)
// - SpeechSynthesis (synthèse vocale)
// Fonctionne sur Chrome, Edge, Safari (iOS 14+)
// =====================================================================

import { useState, useEffect, useRef, useCallback } from 'react'

// =====================================================================
// 1. SPEECH-TO-TEXT (reconnaissance)
// =====================================================================

interface SpeechRecognitionType extends EventTarget {
  lang: string
  continuous: boolean
  interimResults: boolean
  maxAlternatives: number
  start: () => void
  stop: () => void
  abort: () => void
  onresult: ((event: any) => void) | null
  onerror: ((event: any) => void) | null
  onend: (() => void) | null
  onstart: (() => void) | null
}

export function useSpeechRecognition({
  lang = 'fr-FR',
  continuous = false,
  onResult,
}: {
  lang?: string
  continuous?: boolean
  onResult?: (transcript: string, isFinal: boolean) => void
} = {}) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')
  const [error, setError] = useState<string | null>(null)
  const recognitionRef = useRef<SpeechRecognitionType | null>(null)

  // Compute support synchronously
  const isSupported = typeof window !== 'undefined' && (
    !!(window as any).SpeechRecognition || !!(window as any).webkitSpeechRecognition
  )

  useEffect(() => {
    if (typeof window === 'undefined') return
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SR) return

    const recognition = new SR() as SpeechRecognitionType
    recognition.lang = lang
    recognition.continuous = continuous
    recognition.interimResults = true
    recognition.maxAlternatives = 1

    recognition.onstart = () => {
      setIsListening(true)
      setError(null)
    }

    recognition.onresult = (event: any) => {
      let interim = ''
      let final = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i]
        if (result.isFinal) {
          final += result[0].transcript
        } else {
          interim += result[0].transcript
        }
      }
      if (final) {
        setTranscript((prev) => prev + final)
        setInterimTranscript('')
        onResult?.(final, true)
      } else {
        setInterimTranscript(interim)
        onResult?.(interim, false)
      }
    }

    recognition.onerror = (event: any) => {
      setError(event.error || 'Erreur de reconnaissance')
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
      setInterimTranscript('')
    }

    recognitionRef.current = recognition

    return () => {
      recognition.abort()
    }
  }, [lang, continuous, onResult])

  const start = useCallback(() => {
    if (!recognitionRef.current) return
    setTranscript('')
    setInterimTranscript('')
    setError(null)
    try {
      recognitionRef.current.start()
    } catch (e) {
      // Already started
    }
  }, [])

  const stop = useCallback(() => {
    if (!recognitionRef.current) return
    recognitionRef.current.stop()
    setIsListening(false)
  }, [])

  const reset = useCallback(() => {
    setTranscript('')
    setInterimTranscript('')
    setError(null)
  }, [])

  return {
    isListening,
    transcript,
    interimTranscript,
    error,
    isSupported,
    start,
    stop,
    reset,
  }
}

// =====================================================================
// 2. TEXT-TO-SPEECH (synthèse vocale)
// =====================================================================

export function useSpeechSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])

  // Compute support synchronously (no setState in effect)
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

  useEffect(() => {
    if (!isSupported) return
    let active = true

    const loadVoices = () => {
      if (!active) return
      const v = window.speechSynthesis.getVoices()
      setVoices(v)
    }
    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices
    return () => {
      active = false
      if (window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = null
      }
    }
  }, [isSupported])

  const speak = useCallback(
    (text: string, options: { lang?: string; rate?: number; pitch?: number; voiceName?: string } = {}) => {
      if (!isSupported || !text.trim()) return
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = options.lang || 'fr-FR'
      utterance.rate = options.rate || 1
      utterance.pitch = options.pitch || 1

      // Try to find a matching voice (prefer French)
      const matchingVoice = voices.find(
        (v) => v.lang === utterance.lang && (options.voiceName ? v.name === options.voiceName : true)
      ) || voices.find((v) => v.lang.startsWith(utterance.lang.split('-')[0]))

      if (matchingVoice) utterance.voice = matchingVoice

      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)

      window.speechSynthesis.speak(utterance)
    },
    [isSupported, voices]
  )

  const stop = useCallback(() => {
    if (!isSupported) return
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }, [isSupported])

  return { isSpeaking, isSupported, voices, speak, stop }
}

// =====================================================================
// 3. HOOK COMBINÉ — Conversation vocale
// =====================================================================

export function useVoiceConversation({
  lang = 'fr-FR',
  onUserMessage,
}: {
  lang?: string
  onUserMessage?: (text: string) => void
} = {}) {
  const [isListening, setIsListening] = useState(false)
  const recognitionRef = useRef<SpeechRecognitionType | null>(null)
  const synthesis = useSpeechSynthesis()

  // Compute support synchronously, no setState in effect
  const isVoiceSupported = typeof window !== 'undefined' && (
    !!(window as any).SpeechRecognition || !!(window as any).webkitSpeechRecognition
  ) && synthesis.isSupported

  useEffect(() => {
    if (typeof window === 'undefined') return
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SR) return
    const recognition = new SR() as SpeechRecognitionType
    recognition.lang = lang
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onresult = (event: any) => {
      const transcript = event.results[event.results.length - 1][0].transcript
      onUserMessage?.(transcript)
    }
    recognition.onend = () => setIsListening(false)
    recognition.onerror = () => setIsListening(false)
    recognitionRef.current = recognition
    return () => recognition.abort()
  }, [lang, onUserMessage])

  const startListening = useCallback(() => {
    if (!recognitionRef.current) return
    synthesis.stop()
    try {
      recognitionRef.current.start()
      setIsListening(true)
    } catch {}
  }, [synthesis])

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop()
    setIsListening(false)
  }, [])

  const speak = synthesis.speak
  const stopSpeaking = synthesis.stop

  return {
    isListening,
    isSpeaking: synthesis.isSpeaking,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
    isVoiceSupported,
  }
}
