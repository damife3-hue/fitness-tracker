import { Routes, Route, Navigate } from 'react-router-dom'
import SignUp from './pages/signUp.tsx'
import LogIn from './pages/login.tsx'
import { useAuth } from './lib/authContext.tsx'
import { supabase } from './lib/supabase'

function App() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route
        path="/"
        element={
          user ? (
            <main>
              <p>Welcome, {user.user_metadata.name ?? user.email}</p>
              <button onClick={() => supabase.auth.signOut()}>Log out</button>
            </main>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route path="/signup" element={user ? <Navigate to="/" replace /> : <SignUp />} />
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <LogIn />} />
    </Routes>
  )
}

export default App