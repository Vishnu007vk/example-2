import { useNavigate } from 'react-router-dom'
import { GraduationCap, Users, Shield } from 'lucide-react'
import './HomePage.css'

function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="home-container">
      <div className="home-card">
        <div className="home-header">
          <GraduationCap className="home-icon" size={48} />
          <h1 className="home-title">College Account Office Portal</h1>
          <p className="home-subtitle">CARE College - Empowering Excellence</p>
        </div>

        <div className="login-buttons">
          <button 
            className="login-button staff-button"
            onClick={() => navigate('/staff-login')}
          >
            <Shield className="button-icon" size={24} />
            <span>Staff Login</span>
            <div className="button-shine"></div>
          </button>

          <button 
            className="login-button student-button"
            onClick={() => navigate('/student-login')}
          >
            <Users className="button-icon" size={24} />
            <span>Student Login</span>
            <div className="button-shine"></div>
          </button>
        </div>

        <div className="home-footer">
          <p>© 2025 Department of AI & Data Science</p>
        </div>
      </div>

      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
    </div>
  )
}

export default HomePage

