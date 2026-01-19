function FeedbackItem({ emoji, onSelect }) {
  return (
    <button className="feedback-item" onClick={() => onSelect(emoji)}>
      {emoji.emoji}
    </button>
  )
}

export default FeedbackItem
