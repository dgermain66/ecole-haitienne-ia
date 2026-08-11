import React from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import { Text, Card } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'

export default function LessonScreen() {
  const route = (require('@react-navigation/native') as any).useRoute()
  const navigation = useNavigation<any>()
  const lesson = route.params?.lesson

  if (!lesson) {
    return (
      <View style={s.container}>
        <Text>Aucune leçon sélectionnée</Text>
      </View>
    )
  }

  return (
    <ScrollView style={s.container}>
      <Text style={s.title}>{lesson.title}</Text>
      <Card style={s.card}>
        <Card.Content>
          <Text style={s.content}>{lesson.content || 'Contenu indisponible'}</Text>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: '#0f172a' },
  card: { borderRadius: 12 },
  content: { fontSize: 14, lineHeight: 22, color: '#0f172a' },
})
