import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import StudentLogin from './pages/StudentLogin'
import StaffLogin from './pages/StaffLogin'
import StudentDashboard from './pages/StudentDashboard'
import ScholarshipBot from './pages/ScholarshipBot'
import StaffPortal from './pages/StaffPortal'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/student-login" element={<StudentLogin />} />
      <Route path="/staff-login" element={<StaffLogin />} />
      <Route path="/student-dashboard" element={<StudentDashboard />} />
      <Route path="/scholarship-bot" element={<ScholarshipBot />} />
      <Route path="/staff-portal" element={<StaffPortal />} />
    </Routes>
  )
}

export default App

