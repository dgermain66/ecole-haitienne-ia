import React, { useState } from 'react'
import { View, StyleSheet, TouchableOpacity } from 'react-native'
import { Text, TextInput, Button, Card, Divider, ActivityIndicator } from 'react-native-paper'
import { useAuthStore } from '../store/auth'

export default function LoginScreen() {
  const { login, loading, error, clearError } = useAuthStore()
  const [email, setEmail] = useState('eleve@demo.ht')
  const [password, setPassword] = useState('demo123')

  const handleLogin = async () => {
    await login(email, password)
  }

  const fillDemo = (role: 'student' | 'parent' | 'teacher' | 'admin') => {
    const accounts = {
      student: 'eleve@demo.ht',
      parent: 'parent@demo.ht',
      teacher: 'prof@demo.ht',
      admin: 'admin@demo.ht',
    }
    setEmail(accounts[role])
    setPassword('demo123')
    clearError()
  }

  return (
    <View style={s.container}>
      <View style={s.logo}>
        <Text style={s.logoEmoji}>🎓</Text>
        <Text style={s.title}>École Haïtienne IA</Text>
        <Text style={s.tagline}>Apprendre. Comprendre. Réussir.</Text>
      </View>

      <Card style={s.card}>
        <Card.Content>
          <Text style={s.sectionTitle}>Se connecter</Text>

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            autoCapitalize="none"
            style={s.input}
          />
          <TextInput
            label="Mot de passe"
            value={password}
            onChangeText={setPassword}
            mode="outlined"
            secureTextEntry
            style={s.input}
          />

          {error && <Text style={s.error}>{error}</Text>}

          <Button
            mode="contained"
            onPress={handleLogin}
            loading={loading}
            disabled={loading}
            style={s.button}
            buttonColor="#059669"
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </Button>
        </Card.Content>
      </Card>

      <Card style={s.demoCard}>
        <Card.Content>
          <Text style={s.sectionTitle}>Comptes démo</Text>
          <View style={s.demoButtons}>
            {[
              { role: 'student', label: '👨‍🎓 Élève' },
              { role: 'parent', label: '👨‍👩‍👧 Parent' },
              { role: 'teacher', label: '👨‍🏫 Prof' },
              { role: 'admin', label: '⚙️ Admin' },
            ].map((d) => (
              <TouchableOpacity
                key={d.role}
                style={s.demoBtn}
                onPress={() => fillDemo(d.role as any)}
              >
                <Text style={s.demoBtnText}>{d.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={s.password}>Mot de passe : demo123</Text>
        </Card.Content>
      </Card>
    </View>
  )
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8fafc', justifyContent: 'center' },
  logo: { alignItems: 'center', marginBottom: 32 },
  logoEmoji: { fontSize: 64 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#059669', marginTop: 8 },
  tagline: { fontSize: 16, color: '#64748b', fontStyle: 'italic', marginTop: 4 },
  card: { marginBottom: 16, borderRadius: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 16, color: '#0f172a' },
  input: { marginBottom: 12 },
  error: { color: '#dc2626', marginBottom: 8 },
  button: { marginTop: 8, padding: 4 },
  demoCard: { borderRadius: 12 },
  demoButtons: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  demoBtn: {
    backgroundColor: '#e2e8f0',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  demoBtnText: { fontSize: 13, color: '#475569' },
  password: { fontSize: 12, color: '#64748b', marginTop: 8 },
})
