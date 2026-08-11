import React, { useState } from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native'
import { Text, Card, Button, Title, Paragraph } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { useAuthStore } from '../store/auth'

export default function HomeScreen() {
  const { user } = useAuthStore()
  const navigation = useNavigation<any>()

  const actions = [
    { icon: '📚', title: 'Cours', desc: 'Explorer le curriculum', screen: 'Cours' },
    { icon: '🤖', title: 'Professeur IA', desc: 'Poser une question', screen: 'Prof IA' },
    { icon: '📝', title: 'Examens', desc: "S'entraîner", screen: 'Examens' },
    { icon: '💭', title: 'Philosophie', desc: 'Dissertation NS4', screen: 'Philosophy' },
  ]

  return (
    <ScrollView style={s.container} contentContainerStyle={s.content}>
      <View style={s.header}>
        <Text style={s.greeting}>Bonjour, {user?.firstName} 👋</Text>
        <Text style={s.subtitle}>Que veux-tu apprendre aujourd'hui ?</Text>
      </View>

      <Card style={s.progressCard}>
        <Card.Content>
          <Text style={s.progressTitle}>Progression du jour</Text>
          <View style={s.progressRow}>
            <Text style={s.progressLabel}>Mathématiques</Text>
            <Text style={s.progressValue}>75%</Text>
          </View>
          <View style={s.progressBar}>
            <View style={[s.progressFill, { width: '75%' }]} />
          </View>
        </Card.Content>
      </Card>

      <View style={s.actions}>
        {actions.map((a, i) => (
          <TouchableOpacity
            key={i}
            style={s.actionCard}
            onPress={() => {
              if (a.screen === 'Philosophy') navigation.navigate('Philosophy')
              else if (a.screen === 'Cours') navigation.navigate('Tabs')
            }}
          >
            <Text style={s.actionIcon}>{a.icon}</Text>
            <Text style={s.actionTitle}>{a.title}</Text>
            <Text style={s.actionDesc}>{a.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Card style={s.tipCard}>
        <Card.Content>
          <Text style={s.tipTitle}>💡 Astuce du jour</Text>
          <Text style={s.tipText}>
            Utilise le Professeur IA quand tu ne comprends pas une leçon.
            Il ne donne pas la réponse, il t'aide à la trouver !
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 16, paddingBottom: 40 },
  header: { marginBottom: 24, marginTop: 20 },
  greeting: { fontSize: 28, fontWeight: 'bold', color: '#0f172a' },
  subtitle: { fontSize: 16, color: '#64748b', marginTop: 4 },
  progressCard: { marginBottom: 16, borderRadius: 12 },
  progressTitle: { fontSize: 16, fontWeight: '600', marginBottom: 12 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressLabel: { fontSize: 14, color: '#475569' },
  progressValue: { fontSize: 14, fontWeight: '600', color: '#059669' },
  progressBar: { height: 8, backgroundColor: '#e2e8f0', borderRadius: 4 },
  progressFill: { height: 8, backgroundColor: '#059669', borderRadius: 4 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 16 },
  actionCard: {
    flexBasis: '48%',
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionIcon: { fontSize: 32, marginBottom: 8 },
  actionTitle: { fontSize: 16, fontWeight: '600', color: '#0f172a' },
  actionDesc: { fontSize: 12, color: '#64748b', textAlign: 'center', marginTop: 4 },
  tipCard: { backgroundColor: '#ecfdf5', borderRadius: 12, marginBottom: 16 },
  tipTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  tipText: { fontSize: 14, color: '#065f46', lineHeight: 20 },
})
