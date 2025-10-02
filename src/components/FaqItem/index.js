import {Component} from 'react'
import './index.css'

class FaqItem extends Component {
  state = {isOpen: false}

  toggleAnswer = () => {
    this.setState(prevState => ({isOpen: !prevState.isOpen}))
  }

  render() {
    const {faqDetails} = this.props
    const {questionText, answerText} = faqDetails
    const {isOpen} = this.state
    const iconUrl = isOpen
      ? 'https://assets.ccbp.in/frontend/react-js/faqs-minus-icon-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/faqs-plus-icon-img.png'
    const altText = isOpen ? 'minus' : 'plus'

    return (
      <li className="faq-item">
        <div className="question-container">
          <h1 className="question-text">{questionText}</h1>
          <button
            type="button"
            className="toggle-btn"
            onClick={this.toggleAnswer}
          >
            <img src={iconUrl} alt={altText} className="toggle-icon" />
          </button>
        </div>
        {isOpen && <hr className="separator" />}
        {isOpen && <p className="answer-text">{answerText}</p>}
      </li>
    )
  }
}

export default FaqItem
