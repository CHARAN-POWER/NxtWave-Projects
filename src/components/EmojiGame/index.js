/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {prevEmojiList: [], score: 0, topScore: 0, isLoss: false}

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  verifyEmoji = item => {
    const {prevEmojiList} = this.state
    if (prevEmojiList.includes(item)) {
      this.setState({prevEmojiList: [], isLoss: true})
    } else {
      this.setState(prev => ({
        prevEmojiList: [...prev.prevEmojiList, item],
        score: prev.score + 1,
        topScore:
          prev.score + 1 > prev.topScore ? prev.score + 1 : prev.topScore,
      }))
    }
  }

  playAgain = () => {
    this.setState({score: 0, isLoss: false})
  }

  render() {
    const {score, topScore, isLoss} = this.state
    const emojisList = this.shuffledEmojisList()
    if (isLoss || score === emojisList.length) {
      return (
        <div className="container">
          <WinOrLoseCard
            isLoss={isLoss}
            score={score}
            emojisList={emojisList}
            playAgain={this.playAgain}
          />
        </div>
      )
    }
    return (
      <div className="App-container">
        <div className="nav">
          <NavBar score={score} topScore={topScore} />
        </div>
        <div className="game-container">
          <ul className="emoji-list">
            {emojisList.map(item => (
              <EmojiCard
                item={item}
                key={item.id}
                verifyEmoji={this.verifyEmoji}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default EmojiGame
