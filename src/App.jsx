import { useState } from 'react'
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

function App() {

  // Main Tasks State
  const [tasks, setTasks] = useState([])

  // Categories State
  const [categories, setCategories] = useState([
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
  ])

  return (
    <BrowserRouter>

      <div className="app-layout">

        <Sidebar />

        <main className="main-content">

          <Routes>

            {/* Dashboard */}

            <Route
              path="/"
              element={
                <Dashboard tasks={tasks} />
              }
            />

            {/* My Tasks */}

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

            {/* Categories */}

            <Route
              path="/categories"
              element={
                <Categories
                  categories={categories}
                  setCategories={setCategories}
                />
              }
            />

            {/* Profile */}

            <Route
              path="/profile"
              element={<Profile />}
            />

            {/* Calendar */}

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

            {/* Settings */}

            <Route
              path="/settings"
              element={<Settings />}
            />

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  )
}

export default App