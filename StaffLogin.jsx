import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowLeft, Shield, Lock } from 'lucide-react'
import './StudentLogin.css'
import './StaffLogin.css'

function StaffLogin() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    username: 'admin.care',
    password: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app, this would validate credentials
    navigate('/staff-portal')
  }

  return (
    <div className="login-container staff-login-container">
      <div className="login-card staff-login-card">
        <div className="login-header">
          <Shield className="login-icon staff-icon" size={40} />
          <h1 className="login-title">Staff Login</h1>
          <p className="login-subtitle">Secure access for authorized personnel</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username / Email</label>
            <div className="input-wrapper">
              <input
                type="text"
                id="username"
                placeholder="Enter your username"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button type="submit" className="submit-button staff-submit-button">
            <span>Login</span>
            <div className="button-ripple"></div>
          </button>
        </form>

        <button className="back-button" onClick={() => navigate('/')}>
          <ArrowLeft size={18} />
          <span>Back to Home</span>
        </button>
      </div>

      <div className="login-background-shapes">
        <div className="bg-shape bg-shape-1"></div>
        <div className="bg-shape bg-shape-2"></div>
      </div>
    </div>
  )
}

export default StaffLogin
