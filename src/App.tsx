import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './lib/authContext'
import ProtectedRoute from './components/protectedRoute'
import Dashboard from './pages/dashboard'
import SignUp from './pages/signUp'
import LogIn from './pages/logIn'
import Counter from './practice'

function App() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/signup" element={user ? <Navigate to="/" replace /> : <SignUp />} />
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <LogIn />} />
      <Route path="/practice" element={<Counter />} /> {/* delete before deploying */}
    </Routes>
  )
}

export default App