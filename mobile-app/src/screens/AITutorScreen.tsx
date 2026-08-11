import React, { useState, useEffect, useRef } from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native'
import { Text, Button, ActivityIndicator } from 'react-native-paper'
import * as Speech from 'expo-speech'
import { aiApi } from '../api'
import { useAuthStore } from '../store/auth'

const TEACHERS = [
  { code: 'MATH', name: 'Prof. Marc Mathieu', icon: '➗' },
  { code: 'FR', name: 'Prof. Claire Fontaine', icon: '📖' },
  { code: 'KRE', name: 'Prof. Kétia Kreyòl', icon: '🇭🇹' },
  { code: 'HIST', name: 'Prof. Henri Historien', icon: '🏛️' },
  { code: 'GEO', name: 'Prof. Gisèle Géografo', icon: '🌍' },
  { code: 'SCI', name: 'Prof. Samuel Science', icon: '🔬' },
  { code: 'PHILO', name: 'Prof. Philippe Philosophe', icon: '💭' },
]

export default function AITutorScreen() {
  const { user } = useAuthStore()
  const [teacherCode, setTeacherCode] = useState('MATH')
  const [messages, setMessages] = useState<any[]>([
    { role: 'assistant', content: `Bonjour ${user?.firstName || ''} ! 👋 Pose-moi tes questions, je suis là pour t'aider.` },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const scrollRef = useRef<ScrollView>(null)

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true })
  }, [messages])

  async function send() {
    if (!input.trim() || loading) return
    const userMsg = { role: 'user', content: input }
    setMessages((m) => [...m, userMsg])
    const userInput = input
    setInput('')
    setLoading(true)

    try {
      const res = await aiApi.chat(teacherCode, [...messages, userMsg], { mode: 'tutor', lang: 'fr' })
      setMessages((m) => [...m, { role: 'assistant', content: res.data.reply }])
    } catch (e: any) {
      setMessages((m) => [...m, { role: 'assistant', content: 'Désolé, erreur de connexion.' }])
    } finally {
      setLoading(false)
    }
  }

  function speak(text: string) {
    if (speaking) {
      Speech.stop()
      setSpeaking(false)
      return
    }
    setSpeaking(true)
    Speech.speak(text, {
      language: 'fr-FR',
      onDone: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    })
  }

  return (
    <View style={s.container}>
      <View style={s.teachers}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {TEACHERS.map((t) => (
            <TouchableOpacity
              key={t.code}
              style={[s.teacherBtn, teacherCode === t.code && s.teacherActive]}
              onPress={() => setTeacherCode(t.code)}
            >
              <Text style={s.teacherIcon}>{t.icon}</Text>
              <Text style={[s.teacherName, teacherCode === t.code && s.teacherNameActive]}>
                {t.name.replace('Prof. ', '')}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView ref={scrollRef} style={s.chat} contentContainerStyle={{ padding: 16 }}>
        {messages.map((m, i) => (
          <View key={i} style={[s.msg, m.role === 'user' ? s.msgUser : s.msgBot]}>
            <Text style={[s.msgText, m.role === 'user' && s.msgTextUser]}>
              {m.content}
            </Text>
            {m.role === 'assistant' && (
              <TouchableOpacity style={s.speakBtn} onPress={() => speak(m.content)}>
                <Text style={s.speakBtnText}>{speaking ? '⏸ Stop' : '🔊 Écouter'}</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
        {loading && <ActivityIndicator style={{ marginTop: 16 }} color="#059669" />}
      </ScrollView>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={s.inputWrap}
      >
        <TextInput
          style={s.input}
          value={input}
          onChangeText={setInput}
          placeholder="Posez votre question..."
          multiline
          onFocus={() => scrollRef.current?.scrollToEnd({ animated: true })}
        />
        <TouchableOpacity style={s.sendBtn} onPress={send} disabled={loading || !input.trim()}>
          <Text style={s.sendText}>➤</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  )
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  teachers: { borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
  teacherBtn: { padding: 12, alignItems: 'center', marginRight: 8 },
  teacherActive: { borderBottomWidth: 3, borderBottomColor: '#059669' },
  teacherIcon: { fontSize: 28 },
  teacherName: { fontSize: 11, color: '#64748b', marginTop: 4 },
  teacherNameActive: { color: '#059669', fontWeight: '600' },
  chat: { flex: 1 },
  msg: { maxWidth: '85%', padding: 12, borderRadius: 12, marginBottom: 8 },
  msgUser: { alignSelf: 'flex-end', backgroundColor: '#059669' },
  msgBot: { alignSelf: 'flex-start', backgroundColor: '#f1f5f9' },
  msgText: { fontSize: 14, color: '#0f172a' },
  msgTextUser: { color: '#fff' },
  speakBtn: { marginTop: 8, padding: 4 },
  speakBtnText: { fontSize: 12, color: '#059669', fontWeight: '500' },
  inputWrap: { flexDirection: 'row', padding: 12, borderTopWidth: 1, borderTopColor: '#e2e8f0' },
  input: {
    flex: 1, borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 24,
    paddingHorizontal: 16, paddingVertical: 8, maxHeight: 100, fontSize: 14,
  },
  sendBtn: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: '#059669',
    justifyContent: 'center', alignItems: 'center', marginLeft: 8,
  },
  sendText: { color: '#fff', fontSize: 20 },
})
