'use client'

import { useEffect } from 'react'
import { useAppStore } from '@/lib/store'
import { apiFetch, AppHeader, AppFooter, HomePage, LoginPage, RegisterPage } from '@/components/views'
import {
  StudentDashboard, CoursesView, LessonView, AITutorView,
  ExamListView, ExamView, PhilosophyAcademyView, PlacementTestView, ProfileView,
} from '@/components/student-views'
import { toast } from 'sonner'

export default function Home() {
  const { user, view, setUser, setLoading } = useAppStore()

  // Check session on mount
  useEffect(() => {
    apiFetch('/api/auth/me').then((data) => {
      if (data.user) setUser(data.user)
    }).catch(() => {})
  }, [])

  // Auto-redirect to dashboard if logged in and on home/login
  useEffect(() => {
    if (user && (view === 'login' || view === 'register')) {
      useAppStore.getState().setView('student_dashboard')
    }
  }, [user, view])

  let content: React.ReactNode = null
  switch (view) {
    case 'home':
      content = <HomePage />
      break
    case 'login':
      content = <LoginPage />
      break
    case 'register':
      content = <RegisterPage />
      break
    case 'student_dashboard':
      content = user ? <StudentDashboard /> : <LoginPage />
      break
    case 'courses':
      content = <CoursesView />
      break
    case 'lesson_view':
      content = <LessonView />
      break
    case 'ai_tutor':
      content = user ? <AITutorView /> : <LoginPage />
      break
    case 'exam_list':
      content = user ? <ExamListView /> : <LoginPage />
      break
    case 'exam_view':
      content = user ? <ExamView /> : <LoginPage />
      break
    case 'philosophy_academy':
      content = <PhilosophyAcademyView />
      break
    case 'placement_test':
      content = <PlacementTestView />
      break
    case 'profile':
      content = user ? <ProfileView /> : <LoginPage />
      break
    default:
      content = <HomePage />
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950">
      <AppHeader />
      <main className="flex-1">{content}</main>
      <AppFooter />
    </div>
  )
}
