function SelectedFeedbackDisplay({ selected }) {
  if (!selected) {
    return null
  }
  return (
    <div className="selected-feedback">
      <p>Your Feedback: {selected.emoji} - "{selected.message}"</p>
    </div>
  )
}

export default SelectedFeedbackDisplay
