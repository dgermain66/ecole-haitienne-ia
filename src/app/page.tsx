'use client'

import { useEffect } from 'react'
import { useAppStore } from '@/lib/store'
import { apiFetch, AppHeader, AppFooter, HomePage, LoginPage, RegisterPage } from '@/components/views'
import {
  StudentDashboard, CoursesView, LessonView, AITutorView,
  ExamListView, ExamView, PhilosophyAcademyView, PlacementTestView, ProfileView,
} from '@/components/student-views'
import {
  ParentDashboard, TeacherDashboard, AdminDashboard, BulletinView, InstallView,
} from '@/components/role-views'
import {
  RagAdminView, PricingView, VoiceDemoView,
} from '@/components/advanced-views'
import {
  PushSettingsView, ProctoredExamView, RagPdfUploadTab,
} from '@/components/phase4-views'
import {
  AnnouncementsView, HomeworkView, ScheduleView, CalendarView,
  LibraryView, DisciplineView, NotificationsCenterView, HelpView,
  SearchView, ClassesView, GradesView, AttendanceView,
} from '@/components/school-views'
import {
  DemoAccessView, DemoAdminView,
} from '@/components/demo-views'

export default function Home() {
  const { user, view, setUser } = useAppStore()

  useEffect(() => {
    apiFetch('/api/auth/me').then((data) => {
      if (data.user) setUser(data.user)
    }).catch(() => {})
  }, [])

  useEffect(() => {
    if (user && (view === 'login' || view === 'register')) {
      const role = user.role
      const targetView = role === 'PARENT' ? 'parent_dashboard' :
                         role === 'TEACHER' ? 'teacher_dashboard' :
                         role === 'ADMIN' || role === 'SUPER_ADMIN' ? 'admin_dashboard' :
                         'student_dashboard'
      useAppStore.getState().setView(targetView)
    }
  }, [user, view])

  // Public views (no auth needed)
  if (view === 'home') return <Shell><HomePage /></Shell>
  if (view === 'login') return <Shell><LoginPage /></Shell>
  if (view === 'register') return <Shell><RegisterPage /></Shell>
  if (view === 'philosophy_academy') return <Shell><PhilosophyAcademyView /></Shell>
  if (view === 'courses') return <Shell><CoursesView /></Shell>
  if (view === 'placement_test') return <Shell><PlacementTestView /></Shell>
  if (view === 'install') return <Shell><InstallView /></Shell>
  if (view === 'pricing') return <Shell><PricingView /></Shell>
  if (view === 'voice_demo') return <Shell><VoiceDemoView /></Shell>
  if (view === 'library') return <Shell><LibraryView /></Shell>
  if (view === 'help') return <Shell><HelpView /></Shell>
  if (view === 'search') return <Shell><SearchView /></Shell>
  if (view === 'demo_access') return <Shell><DemoAccessView /></Shell>
  if (view === 'demo_admin') return <Shell><DemoAdminView /></Shell>

  // Authenticated views
  if (!user) return <Shell><LoginPage /></Shell>

  let content: React.ReactNode = null
  switch (view) {
    case 'student_dashboard': content = <StudentDashboard />; break
    case 'parent_dashboard': content = <ParentDashboard />; break
    case 'teacher_dashboard': content = <TeacherDashboard />; break
    case 'admin_dashboard': content = <AdminDashboard />; break
    case 'rag_admin': content = <RagAdminView />; break
    case 'lesson_view': content = <LessonView />; break
    case 'ai_tutor': content = <AITutorView />; break
    case 'exam_list': content = <ExamListView />; break
    case 'exam_view': content = <ExamView />; break
    case 'proctored_exam': content = <ProctoredExamView />; break
    case 'bulletin': content = <BulletinView />; break
    case 'profile': content = <ProfileView />; break
    case 'push_settings': content = <PushSettingsView />; break
    case 'announcements': content = <AnnouncementsView />; break
    case 'homework': content = <HomeworkView />; break
    case 'schedule': content = <ScheduleView />; break
    case 'calendar': content = <CalendarView />; break
    case 'discipline': content = <DisciplineView />; break
    case 'notifications_center': content = <NotificationsCenterView />; break
    case 'classes': content = <ClassesView />; break
    case 'grades': content = <GradesView />; break
    case 'attendance': content = <AttendanceView />; break
    default: content = <StudentDashboard />
  }

  return <Shell>{content}</Shell>
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950">
      <AppHeader />
      <main className="flex-1">{children}</main>
      <AppFooter />
    </div>
  )
}
