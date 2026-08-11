import React, { useState } from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import { Text, Card, Button, TextInput, ActivityIndicator } from 'react-native-paper'
import { aiApi } from '../api'

const SUBJECTS = [
  'La liberté consiste-t-elle à faire ce que l\'on veut ?',
  'La science nous permet-elle de tout connaître ?',
  'Peut-on être juste sans être libre ?',
  'La vérité dépend-elle de l\'opinion ?',
  'Le travail nous libère-t-il ?',
  'La conscience est-elle une malédiction ?',
]

export default function PhilosophyScreen() {
  const [subject, setSubject] = useState('')
  const [text, setText] = useState('')
  const [evaluation, setEvaluation] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [generated, setGenerated] = useState<any[]>([])

  async function generateSubjects() {
    setGenerating(true)
    try {
      const res = await aiApi.evaluateDissertation('generate_subjects', {})
      setGenerated(res.data.subjects || [])
    } catch (e: any) {
      console.error(e)
    } finally {
      setGenerating(false)
    }
  }

  async function evaluate() {
    if (!subject || !text.trim()) return
    setLoading(true)
    setEvaluation(null)
    try {
      const res = await aiApi.evaluateDissertation('evaluate', { subject, studentText: text })
      setEvaluation(res.data)
    } catch (e: any) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ScrollView style={s.container}>
      <Text style={s.title}>💭 Académie de Philosophie</Text>
      <Text style={s.subtitle}>NS4 — Apprendre à penser par soi-même</Text>

      <Card style={s.card}>
        <Card.Content>
          <Text style={s.sectionTitle}>📝 Sujets proposés</Text>
          {SUBJECTS.map((s, i) => (
            <TouchableOpacity
              key={i}
              style={[s_subject, subject === s && s_subjectActive]}
              onPress={() => setSubject(s)}
            >
              <Text style={[s_subjectText, subject === s && s_subjectTextActive]}>
                « {s} »
              </Text>
            </TouchableOpacity>
          ))}
          <Button mode="outlined" onPress={generateSubjects} loading={generating} style={{ marginTop: 12 }}>
            Générer avec IA
          </Button>
          {generated.map((g, i) => (
            <TouchableOpacity
              key={i}
              style={[s_subject, subject === g.subject && s_subjectActive]}
              onPress={() => setSubject(g.subject)}
            >
              <Text style={[s_subjectText, subject === g.subject && s_subjectTextActive]}>
                « {g.subject} »
              </Text>
              <Text style={s_subjectTheme}>{g.theme}</Text>
            </TouchableOpacity>
          ))}
        </Card.Content>
      </Card>

      {subject && (
        <Card style={s.card}>
          <Card.Content>
            <Text style={s.sectionTitle}>Sujet choisi</Text>
            <Text style={s.subjectSelected}>« {subject} »</Text>
          </Card.Content>
        </Card>
      )}

      <Card style={s.card}>
        <Card.Content>
          <Text style={s.sectionTitle}>✍️ Votre dissertation</Text>
          <TextInput
            multiline
            numberOfLines={10}
            value={text}
            onChangeText={setText}
            style={s.textArea}
            placeholder="Rédigez ici votre dissertation..."
          />
          <Button
            mode="contained"
            buttonColor="#a855f7"
            onPress={evaluate}
            loading={loading}
            disabled={!text.trim() || loading}
            style={{ marginTop: 12 }}
          >
            Évaluer ma dissertation
          </Button>
        </Card.Content>
      </Card>

      {evaluation && (
        <Card style={s.card}>
          <Card.Content style={{ alignItems: 'center' }}>
            <Text style={s.scoreLabel}>Note globale</Text>
            <Text style={s.scoreValue}>{evaluation.score}/20</Text>
            <Text style={s.scoreComment}>
              {evaluation.score >= 14 ? 'Excellent !' : evaluation.score >= 10 ? 'Travail acceptable' : 'À retravailler'}
            </Text>
          </Card.Content>
        </Card>
      )}
    </ScrollView>
  )

  // Dynamic styles
  function s_subject(s?: any) { return [s_subjectBase, s] }
}

const s_subjectBase: any = null
const s_subject = (style?: any) => style
const s_subjectActive: any = { backgroundColor: '#f3e8ff', borderColor: '#a855f7' }
const s_subjectText: any = { fontSize: 13, color: '#475569' }
const s_subjectTextActive: any = { color: '#581c87', fontWeight: '600' }
const s_subjectTheme: any = { fontSize: 11, color: '#7c3aed', marginTop: 2 }

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#a855f7' },
  subtitle: { fontSize: 14, color: '#64748b', marginBottom: 16 },
  card: { marginBottom: 12, borderRadius: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 12, color: '#0f172a' },
  subjectSelected: { fontSize: 14, fontStyle: 'italic', color: '#581c87' },
  textArea: {
    borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 8, padding: 12,
    minHeight: 200, textAlignVertical: 'top', fontSize: 14,
  },
  scoreLabel: { fontSize: 14, color: '#64748b' },
  scoreValue: { fontSize: 64, fontWeight: 'bold', color: '#a855f7' },
  scoreComment: { fontSize: 14, color: '#64748b', marginTop: 8 },
})
