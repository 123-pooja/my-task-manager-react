import { useState, useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Sidebar from './components/Sidebar'

import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import Profile from './pages/Profile'
import Categories from './pages/Categories'
import Calendar from './pages/Calendar'
import Settings from './pages/Settings'

import './App.css'

const DEFAULT_CATEGORIES = [
  {
    id: 1,
    name: 'Study',
    description: 'Learning and practice',
    icon: '📚',
    color: '#EDE9FE'
  },
  {
    id: 2,
    name: 'Work',
    description: 'Office activities',
    icon: '💼',
    color: '#DCFCE7'
  },
  {
    id: 3,
    name: 'Personal',
    description: 'Personal activities',
    icon: '🏠',
    color: '#FCE7F3'
  },
  {
    id: 4,
    name: 'Health',
    description: 'Fitness and wellness',
    icon: '❤️',
    color: '#FEF3C7'
  },
  {
    id: 5,
    name: 'Games',
    description: 'Gaming and entertainment',
    icon: '🎮',
    color: '#DBEAFE'
  }
]

const DEFAULT_SETTINGS = {
  theme: 'light',
  fontSize: 'medium',
  fontStyle: 'default',
  taskReminders: true,
  dueDateNotifications: true
}

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch (error) {
    console.error(`Could not load ${key}:`, error)
    return fallback
  }
}

function App() {

  // Tasks
  const [tasks, setTasks] = useState(() =>
    loadFromStorage('taskManagerTasks', [])
  )

  // Categories
  const [categories, setCategories] = useState(() =>
    loadFromStorage('taskManagerCategories', DEFAULT_CATEGORIES)
  )

  // Application settings
  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...loadFromStorage('taskManagerSettings', {})
  }))

  // Save tasks
  useEffect(() => {
    localStorage.setItem('taskManagerTasks', JSON.stringify(tasks))
  }, [tasks])

  // Save categories
  useEffect(() => {
    localStorage.setItem(
      'taskManagerCategories',
      JSON.stringify(categories)
    )
  }, [categories])

  // Save settings
  useEffect(() => {
    localStorage.setItem(
      'taskManagerSettings',
      JSON.stringify(settings)
    )
  }, [settings])

  const appClasses = [
    'app-layout',
    `theme-${settings.theme}`,
    `font-${settings.fontSize}`,
    `style-${settings.fontStyle}`
  ].join(' ')

  return (
    <BrowserRouter>
      <div className={appClasses}>

        <Sidebar />

        <main className="main-content">
          <Routes>

            <Route
              path="/"
              element={<Dashboard tasks={tasks} />}
            />

            <Route
              path="/tasks"
              element={
                <Tasks
                  tasks={tasks}
                  setTasks={setTasks}
                  categories={categories}
                />
              }
            />

            <Route
              path="/categories"
              element={
                <Categories
                  categories={categories}
                  setCategories={setCategories}
                />
              }
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

            <Route
              path="/calendar"
              element={
                <Calendar
                  tasks={tasks}
                  setTasks={setTasks}
                  categories={categories}
                />
              }
            />

            <Route
              path="/settings"
              element={
                <Settings
                  settings={settings}
                  setSettings={setSettings}
                  defaultSettings={DEFAULT_SETTINGS}
                />
              }
            />

          </Routes>
        </main>

      </div>
    </BrowserRouter>
  )
}

export default App