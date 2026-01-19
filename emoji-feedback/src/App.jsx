import { useState } from 'react'
import FeedbackList from './components/FeedbackList'
import SelectedFeedbackDisplay from './components/SelectedFeedbackDisplay'
import './App.css'

function App() {
  const emojis = [
    { emoji: '😊', message: 'Happy' },
    { emoji: '😐', message: 'Neutral' },
    { emoji: '😢', message: 'Sad' },
    { emoji: '🤔', message: 'Thinking' }
  ]

  const [selectedFeedback, setSelectedFeedback] = useState(null)

  const handleSelect = (emoji) => {
    setSelectedFeedback(emoji)
  }

  return (
    <div className="app">
      <h1>How was your experience?</h1>
      <FeedbackList emojis={emojis} onSelect={handleSelect} />
      <SelectedFeedbackDisplay selected={selectedFeedback} />
    </div>
  )
}

export default App
