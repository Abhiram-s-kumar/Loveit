import { useState, useEffect } from 'react'
import './App.css'

function ViewMessages() {
  const [messages, setMessages] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLatestMessage()
    // Refresh every 5 seconds
    const interval = setInterval(fetchLatestMessage, 5000)
    return () => clearInterval(interval)
  }, [])

  const fetchLatestMessage = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const response = await fetch(`${apiUrl}/api/message/latest`)
      const data = await response.json()
      if (data.success && data.message) {
        setMessages(data.message)
      }
      setLoading(false)
    } catch (error) {
      console.error('Error fetching message:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="message-container">
        <h1 className="love-message">Loading messages... 💕</h1>
      </div>
    )
  }

  return (
    <div className="message-container">
      <div className="heart-animation">💌</div>
      <h1 className="love-message">Messages from your Valentine 💖</h1>
      
      {messages ? (
        <div className="note-display">
          <h2 className="note-title">Her message:</h2>
          <p className="note-text">{messages.note}</p>
          <p className="message-time">
            Sent: {new Date(messages.createdAt).toLocaleString()}
          </p>
        </div>
      ) : (
        <p className="love-message-sub">No messages yet... 🌹</p>
      )}
    </div>
  )
}

export default ViewMessages
