import React from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import { Text, Card, Button, List, Divider } from 'react-native-paper'
import { useAuthStore } from '../store/auth'
import { paymentApi } from '../api'
import { useNavigation } from '@react-navigation/native'

export default function ProfileScreen() {
  const { user, logout } = useAuthStore()
  const navigation = useNavigation<any>()

  const menu = [
    { icon: '📊', title: 'Mon tableau de bord', screen: 'Tabs' },
    { icon: '🎯', title: 'Test de positionnement', screen: 'Tabs' },
    { icon: '📄', title: 'Mon bulletin', screen: 'Tabs' },
    { icon: '💎', title: 'Mes abonnements', screen: 'Plans' },
    { icon: '🌐', title: 'Langue : Français', screen: null },
    { icon: '🌙', title: 'Thème : Clair', screen: null },
    { icon: '❓', title: 'Aide & Support', screen: null },
    { icon: 'ℹ️', title: 'À propos', screen: null },
  ]

  return (
    <ScrollView style={s.container}>
      <View style={s.header}>
        <View style={s.avatar}>
          <Text style={s.avatarText}>{user?.firstName?.[0] || '?'}</Text>
        </View>
        <Text style={s.name}>{user?.firstName} {user?.lastName}</Text>
        <Text style={s.email}>{user?.email}</Text>
        <View style={s.roleBadge}>
          <Text style={s.roleText}>{user?.role}</Text>
        </View>
      </View>

      <Card style={s.card}>
        <Card.Content>
          {menu.map((m, i) => (
            <TouchableOpacity
              key={i}
              style={s.menuItem}
              onPress={() => m.screen === 'Tabs' && navigation.navigate('Tabs')}
            >
              <Text style={s.menuIcon}>{m.icon}</Text>
              <Text style={s.menuTitle}>{m.title}</Text>
              <Text style={s.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        buttonColor="#dc2626"
        onPress={logout}
        style={s.logoutBtn}
      >
        Se déconnecter
      </Button>

      <Text style={s.version}>École Haïtienne IA v1.0.0</Text>
    </ScrollView>
  )
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { alignItems: 'center', padding: 24, backgroundColor: '#f8fafc' },
  avatar: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: '#059669',
    justifyContent: 'center', alignItems: 'center', marginBottom: 12,
  },
  avatarText: { fontSize: 32, color: '#fff', fontWeight: 'bold' },
  name: { fontSize: 20, fontWeight: 'bold', color: '#0f172a' },
  email: { fontSize: 13, color: '#64748b', marginTop: 4 },
  roleBadge: {
    marginTop: 8, paddingVertical: 4, paddingHorizontal: 12,
    backgroundColor: '#ecfdf5', borderRadius: 12,
  },
  roleText: { fontSize: 12, color: '#059669', fontWeight: '600' },
  card: { margin: 16, borderRadius: 12 },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 14,
    borderBottomWidth: 0.5, borderBottomColor: '#e2e8f0',
  },
  menuIcon: { fontSize: 20, marginRight: 12 },
  menuTitle: { flex: 1, fontSize: 14, color: '#0f172a' },
  menuArrow: { fontSize: 24, color: '#cbd5e1' },
  logoutBtn: { margin: 16, marginTop: 8 },
  version: { textAlign: 'center', color: '#94a3b8', fontSize: 11, marginBottom: 24 },
})
