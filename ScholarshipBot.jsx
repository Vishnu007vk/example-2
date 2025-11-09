import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send, ArrowLeft, Bot, User } from 'lucide-react'
import './ScholarshipBot.css'

function ScholarshipBot() {
  const navigate = useNavigate()
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! Ask me how to fill any field in your scholarship form. 👋",
      sender: 'bot'
    }
  ])
  const [inputText, setInputText] = useState('')
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = (e) => {
    e.preventDefault()
    if (!inputText.trim()) return

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user'
    }

    setMessages([...messages, userMessage])
    setInputText('')

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: getBotResponse(inputText),
        sender: 'bot'
      }
      setMessages(prev => [...prev, botResponse])
    }, 1000)
  }

  const getBotResponse = (userInput) => {
    const input = userInput.toLowerCase()
    
    if (input.includes('name') || input.includes('personal')) {
      return "For the name field, enter your full name as it appears on your official documents. Use the format: First Name, Middle Name (if any), Last Name."
    } else if (input.includes('income') || input.includes('financial')) {
      return "For income details, provide your family's annual income. Include income from all sources. Attach supporting documents like salary slips or income certificates."
    } else if (input.includes('document') || input.includes('file')) {
      return "Required documents typically include: Income certificate, Aadhar card, Bank account details, Previous year's mark sheets, and a passport-size photograph. Make sure all documents are clear and recent."
    } else if (input.includes('apply') || input.includes('submit')) {
      return "After filling all required fields and uploading documents, review your application carefully. Click 'Submit' to finalize. You'll receive a confirmation email once submitted successfully."
    } else if (input.includes('eligibility') || input.includes('qualify')) {
      return "Eligibility criteria vary by scholarship. Generally, you need to maintain a certain percentage (often 75%+), belong to specific categories, and meet income thresholds. Check the specific scholarship guidelines for details."
    } else {
      return "I'm here to help with your scholarship form! You can ask me about specific fields like name, income details, required documents, eligibility criteria, or the application process. What would you like to know?"
    }
  }

  return (
    <div className="bot-container">
      <div className="bot-card">
        <div className="bot-header">
          <div className="header-left">
            <Bot className="bot-header-icon" size={24} />
            <h1 className="bot-title">Scholarship Assistant Bot</h1>
          </div>
          <button className="back-to-dashboard" onClick={() => navigate('/student-dashboard')}>
            <ArrowLeft size={18} />
          </button>
        </div>

        <div className="messages-container">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`message ${message.sender === 'bot' ? 'bot-message' : 'user-message'}`}
            >
              {message.sender === 'bot' && (
                <div className="bot-avatar">
                  <Bot size={20} />
                </div>
              )}
              <div className="message-bubble">
                <p>{message.text}</p>
              </div>
              {message.sender === 'user' && (
                <div className="user-avatar">
                  <User size={20} />
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSend} className="input-container">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your question..."
            className="message-input"
          />
          <button type="submit" className="send-button">
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  )
}

export default ScholarshipBot


