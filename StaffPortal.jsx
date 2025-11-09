import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, FileText, Send, LogOut, ArrowLeft, Bell } from 'lucide-react'
import './StaffPortal.css'

function StaffPortal() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    file: null,
    notice: '30 oct is last date for apply',
    recipients: '810723243035'
  })
  const [fileName, setFileName] = useState('')

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData({ ...formData, file })
      setFileName(file.name)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app, this would upload the file and post the notice
    alert('File uploaded and notice posted successfully!')
    setFormData({
      file: null,
      notice: '',
      recipients: ''
    })
    setFileName('')
  }

  return (
    <div className="staff-portal-container">
      <div className="staff-portal-header">
        <div className="portal-header-content">
          <Bell className="portal-icon" size={28} />
          <h1 className="portal-title">Upload File & Notice Board</h1>
        </div>
        <button className="portal-logout" onClick={() => navigate('/')}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

      <div className="portal-main">
        <div className="portal-card">
          <form onSubmit={handleSubmit} className="portal-form">
            <div className="form-section">
              <label htmlFor="file" className="section-label">
                <Upload className="label-icon" size={20} />
                Upload Excel/CSV File
              </label>
              <div className="file-input-wrapper">
                <input
                  type="file"
                  id="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileChange}
                  className="file-input"
                />
                <label htmlFor="file" className="file-input-label">
                  <FileText size={20} />
                  <span>{fileName || 'Choose File'}</span>
                </label>
                {fileName && (
                  <span className="file-name-display">{fileName}</span>
                )}
              </div>
            </div>

            <div className="form-section">
              <label htmlFor="notice" className="section-label">
                <Bell className="label-icon" size={20} />
                Write a Notice
              </label>
              <textarea
                id="notice"
                value={formData.notice}
                onChange={(e) => setFormData({ ...formData, notice: e.target.value })}
                placeholder="Enter notice content..."
                className="notice-textarea"
                rows="5"
              />
            </div>

            <div className="form-section">
              <label htmlFor="recipients" className="section-label">
                <Send className="label-icon" size={20} />
                Send To
                <span className="label-hint">(RegNo, comma-separated or leave blank for public post)</span>
              </label>
              <input
                type="text"
                id="recipients"
                value={formData.recipients}
                onChange={(e) => setFormData({ ...formData, recipients: e.target.value })}
                placeholder="Enter recipient register numbers (comma-separated) or leave blank"
                className="recipients-input"
              />
            </div>

            <button type="submit" className="submit-portal-button">
              <Upload size={20} />
              <span>Post / Upload</span>
            </button>
          </form>

          <button className="back-portal-button" onClick={() => navigate('/')}>
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default StaffPortal


