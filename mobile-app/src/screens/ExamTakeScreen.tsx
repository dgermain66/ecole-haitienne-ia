import React, { useState, useEffect } from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import { Text, Button, Card, ActivityIndicator, Badge } from 'react-native-paper'
import { examApi } from '../api'
import { useNavigation, useRoute } from '@react-navigation/native'

export default function ExamTakeScreen() {
  const route = useRoute<any>()
  const navigation = useNavigation<any>()
  const [examData, setExamData] = useState<any>(null)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [currentIdx, setCurrentIdx] = useState(0)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<any>(null)

  useEffect(() => {
    const examId = route.params?.examId
    if (!examId) {
      navigation.goBack()
      return
    }
    examApi.start(examId).then((res) => {
      setExamData(res.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  async function submit() {
    if (!examData) return
    setSubmitting(true)
    try {
      const formatted = Object.entries(answers).map(([eqId, ans]) => ({ examQuestionId: eqId, answer: ans }))
      const res = await examApi.submit(examData.attemptId, formatted)
      setResult(res.data)
    } catch (e: any) {
      console.error(e)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#059669" />

  if (result) {
    return (
      <ScrollView style={s.container}>
        <Card style={s.resultCard}>
          <Card.Content style={{ alignItems: 'center' }}>
            <Text style={s.resultEmoji}>{result.passed ? '🎉' : '💪'}</Text>
            <Text style={s.resultTitle}>{result.passed ? 'Examen réussi !' : 'Continue tes efforts'}</Text>
            <Text style={s.resultScore}>{result.percentage}%</Text>
            <Text style={s.resultDetail}>{result.score} / {result.maxScore} points</Text>
          </Card.Content>
        </Card>

        {result.aiAnalysis && (
          <>
            <Card style={[s.analysisCard, { backgroundColor: '#ecfdf5' }]}>
              <Card.Content>
                <Text style={s.analysisTitle}>✓ Forces</Text>
                {result.aiAnalysis.strengths?.map((s: string, i: number) => (
                  <Text key={i} style={s.analysisItem}>• {s}</Text>
                ))}
              </Card.Content>
            </Card>
            <Card style={[s.analysisCard, { backgroundColor: '#fef2f2' }]}>
              <Card.Content>
                <Text style={s.analysisTitle}>! À améliorer</Text>
                {result.aiAnalysis.weaknesses?.map((s: string, i: number) => (
                  <Text key={i} style={s.analysisItem}>• {s}</Text>
                ))}
              </Card.Content>
            </Card>
          </>
        )}

        <Button mode="outlined" onPress={() => navigation.navigate('Tabs')} style={{ margin: 16 }}>
          Retour
        </Button>
      </ScrollView>
    )
  }

  const questions = examData?.questions || []
  const currentQ = questions[currentIdx]

  return (
    <ScrollView style={s.container}>
      <View style={s.header}>
        <Text style={s.examTitle}>{examData.exam.title}</Text>
        <Text style={s.qCounter}>Question {currentIdx + 1} / {questions.length}</Text>
      </View>

      <Card style={s.qCard}>
        <Card.Content>
          <Text style={s.qPrompt}>{currentQ?.prompt}</Text>
          {currentQ?.options?.map((opt: string, i: number) => {
            const letter = opt.charAt(0)
            const selected = answers[currentQ.examQuestionId] === letter
            return (
              <TouchableOpacity
                key={i}
                style={[s.optionBtn, selected && s.optionSelected]}
                onPress={() => setAnswers({ ...answers, [currentQ.examQuestionId]: letter })}
              >
                <Text style={[s.optionText, selected && s.optionTextSelected]}>
                  {opt}
                </Text>
              </TouchableOpacity>
            )
          })}
        </Card.Content>
      </Card>

      <View style={s.navButtons}>
        <Button
          mode="outlined"
          disabled={currentIdx === 0}
          onPress={() => setCurrentIdx(currentIdx - 1)}
        >
          ← Précédent
        </Button>
        {currentIdx < questions.length - 1 ? (
          <Button mode="contained" buttonColor="#059669" onPress={() => setCurrentIdx(currentIdx + 1)}>
            Suivant →
          </Button>
        ) : (
          <Button mode="contained" buttonColor="#059669" loading={submitting} onPress={submit}>
            Soumettre
          </Button>
        )}
      </View>
    </ScrollView>
  )
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: { marginBottom: 16 },
  examTitle: { fontSize: 18, fontWeight: '600', color: '#0f172a' },
  qCounter: { fontSize: 13, color: '#64748b', marginTop: 4 },
  qCard: { borderRadius: 12, marginBottom: 16 },
  qPrompt: { fontSize: 16, fontWeight: '500', marginBottom: 16, color: '#0f172a' },
  optionBtn: { padding: 12, borderWidth: 2, borderColor: '#e2e8f0', borderRadius: 8, marginBottom: 8 },
  optionSelected: { borderColor: '#059669', backgroundColor: '#ecfdf5' },
  optionText: { fontSize: 14, color: '#475569' },
  optionTextSelected: { color: '#065f46', fontWeight: '500' },
  navButtons: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  resultCard: { borderRadius: 12, marginBottom: 16 },
  resultEmoji: { fontSize: 64 },
  resultTitle: { fontSize: 24, fontWeight: 'bold', marginTop: 8, color: '#0f172a' },
  resultScore: { fontSize: 56, fontWeight: 'bold', color: '#059669', marginTop: 16 },
  resultDetail: { fontSize: 14, color: '#64748b', marginTop: 4 },
  analysisCard: { marginBottom: 12, borderRadius: 12 },
  analysisTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  analysisItem: { fontSize: 13, marginBottom: 4, color: '#0f172a' },
})
