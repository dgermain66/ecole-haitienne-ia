import React, { useState, useEffect } from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import { Text, Card, ActivityIndicator, List, Button } from 'react-native-paper'
import { curriculumApi } from '../api'

export default function CoursesScreen() {
  const [curriculums, setCurriculums] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [level, setLevel] = useState('1AF')
  const [subject, setSubject] = useState('MATH')

  useEffect(() => {
    load()
  }, [level, subject])

  async function load() {
    setLoading(true)
    try {
      const res = await curriculumApi.list(level, subject)
      setCurriculums(res.data.curriculums || [])
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const levels = ['1AF', '9AF', 'NS4']
  const subjects = [
    { code: 'MATH', label: '➗ Math', color: '#10b981' },
    { code: 'FR', label: '📖 FR', color: '#3b82f6' },
    { code: 'KRE', label: '🇭🇹 KRE', color: '#f59e0b' },
    { code: 'HIST', label: '🏛️ Hist', color: '#ef4444' },
    { code: 'GEO', label: '🌍 Géo', color: '#8b5cf6' },
    { code: 'SCI', label: '🔬 Scien', color: '#06b6d4' },
    { code: 'PHILO', label: '💭 Philo', color: '#a855f7' },
  ]

  return (
    <ScrollView style={s.container}>
      <Text style={s.title}>📚 Cours</Text>

      <View style={s.filters}>
        {levels.map((l) => (
          <TouchableOpacity
            key={l}
            style={[s.filterBtn, level === l && s.filterActive]}
            onPress={() => setLevel(l)}
          >
            <Text style={[s.filterText, level === l && s.filterTextActive]}>{l}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.subjectScroll}>
        {subjects.map((sub) => (
          <TouchableOpacity
            key={sub.code}
            style={[s.subjectBtn, subject === sub.code && { backgroundColor: sub.color }]}
            onPress={() => setSubject(sub.code)}
          >
            <Text style={[s.subjectText, subject === sub.code && { color: '#fff' }]}>
              {sub.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {loading ? (
        <ActivityIndicator style={s.loading} size="large" color="#059669" />
      ) : curriculums.length === 0 ? (
        <Card style={s.empty}>
          <Card.Content>
            <Text style={s.emptyText}>Aucun cours pour {level} {subject}</Text>
            <Text style={s.emptySub}>Disponible : 1re AF Math, Kreyòl, FR / 9e AF Math, Histoire, Sciences / NS4 Philo</Text>
          </Card.Content>
        </Card>
      ) : (
        curriculums.map((c) => (
          <View key={c.id} style={s.curriculum}>
            <Text style={s.curTitle}>{c.subject.name} — {c.level.name}</Text>
            {c.units.map((u: any) => (
              <List.Accordion key={u.id} title={u.title} style={s.unit}>
                {u.chapters.map((ch: any) => (
                  <List.Accordion key={ch.id} title={ch.title} style={s.chapter}>
                    {ch.lessons.map((l: any) => (
                      <List.Item
                        key={l.id}
                        title={l.title}
                        description={`${l.estimatedMinutes} min • ${l.difficulty}`}
                        left={(props) => <List.Icon {...props} icon="play-circle" color="#059669" />}
                        onPress={() => {}}
                      />
                    ))}
                  </List.Accordion>
                ))}
              </List.Accordion>
            ))}
          </View>
        ))
      )}
    </ScrollView>
  )
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', padding: 16, color: '#0f172a' },
  filters: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 8 },
  filterBtn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 16, marginRight: 8, backgroundColor: '#f1f5f9' },
  filterActive: { backgroundColor: '#059669' },
  filterText: { color: '#64748b', fontSize: 13, fontWeight: '500' },
  filterTextActive: { color: '#fff' },
  subjectScroll: { paddingHorizontal: 16, marginBottom: 16 },
  subjectBtn: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, marginRight: 8, backgroundColor: '#f1f5f9' },
  subjectText: { color: '#475569', fontSize: 13, fontWeight: '500' },
  loading: { marginTop: 40 },
  empty: { margin: 16, borderRadius: 12 },
  emptyText: { fontSize: 16, textAlign: 'center', marginBottom: 8 },
  emptySub: { fontSize: 12, color: '#64748b', textAlign: 'center' },
  curriculum: { marginBottom: 16 },
  curTitle: { fontSize: 16, fontWeight: '600', paddingHorizontal: 16, paddingVertical: 8, color: '#059669' },
  unit: { backgroundColor: '#f8fafc' },
  chapter: { backgroundColor: '#fff', paddingLeft: 16 },
})
