import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './lib/authContext'
import ProtectedRoute from './components/protectedRoute'
import Dashboard from './pages/dashboard'
import SignUp from './pages/signUp'
import LogIn from './pages/logIn'
import Counter from './practice'
import AddGoal from './pages/goals'
import AddLog from './pages/log'
import AddWeeklyReflection from './pages/weeklyReflection'
import AppLayout from './components/appLayout'
import Profile from './pages/profile'
import Progress from './pages/progress'

function App() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/progress" element={<Progress />} />
      </Route>
      <Route path="/signup" element={user ? <Navigate to="/" replace /> : <SignUp />} />
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <LogIn />} />
      <Route path="/add-log" element={<ProtectedRoute><AddLog /></ProtectedRoute>} />
      <Route path="/goal" element={<ProtectedRoute><AddGoal /></ProtectedRoute>} />
      <Route path="/weeklyreflection" element={<ProtectedRoute><AddWeeklyReflection /></ProtectedRoute>} />
      <Route path="/practice" element={<Counter />} /> {/* delete before deploying */}
      
    </Routes>
  )
}

export default App