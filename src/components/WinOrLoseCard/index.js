// Write your code here.
import './index.css'

const WinOrLossCard = props => {
  const {isLoss, score, emojisList, playAgain} = props
  let status = 'You Won'
  let scoreTitle = 'Best Score'
  let imgUrl = 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'

  if (isLoss) {
    status = 'You Lose'
    scoreTitle = 'Score'
    imgUrl = 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
  }

  return (
    <div className="container-card">
      <div className="description-card">
        <h1 className="result-heading">{status}</h1>
        <p className="scoreTitle">{scoreTitle}</p>
        <p className="result-score">
          {score}/{emojisList.length}
        </p>
        <button type="button" className="play-btn" onClick={playAgain}>
          Play Again
        </button>
      </div>
      <img src={imgUrl} alt="win or lose" className="img" />
    </div>
  )
}
export default WinOrLossCard
