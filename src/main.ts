import { Renderer } from './Renderer'
import { InputHandler } from './InputHandler'
import { TypingState } from './TypingState'
import { ErrorAnimator } from './ErrorAnimator'

const container = document.getElementById('word-display')
if (!container) {
  throw new Error('Word display container not found')
}

const renderer = new Renderer(container)
const typingState = new TypingState('cat')

const errorAnimator = new ErrorAnimator((position) => {
  typingState.clearError(position)
  renderer.updateLetterStates(typingState.getLetterStates())
})

renderer.renderWord(typingState.getCurrentWord())

const inputHandler = new InputHandler((key) => {
  const prevStates = typingState.getLetterStates()
  const prevPosition = typingState.getCurrentPosition()

  typingState.processKey(key)
  renderer.updateLetterStates(typingState.getLetterStates())

  const newStates = typingState.getLetterStates()
  if (newStates[prevPosition] === 'incorrect') {
    errorAnimator.triggerError(prevPosition)
  }
})
