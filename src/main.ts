import { Renderer } from './Renderer'
import { InputHandler } from './InputHandler'
import { TypingState } from './TypingState'
import { ErrorAnimator } from './ErrorAnimator'
import { WordProvider } from './WordProvider'
import { EASY_WORDS } from './words'

const container = document.getElementById('word-display')
if (!container) {
  throw new Error('Word display container not found')
}

const renderer = new Renderer(container)
const wordProvider = new WordProvider(EASY_WORDS)
let typingState = new TypingState(wordProvider.nextWord())

const errorAnimator = new ErrorAnimator((position) => {
  typingState.clearError(position)
  renderer.updateLetterStates(typingState.getLetterStates())
})

function loadNextWord() {
  const word = wordProvider.nextWord()
  typingState = new TypingState(word)
  renderer.renderWord(word)
}

renderer.renderWord(typingState.getCurrentWord())

const inputHandler = new InputHandler((key) => {
  const prevPosition = typingState.getCurrentPosition()

  typingState.processKey(key)
  renderer.updateLetterStates(typingState.getLetterStates())

  const newStates = typingState.getLetterStates()
  if (newStates[prevPosition] === 'incorrect') {
    errorAnimator.triggerError(prevPosition)
  }

  if (typingState.isComplete()) {
    setTimeout(() => {
      loadNextWord()
    }, 500)
  }
})
