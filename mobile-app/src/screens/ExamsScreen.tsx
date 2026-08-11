import React, { useState } from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native'
import { Text, Card, Button, TextInput, ActivityIndicator, Badge } from 'react-native-paper'
import { examApi } from '../api'
import { useNavigation } from '@react-navigation/native'

export default function ExamsScreen() {
  const [exams, setExams] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [level, setLevel] = useState('1AF')
  const navigation = useNavigation<any>()

  React.useEffect(() => {
    load()
  }, [level])

  async function load() {
    setLoading(true)
    try {
      const res = await examApi.list(level)
      setExams(res.data.exams || [])
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ScrollView style={s.container}>
      <Text style={s.title}>📝 Examens</Text>

      <View style={s.filters}>
        {['1AF', '9AF'].map((l) => (
          <TouchableOpacity
            key={l}
            style={[s.filterBtn, level === l && s.filterActive]}
            onPress={() => setLevel(l)}
          >
            <Text style={[s.filterText, level === l && s.filterTextActive]}>{l === '1AF' ? '1re AF' : '9e AF'} Math</Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#059669" />
      ) : (
        exams.map((e) => (
          <Card key={e.id} style={s.examCard}>
            <Card.Content>
              <View style={s.examHeader}>
                <Text style={s.examTitle}>{e.title}</Text>
                <Badge style={{ backgroundColor: e.examType === 'SIMULATION_OFFICIEL' ? '#a855f7' : '#3b82f6' }}>
                  {e.examType === 'SIMULATION_OFFICIEL' ? 'Simulation' : e.examType}
                </Badge>
              </View>
              <Text style={s.examDesc}>{e.description}</Text>
              <View style={s.examMeta}>
                <Text style={s.metaItem}>⏱ {e.durationMin} min</Text>
                <Text style={s.metaItem}>🎯 {e.totalPoints} pts</Text>
                <Text style={s.metaItem}>✓ {e.passingScore}%</Text>
              </View>
            </Card.Content>
            <Card.Actions>
              <Button
                mode="contained"
                buttonColor="#059669"
                onPress={() => navigation.navigate('ExamTake', { examId: e.id, exam: e })}
              >
                Commencer
              </Button>
            </Card.Actions>
          </Card>
        ))
      )}

      <Card style={s.warnCard}>
        <Card.Content>
          <Text style={s.warnText}>
            ⚠️ Les simulations sont alignées sur les compétences connues.
            Ce ne sont PAS des prédictions de l'examen officiel.
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: '#0f172a' },
  filters: { flexDirection: 'row', marginBottom: 16 },
  filterBtn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 16, marginRight: 8, backgroundColor: '#f1f5f9' },
  filterActive: { backgroundColor: '#059669' },
  filterText: { color: '#64748b', fontSize: 13, fontWeight: '500' },
  filterTextActive: { color: '#fff' },
  examCard: { marginBottom: 12, borderRadius: 12 },
  examHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  examTitle: { fontSize: 16, fontWeight: '600', flex: 1, marginRight: 8, color: '#0f172a' },
  examDesc: { fontSize: 13, color: '#64748b', marginBottom: 12 },
  examMeta: { flexDirection: 'row', gap: 16 },
  metaItem: { fontSize: 12, color: '#475569' },
  warnCard: { backgroundColor: '#fef3c7', marginTop: 8, borderRadius: 12 },
  warnText: { fontSize: 12, color: '#92400e' },
})
