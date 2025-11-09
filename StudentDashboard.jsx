import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MessageCircle, Bell, GraduationCap, DollarSign, Award, TrendingUp, LogOut } from 'lucide-react'
import './StudentDashboard.css'

function StudentDashboard() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(true)
  const [studentData, setStudentData] = useState({
    registerNumber: '810723243035',
    name: 'Harish J',
    feeStatus: 'Paid',
    scholarship: 'Yes',
    attendance: '85%'
  })
  const [notice, setNotice] = useState('30 oct is last date for apply')

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      setIsLoading(false)
    }, 1500)
  }, [])

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-content">
          <GraduationCap className="college-icon" size={32} />
          <h1 className="college-name">CARE College</h1>
        </div>
        <button className="logout-button" onClick={() => navigate('/')}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-card">
          <div className="welcome-section">
            <h2 className="welcome-title">Welcome to your Student Dashboard!</h2>
            {isLoading ? (
              <p className="loading-text">Fetching your details...</p>
            ) : (
              <div className="student-info">
                <div className="info-item">
                  <span className="info-label">Register Number:</span>
                  <span className="info-value register-number">{studentData.registerNumber}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Name:</span>
                  <span className="info-value">{studentData.name}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Fee Status:</span>
                  <span className={`info-value status-badge ${studentData.feeStatus.toLowerCase()}`}>
                    {studentData.feeStatus}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Scholarship:</span>
                  <span className={`info-value status-badge ${studentData.scholarship.toLowerCase()}`}>
                    {studentData.scholarship}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Attendance:</span>
                  <span className="info-value attendance-value">{studentData.attendance}</span>
                </div>
              </div>
            )}
          </div>

          <div className="notice-board">
            <div className="notice-header">
              <Bell className="notice-icon" size={24} />
              <h3 className="notice-title">Notice Board</h3>
            </div>
            <div className="notice-content">
              <p>{notice}</p>
            </div>
          </div>

          <div className="quick-stats">
            <div className="stat-card">
              <DollarSign className="stat-icon" size={24} />
              <div className="stat-info">
                <span className="stat-label">Fee Status</span>
                <span className="stat-value paid">Paid</span>
              </div>
            </div>
            <div className="stat-card">
              <Award className="stat-icon" size={24} />
              <div className="stat-info">
                <span className="stat-label">Scholarship</span>
                <span className="stat-value yes">Active</span>
              </div>
            </div>
            <div className="stat-card">
              <TrendingUp className="stat-icon" size={24} />
              <div className="stat-info">
                <span className="stat-label">Attendance</span>
                <span className="stat-value">85%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button 
        className="fab-button"
        onClick={() => navigate('/scholarship-bot')}
        title="Ask Scholarship Assistant"
      >
        <MessageCircle size={24} />
        <span>Ask</span>
      </button>
    </div>
  )
}

export default StudentDashboard

