import { useState } from 'react'
import './App.css'

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(1)
  const [showMessage, setShowMessage] = useState(false)
  const [showNoteBox, setShowNoteBox] = useState(false)
  const [note, setNote] = useState('')
  const [noButtonPosition, setNoButtonPosition] = useState({ top: '60%', left: '30%' })
  const [yesButtonPosition, setYesButtonPosition] = useState({ top: '60%', left: '60%' })

  const handleYesClick = () => {
    if (currentQuestion === 2) {
      setShowNoteBox(true)
    }
  }

  const handleSubmitNote = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const response = await fetch(`${apiUrl}/api/message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ note }),
      });
      const data = await response.json();
      if (data.success) {
        setShowMessage(true)
      }
    } catch (error) {
      console.error('Error saving message:', error);
      setShowMessage(true)
    }
  }

  const handleNoClick = () => {
    if (currentQuestion === 1) {
      setCurrentQuestion(2)
      setNoButtonPosition({ top: '60%', left: '30%' })
      setYesButtonPosition({ top: '60%', left: '60%' })
    }
  }

  const moveButton = (isYesButton) => {
    const newTop = Math.random() * 80 + 10
    const newLeft = Math.random() * 80 + 10
    
    if (isYesButton && currentQuestion === 1) {
      setYesButtonPosition({ top: `${newTop}%`, left: `${newLeft}%` })
    } else if (!isYesButton && currentQuestion === 2) {
      setNoButtonPosition({ top: `${newTop}%`, left: `${newLeft}%` })
    }
  }

  if (showMessage) {
    return (
      <div className="message-container">
        <div className="heart-animation">💕</div>
        <h1 className="love-message">
          I am sorry and I always love you so much! 💖
        </h1>
        <p className="love-message-sub">
          You will be mine forever. I will make everything correct for a better future for us! 🌹
        </p>
        {note && (
          <div className="note-display">
            <h2 className="note-title">Her message for you:</h2>
            <p className="note-text">{note}</p>
          </div>
        )}
      </div>
    )
  }

  if (showNoteBox) {
    return (
      <div className="app-container">
        <div className="question-box note-box">
          <h1 className="question">💌 Write a note for me</h1>
          <textarea
            className="note-textarea"
            placeholder="Type your message here..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows="6"
          />
          <button 
            className="submit-button"
            onClick={handleSubmitNote}
          >
            Send 💕
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <div className="question-box">
        <h1 className="question">
          {currentQuestion === 1 
            ? '💔 Do you wanna breakup with me?' 
            : '💝 Will you be my Valentine?'}
        </h1>
        
        <div className="buttons-container">
          <button
            className="answer-button yes-button"
            style={{
              position: 'absolute',
              top: yesButtonPosition.top,
              left: yesButtonPosition.left,
              transform: 'translate(-50%, -50%)'
            }}
            onMouseDown={() => currentQuestion === 1 && moveButton(true)}
            onClick={() => currentQuestion === 1 ? moveButton(true) : handleYesClick()}
            onMouseEnter={() => currentQuestion === 1 && moveButton(true)}
            onTouchStart={() => currentQuestion === 1 && moveButton(true)}
          >
            YES
          </button>
          
          <button
            className="answer-button no-button"
            style={{
              position: 'absolute',
              top: noButtonPosition.top,
              left: noButtonPosition.left,
              transform: 'translate(-50%, -50%)'
            }}
            onMouseDown={() => currentQuestion === 2 && moveButton(false)}
            onClick={() => currentQuestion === 2 ? moveButton(false) : handleNoClick()}
            onMouseEnter={() => currentQuestion === 2 && moveButton(false)}
            onTouchStart={() => currentQuestion === 2 && moveButton(false)}
          >
            NO
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
