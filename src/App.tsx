import { Routes, Route } from 'react-router-dom'
import SignUp from './pages/signUp.tsx'
import LogIn from './pages/login.tsx'

function App() {
  return (
    <Routes>
      <Route path="/signup" element={<SignUp />} />
      <Route path="/login" element={<LogIn />} />
    </Routes>
  )
}

export default App