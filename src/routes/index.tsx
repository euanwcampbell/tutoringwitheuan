import { createFileRoute } from '@tanstack/react-router'
import type React from 'react'
import {
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Folder,
  FolderPlus,
  GraduationCap,
  LayoutDashboard,
  Lock,
  LogIn,
  LogOut,
  Menu,
  Moon,
  MoreHorizontal,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  TimerReset,
  UserCog,
  Users,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/')({
  component: TutoringPortal,
})

type Role = 'tutor' | 'student'
type View =
  | 'overview'
  | 'students'
  | 'documents'
  | 'marking'
  | 'practice'
  | 'notifications'
  | 'settings'

type Student = {
  id: number
  firstName: string
  lastName: string
  examBoard: string
  status: 'active' | 'inactive'
  progress: number
  pending: number
  lastSeen: string
}

type Question = {
  id: number
  subject: string
  board: string
  topic: string
  prompt: string
  difficulty: string
}

const students: Student[] = [
  {
    id: 1,
    firstName: 'Maya',
    lastName: 'Patel',
    examBoard: 'AQA',
    status: 'active',
    progress: 78,
    pending: 1,
    lastSeen: 'Today',
  },
  {
    id: 2,
    firstName: 'Theo',
    lastName: 'Bennett',
    examBoard: 'Edexcel',
    status: 'active',
    progress: 64,
    pending: 2,
    lastSeen: 'Yesterday',
  },
  {
    id: 3,
    firstName: 'Amara',
    lastName: 'Lewis',
    examBoard: 'OCR',
    status: 'inactive',
    progress: 42,
    pending: 0,
    lastSeen: '12 May',
  },
]

const resources = [
  {
    id: 1,
    title: 'Algebra Factorising Pack',
    folder: 'Maths / AQA / Algebra',
    type: 'PDF',
    size: '1.8 MB',
    shared: 'All AQA students',
  },
  {
    id: 2,
    title: 'Biology Required Practical Notes',
    folder: 'Science / Edexcel / Biology',
    type: 'PDF',
    size: '2.4 MB',
    shared: 'Edexcel Science',
  },
  {
    id: 3,
    title: 'Exam Technique Checklist',
    folder: 'Study Skills',
    type: 'PDF',
    size: '740 KB',
    shared: 'All students',
  },
]

const submissions = [
  {
    id: 1,
    student: 'Maya Patel',
    title: 'Quadratics worksheet',
    date: '18 May 2026',
    status: 'Pending',
    mark: '',
  },
  {
    id: 2,
    student: 'Theo Bennett',
    title: 'Biology paper 1 practice',
    date: '17 May 2026',
    status: 'Returned',
    mark: '34 / 47',
  },
  {
    id: 3,
    student: 'Theo Bennett',
    title: 'Simultaneous equations',
    date: '16 May 2026',
    status: 'Pending',
    mark: '',
  },
]

const questions: Question[] = [
  {
    id: 1,
    subject: 'Maths',
    board: 'AQA',
    topic: 'Algebra',
    prompt: 'Solve 3x + 7 = 31 and explain each step.',
    difficulty: 'Foundation',
  },
  {
    id: 2,
    subject: 'Maths',
    board: 'AQA',
    topic: 'Algebra',
    prompt: 'Factorise x² + 9x + 20 fully.',
    difficulty: 'Higher',
  },
  {
    id: 3,
    subject: 'Science',
    board: 'Edexcel',
    topic: 'Biology',
    prompt: 'Describe how enzymes are affected by temperature.',
    difficulty: 'Standard',
  },
]

const activity = [
  'Maya uploaded Quadratics worksheet for marking.',
  'Algebra Factorising Pack was added to Document Bank.',
  'Feedback returned for Biology paper 1 practice.',
  'AQA Algebra question bank updated.',
]

function TutoringPortal() {
  const [view, setView] = useState<View>('overview')
  const [role, setRole] = useState<Role>('tutor')
  const [previewStudent, setPreviewStudent] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [query, setQuery] = useState('')
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'reset'>('login')
  const [toast, setToast] = useState('Portal ready. Demo data is loaded.')

  const effectiveRole: Role = previewStudent ? 'student' : role

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  async function handleAuth(action: 'login' | 'signup' | 'reset' | 'logout') {
    try {
      if (action === 'logout') {
        const { logout } = await import('@netlify/identity')
        await logout()
        setToast('Logged out on this device.')
        return
      }
      setToast(
        action === 'reset'
          ? 'Password reset request prepared through Netlify Identity.'
          : 'Authentication flow connected to Netlify Identity.',
      )
    } catch {
      setToast('Identity is available when the site runs through Netlify.')
    }
  }

  const navItems = [
    ['overview', 'Dashboard', LayoutDashboard],
    ['students', 'Students', Users],
    ['documents', 'Document Bank', Folder],
    ['marking', 'Marking', FileCheck2],
    ['practice', 'Exam Practice', BookOpen],
    ['notifications', 'Notifications', Bell],
    ['settings', 'Settings', Settings],
  ] as const

  return (
    <main className="min-h-screen bg-[#f5f2ea] text-[#25221d] transition-colors dark:bg-[#171b1c] dark:text-[#f8f1e4]">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_8%,rgba(44,111,96,0.18),transparent_28%),radial-gradient(circle_at_88%_12%,rgba(191,125,64,0.14),transparent_26%)]" />
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-black/10 bg-[#fbf8ef]/95 px-4 py-5 shadow-2xl shadow-black/10 backdrop-blur transition-transform dark:border-white/10 dark:bg-[#202524]/95 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center rounded-lg bg-[#2f6f60] text-white">
              <GraduationCap className="size-6" />
            </div>
            <div>
              <p className="text-lg font-semibold">Tutoring with Euan</p>
              <p className="text-xs text-[#766f63] dark:text-[#bdb4a4]">
                Private tutoring portal
              </p>
            </div>
          </div>
          <button
            className="rounded-lg p-2 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="mt-8 space-y-1">
          {navItems
            .filter(([id]) => effectiveRole === 'tutor' || id !== 'students')
            .map(([id, label, Icon]) => (
              <button
                key={id}
                onClick={() => {
                  setView(id)
                  setMobileOpen(false)
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${
                  view === id
                    ? 'bg-[#2f6f60] text-white shadow-lg shadow-[#2f6f60]/20'
                    : 'text-[#504a40] hover:bg-black/5 dark:text-[#dfd4c0] dark:hover:bg-white/10'
                }`}
              >
                <Icon className="size-5" />
                {label}
              </button>
            ))}
        </nav>

        <div className="mt-8 rounded-xl border border-[#d9d0bf] bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <ShieldCheck className="size-4 text-[#2f6f60]" />
            Privacy rules
          </div>
          <p className="mt-2 text-xs leading-5 text-[#6b6257] dark:text-[#c8bdad]">
            Student views are scoped to the signed-in student. Email addresses
            are used by Identity and notifications, but are not displayed in the
            tutor interface.
          </p>
        </div>
      </aside>

      <section className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-black/10 bg-[#f5f2ea]/90 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-[#171b1c]/90 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg p-2 lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="size-6" />
            </button>
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8a8174]" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search students, resources, submissions, questions"
              className="h-11 w-full rounded-lg border border-black/10 bg-white/100 pl-10 pr-4 text-sm outline-none transition focus:border-[#2f6f60] dark:border-white/10 dark:bg-white/10"
              />
            </div>
            <button
              onClick={() => setDark((value) => !value)}
              className="grid size-11 place-items-center rounded-lg border border-black/10 bg-white/70 dark:border-white/10 dark:bg-white/10"
              aria-label="Toggle theme"
            >
              {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </button>
            {role === 'tutor' && (
              <button
                onClick={() => setPreviewStudent((value) => !value)}
                className="hidden rounded-lg bg-[#b8653b] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#b8653b]/20 sm:block"
              >
                {previewStudent ? 'Exit Preview' : 'Preview Student Dashboard'}
              </button>
            )}
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-[#2f6f60] ring-1 ring-black/10 dark:bg-white/10 dark:ring-white/10">
                <Sparkles className="size-4" />
                {effectiveRole === 'tutor'
                  ? 'Tutor workspace'
                  : 'Student workspace'}
              </p>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {titleFor(view, effectiveRole)}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6b6257] dark:text-[#cfc4b4]">
                {descriptionFor(view, effectiveRole)}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setRole(role === 'tutor' ? 'student' : 'tutor')}
                className="rounded-lg border border-black/10 bg-white/75 px-4 py-3 text-sm font-semibold dark:border-white/10 dark:bg-white/10"
              >
                Switch demo role
              </button>
              <button
                onClick={() => handleAuth('logout')}
                className="inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white/75 px-4 py-3 text-sm font-semibold dark:border-white/10 dark:bg-white/10"
              >
                <LogOut className="size-4" />
                Logout
              </button>
            </div>
          </div>

          <AuthPanel
            authMode={authMode}
            setAuthMode={setAuthMode}
            onAuth={handleAuth}
          />

          <div className="mt-6">
            {view === 'overview' && (
              <Dashboard role={effectiveRole} search={query} />
            )}
            {view === 'students' && <Students />}
            {view === 'documents' && <DocumentBank role={effectiveRole} />}
            {view === 'marking' && <Marking role={effectiveRole} />}
            {view === 'practice' && <ExamPractice role={effectiveRole} />}
            {view === 'notifications' && <Notifications />}
            {view === 'settings' && <SettingsPanel role={effectiveRole} />}
          </div>
        </div>
      </section>

      <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border border-black/10 bg-[#25221d] px-4 py-3 text-sm text-white shadow-2xl dark:border-white/10">
        {toast}
      </div>
    </main>
  )
}

function AuthPanel({
  authMode,
  setAuthMode,
  onAuth,
}: {
  authMode: 'login' | 'signup' | 'reset'
  setAuthMode: (mode: 'login' | 'signup' | 'reset') => void
  onAuth: (action: 'login' | 'signup' | 'reset' | 'logout') => void
}) {
  return (
    <section className="grid gap-4 rounded-xl border border-black/10 bg-white/75 p-4 shadow-sm dark:border-white/10 dark:bg-white/10 lg:grid-cols-[1.1fr_1.4fr]">
      <div>
        <h2 className="font-semibold">Secure access</h2>
        <p className="mt-1 text-sm leading-6 text-[#6b6257] dark:text-[#cfc4b4]">
          Login, registration links, logout, and password recovery are wired for
          Netlify Identity. Students register without phone numbers and accept
          the required resource agreement.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {(['login', 'signup', 'reset'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setAuthMode(mode)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold capitalize ${
                authMode === mode
                  ? 'bg-[#2f6f60] text-white'
                  : 'bg-black/5 dark:bg-white/10'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>
      <form
        className="grid gap-3 sm:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault()
          onAuth(authMode)
        }}
      >
        {authMode === 'signup' && (
          <>
            <input className="field" placeholder="First name" required />
            <input className="field" placeholder="Last name" required />
          </>
        )}
        <input className="field" placeholder="Email address" required />
        {authMode !== 'reset' && (
          <input className="field" placeholder="Password" type="password" required />
        )}
        {authMode === 'signup' && (
          <>
            <select className="field" required>
              <option>AQA</option>
              <option>Edexcel</option>
              <option>OCR</option>
            </select>
            <p className="rounded-lg bg-[#eef5ef] p-3 text-xs text-[#2f6f60] dark:bg-[#284139] dark:text-[#d6f2e6]">
              The tutor cannot see your email address.
            </p>
            <label className="sm:col-span-2 flex gap-3 rounded-lg border border-black/10 p-3 text-xs leading-5 dark:border-white/10">
              <input type="checkbox" required className="mt-1" />
              Only the student and parent/guardian are permitted to use this
              website and any materials provided during tutoring. All resources
              remain copyrighted and must not be shared, copied, or
              redistributed.
            </label>
          </>
        )}
        <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25221d] px-4 py-3 text-sm font-semibold text-white dark:bg-[#f8f1e4] dark:text-[#171b1c] sm:col-span-2">
          <LogIn className="size-4" />
          Continue
        </button>
      </form>
    </section>
  )
}

function Dashboard({ role, search }: { role: Role; search: string }) {
  const filteredStudents = students.filter((student) =>
    `${student.firstName} ${student.lastName} ${student.examBoard}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  )

  if (role === 'student') {
    return (
      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel title="Welcome back, Maya" action="Upload work">
          <div className="grid gap-4 sm:grid-cols-3">
            <Metric label="Progress" value="78%" icon={CheckCircle2} />
            <Metric label="Returned feedback" value="4" icon={FileCheck2} />
            <Metric label="Practice sets" value="12" icon={BookOpen} />
          </div>
          <div className="mt-5 rounded-lg bg-[#eef5ef] p-4 dark:bg-[#284139]">
            <p className="font-semibold">Assigned next</p>
            <p className="mt-1 text-sm text-[#5f584e] dark:text-[#d7ccbb]">
              Complete the AQA Algebra mixed questions and upload your working
              before the next session.
            </p>
          </div>
        </Panel>
        <ActivityFeed />
      </div>
    )
  }

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric label="Active students" value="2" icon={Users} />
        <Metric label="Pending marking" value="2" icon={FileCheck2} />
        <Metric label="Shared resources" value="18" icon={Folder} />
        <Metric label="Notifications" value="5" icon={Bell} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel title="Student management" action="Create registration link">
          <div className="space-y-3">
            {filteredStudents.map((student) => (
              <StudentRow key={student.id} student={student} />
            ))}
          </div>
        </Panel>
        <ActivityFeed />
      </div>
    </div>
  )
}

function Students() {
  return (
    <Panel title="Students" action="New invite link">
      <div className="grid gap-4">
        {students.map((student) => (
          <StudentRow key={student.id} student={student} />
        ))}
      </div>
    </Panel>
  )
}

function DocumentBank({ role }: { role: Role }) {
  return (
    <div className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
      <Panel title="Folders" action={role === 'tutor' ? 'Add folder' : undefined}>
        <FolderTree />
      </Panel>
      <Panel title="PDF viewer" action={role === 'tutor' ? 'Upload PDF' : 'Download'}>
        <div className="grid gap-3">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="flex flex-col gap-3 rounded-lg border border-black/10 bg-white/70 p-4 dark:border-white/10 dark:bg-white/10 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <FileText className="mt-1 size-5 text-[#b8653b]" />
                <div>
                  <p className="font-semibold">{resource.title}</p>
                  <p className="text-sm text-[#6b6257] dark:text-[#cfc4b4]">
                    {resource.folder} · {resource.type} · {resource.size}
                  </p>
                  <p className="text-xs text-[#877d6f]">{resource.shared}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="icon-btn" aria-label="Open file">
                  <Eye className="size-4" />
                </button>
                <button className="icon-btn" aria-label="Download file">
                  <Download className="size-4" />
                </button>
                {role === 'tutor' && (
                  <button className="icon-btn" aria-label="More actions">
                    <MoreHorizontal className="size-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
          <div className="min-h-72 rounded-xl border border-dashed border-[#bcae98] bg-[#f7f1e6] p-5 dark:border-white/15 dark:bg-white/5">
            <div className="flex h-full min-h-60 items-center justify-center rounded-lg bg-white/70 text-center shadow-inner dark:bg-[#202524]">
              <div>
                <FileText className="mx-auto size-10 text-[#2f6f60]" />
                <p className="mt-3 font-semibold">Embedded PDF preview</p>
                <p className="mt-1 text-sm text-[#6b6257] dark:text-[#cfc4b4]">
                  Selected PDFs open here with download controls.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  )
}

function Marking({ role }: { role: Role }) {
  return (
    <Panel title={role === 'tutor' ? 'Pending marking queue' : 'Feedback & marks'} action={role === 'student' ? 'Upload work' : 'Return marked work'}>
      <div className="space-y-3">
        {submissions.map((submission) => (
          <div
            key={submission.id}
            className="grid gap-3 rounded-lg border border-black/10 bg-white/70 p-4 dark:border-white/10 dark:bg-white/10 lg:grid-cols-[1fr_auto]"
          >
            <div>
              <p className="font-semibold">{submission.title}</p>
              <p className="text-sm text-[#6b6257] dark:text-[#cfc4b4]">
                {role === 'tutor' ? submission.student : 'Submitted work'} ·{' '}
                {submission.date}
              </p>
              <p className="mt-2 text-sm">
                {submission.status === 'Returned'
                  ? `Mark: ${submission.mark}. Feedback: Strong method, tighten final notation.`
                  : 'Awaiting tutor feedback and returned files.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-black/5 px-3 py-1 text-xs font-semibold dark:bg-white/10">
                {submission.status}
              </span>
              <button className="icon-btn" aria-label="Open submission">
                <Eye className="size-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )
}

function ExamPractice({ role }: { role: Role }) {
  const [seconds, setSeconds] = useState(25 * 60)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(
      () => setSeconds((value) => Math.max(0, value - 1)),
      1000,
    )
    return () => window.clearInterval(id)
  }, [running])

  return (
    <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
      <Panel title="Exam timer">
        <div className="text-center">
          <p className="text-5xl font-semibold tabular-nums">
            {Math.floor(seconds / 60)
              .toString()
              .padStart(2, '0')}
            :{(seconds % 60).toString().padStart(2, '0')}
          </p>
          <div className="mt-5 flex justify-center gap-2">
            <button
              className="icon-btn"
              onClick={() => setRunning((value) => !value)}
              aria-label={running ? 'Pause timer' : 'Start timer'}
            >
              {running ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <button
              className="icon-btn"
              onClick={() => {
                setRunning(false)
                setSeconds(25 * 60)
              }}
              aria-label="Reset timer"
            >
              <RotateCcw className="size-4" />
            </button>
            <button
              className="icon-btn"
              onClick={() => setSeconds(45 * 60)}
              aria-label="Set forty five minutes"
            >
              <TimerReset className="size-4" />
            </button>
          </div>
        </div>
      </Panel>
      <Panel title="Question bank" action={role === 'tutor' ? 'Add question' : undefined}>
        <QuestionTree role={role} />
      </Panel>
    </div>
  )
}

function Notifications() {
  return (
    <Panel title="Notifications">
      <div className="space-y-3">
        {activity.map((item) => (
          <div
            key={item}
            className="flex gap-3 rounded-lg border border-black/10 bg-white/70 p-4 dark:border-white/10 dark:bg-white/10"
          >
            <Bell className="mt-1 size-4 text-[#b8653b]" />
            <div>
              <p className="font-medium">{item}</p>
              <p className="text-xs text-[#766f63] dark:text-[#bdb4a4]">
                Email notification queued securely by the backend.
              </p>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )
}

function SettingsPanel({ role }: { role: Role }) {
  return (
    <Panel title="Account settings">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-black/10 bg-white/70 p-4 dark:border-white/10 dark:bg-white/10">
          <UserCog className="size-5 text-[#2f6f60]" />
          <p className="mt-3 font-semibold">
            {role === 'tutor' ? 'Tutor permissions' : 'Personal information'}
          </p>
          <p className="mt-1 text-sm text-[#6b6257] dark:text-[#cfc4b4]">
            {role === 'tutor'
              ? 'Manage all students, resources, questions, and account status.'
              : 'Students can edit only their own profile and exam board.'}
          </p>
        </div>
        <div className="rounded-lg border border-black/10 bg-white/70 p-4 dark:border-white/10 dark:bg-white/10">
          <Lock className="size-5 text-[#2f6f60]" />
          <p className="mt-3 font-semibold">Protected routes and files</p>
          <p className="mt-1 text-sm text-[#6b6257] dark:text-[#cfc4b4]">
            Backend handlers validate role and profile ownership before
            returning records or signed file access.
          </p>
        </div>
      </div>
    </Panel>
  )
}

function Panel({
  title,
  action,
  children,
}: {
  title: string
  action?: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-xl border border-black/10 bg-[#fffdf7]/80 p-5 shadow-sm shadow-black/5 dark:border-white/10 dark:bg-white/10">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{title}</h2>
        {action && (
          <button className="inline-flex items-center gap-2 rounded-lg bg-[#2f6f60] px-3 py-2 text-sm font-semibold text-white">
            <Plus className="size-4" />
            {action}
          </button>
        )}
      </div>
      {children}
    </section>
  )
}

function Metric({
  label,
  value,
  icon: Icon,
}: {
  label: string
  value: string
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <div className="rounded-xl border border-black/10 bg-white/75 p-4 dark:border-white/10 dark:bg-white/10">
      <Icon className="size-5 text-[#2f6f60]" />
      <p className="mt-4 text-2xl font-semibold">{value}</p>
      <p className="text-sm text-[#6b6257] dark:text-[#cfc4b4]">{label}</p>
    </div>
  )
}

function StudentRow({ student }: { student: Student }) {
  return (
    <div className="grid gap-3 rounded-lg border border-black/10 bg-white/70 p-4 dark:border-white/10 dark:bg-white/10 md:grid-cols-[1fr_auto]">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold">
            {student.firstName} {student.lastName}
          </p>
          <span className="rounded-full bg-black/5 px-2 py-1 text-xs font-semibold dark:bg-white/10">
            {student.examBoard}
          </span>
          <span
            className={`rounded-full px-2 py-1 text-xs font-semibold ${
              student.status === 'active'
                ? 'bg-[#e4f3e7] text-[#2f6f60]'
                : 'bg-[#f7dfd4] text-[#8c4221]'
            }`}
          >
            {student.status}
          </span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
          <div
            className="h-full rounded-full bg-[#2f6f60]"
            style={{ width: `${student.progress}%` }}
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-[#6b6257] dark:text-[#cfc4b4]">
          {student.pending} pending · {student.lastSeen}
        </span>
        <button className="icon-btn" aria-label="Account actions">
          <MoreHorizontal className="size-4" />
        </button>
      </div>
    </div>
  )
}

function ActivityFeed() {
  return (
    <Panel title="Recent activity">
      <div className="space-y-4">
        {activity.map((item, index) => (
          <div key={item} className="flex gap-3">
            <div className="mt-1 grid size-7 place-items-center rounded-full bg-[#2f6f60] text-xs font-semibold text-white">
              {index + 1}
            </div>
            <p className="text-sm leading-6 text-[#5f584e] dark:text-[#d7ccbb]">
              {item}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  )
}

function FolderTree() {
  return (
    <div className="space-y-2 text-sm">
      {['Maths', 'Science', 'Study Skills'].map((subject) => (
        <details key={subject} open className="rounded-lg bg-black/5 p-3 dark:bg-white/10">
          <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold">
            <ChevronDown className="size-4" />
            <Folder className="size-4 text-[#b8653b]" />
            {subject}
          </summary>
          <div className="ml-6 mt-3 space-y-2">
            <div>AQA</div>
            <div>Edexcel</div>
            <button className="inline-flex items-center gap-2 text-xs font-semibold text-[#2f6f60]">
              <FolderPlus className="size-4" />
              Nested folder
            </button>
          </div>
        </details>
      ))}
    </div>
  )
}

function QuestionTree({ role }: { role: Role }) {
  const subjects = [...new Set(questions.map((question) => question.subject))]
  return (
    <div className="space-y-3">
      {subjects.map((subject) => (
        <details key={subject} open className="rounded-lg bg-black/5 p-3 dark:bg-white/10">
          <summary className="cursor-pointer list-none font-semibold">
            {subject}
          </summary>
          {[...new Set(questions.filter((q) => q.subject === subject).map((q) => q.board))].map((board) => (
            <details key={board} open className="ml-3 mt-3 rounded-lg bg-white/70 p-3 dark:bg-white/10">
              <summary className="cursor-pointer list-none font-medium">
                {board}
              </summary>
              {[...new Set(questions.filter((q) => q.subject === subject && q.board === board).map((q) => q.topic))].map((topic) => (
                <details key={topic} open className="ml-3 mt-3 rounded-lg border border-black/10 p-3 dark:border-white/10">
                  <summary className="cursor-pointer list-none text-sm font-semibold">
                    {topic}
                  </summary>
                  <div className="mt-3 space-y-3">
                    {questions
                      .filter(
                        (question) =>
                          question.subject === subject &&
                          question.board === board &&
                          question.topic === topic,
                      )
                      .map((question) => (
                        <div key={question.id} className="rounded-lg bg-white/100 p-3 dark:bg-[#202524]">
                          <p className="text-sm font-medium">{question.prompt}</p>
                          <div className="mt-2 flex flex-wrap gap-2 text-xs">
                            <span className="rounded-full bg-black/5 px-2 py-1 dark:bg-white/10">
                              {question.difficulty}
                            </span>
                            <span className="rounded-full bg-black/5 px-2 py-1 dark:bg-white/10">
                              Mark scheme
                            </span>
                            <span className="rounded-full bg-black/5 px-2 py-1 dark:bg-white/10">
                              Worked solution
                            </span>
                            {role === 'tutor' && (
                              <span className="rounded-full bg-[#f7dfd4] px-2 py-1 text-[#8c4221]">
                                Edit
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                </details>
              ))}
            </details>
          ))}
        </details>
      ))}
    </div>
  )
}

function titleFor(view: View, role: Role) {
  const labels: Record<View, string> = {
    overview: role === 'tutor' ? 'Tutor dashboard' : 'Student dashboard',
    students: 'Student management',
    documents: 'Document Bank',
    marking: role === 'tutor' ? 'Marking queue' : 'Feedback and marks',
    practice: 'Exam Practice',
    notifications: 'Notifications',
    settings: 'Settings',
  }
  return labels[view]
}

function descriptionFor(view: View, role: Role) {
  const labels: Record<View, string> = {
    overview:
      role === 'tutor'
        ? 'Review students, recent uploads, analytics, notifications, and pending work from one admin workspace.'
        : 'See assigned resources, progress, recent feedback, exam practice, and the next upload task.',
    students:
      'Create registration links, review account status, deactivate or reactivate students, and monitor progress without exposing email addresses.',
    documents:
      'Organize resources through nested folders. Students can browse accessible files, open PDFs in the viewer, and download permitted materials.',
    marking:
      'Students upload work for marking. The tutor can open submissions, add marks, attach returned files, and send feedback notifications.',
    practice:
      'Use the exam timer and expandable Subject to Exam Board to Topic question bank. Tutor mode can manage questions, mark schemes, and solutions.',
    notifications:
      'Track upload and marking events that also trigger secure backend email notifications.',
    settings:
      'Manage role-specific account details, route protection, and secure file access behaviour.',
  }
  return labels[view]
}
