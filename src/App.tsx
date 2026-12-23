import { Routes, Route } from 'react-router-dom'
import SignUp from './pages/signUp.tsx'

function App() {
  return (
    <Routes>
      <Route path="/signup" element={<SignUp />} />
    </Routes>
  )
}

export default App