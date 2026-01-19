import FeedbackItem from './FeedbackItem'

function FeedbackList({ emojis, onSelect }) {
  return (
    <div className="feedback-list">
      {emojis.map((emoji) => (
        <FeedbackItem key={emoji.emoji} emoji={emoji} onSelect={onSelect} />
      ))}
    </div>
  )
}

export default FeedbackList
