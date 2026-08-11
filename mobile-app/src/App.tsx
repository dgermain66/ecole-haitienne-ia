import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { PaperProvider, DefaultTheme } from 'react-native-paper'
import { StatusBar } from 'expo-status-bar'
import { useColorScheme } from 'react-native'

import HomeScreen from './screens/HomeScreen'
import LoginScreen from './screens/LoginScreen'
import CoursesScreen from './screens/CoursesScreen'
import LessonScreen from './screens/LessonScreen'
import AITutorScreen from './screens/AITutorScreen'
import ExamsScreen from './screens/ExamsScreen'
import ExamTakeScreen from './screens/ExamTakeScreen'
import PhilosophyScreen from './screens/PhilosophyScreen'
import ProfileScreen from './screens/ProfileScreen'
import { useAuthStore } from './store/auth'

const Tab = createBottomTabNavigator()
const Stack = createNativeStackNavigator()

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#059669',
    accent: '#10b981',
    background: '#ffffff',
    surface: '#f8fafc',
  },
}

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#059669',
        headerStyle: { backgroundColor: '#fff' },
        headerTintColor: '#059669',
      }}
    >
      <Tab.Screen name="Accueil" component={HomeScreen} />
      <Tab.Screen name="Cours" component={CoursesScreen} />
      <Tab.Screen name="Prof IA" component={AITutorScreen} />
      <Tab.Screen name="Examens" component={ExamsScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  )
}

export default function App() {
  const isDark = useColorScheme() === 'dark'
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)

  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        <Stack.Navigator>
          {!isAuthenticated ? (
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          ) : (
            <>
              <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
              <Stack.Screen name="Lesson" component={LessonScreen} />
              <Stack.Screen name="ExamTake" component={ExamTakeScreen} options={{ title: 'Examen' }} />
              <Stack.Screen name="Philosophy" component={PhilosophyScreen} options={{ title: 'Académie de Philosophie' }} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </PaperProvider>
  )
}
