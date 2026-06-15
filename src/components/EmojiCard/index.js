// Write your code here.
import './index.css'

const EmojiCard = props => {
  const {item, verifyEmoji} = props
  const {emojiUrl, emojiName} = item
  const onAddEmoji = () => {
    verifyEmoji(item)
  }
  return (
    <li className="item">
      <button className="btn" type="button" onClick={onAddEmoji}>
        <img src={emojiUrl} alt={emojiName} />
      </button>
    </li>
  )
}
export default EmojiCard
