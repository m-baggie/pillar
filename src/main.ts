import { Renderer } from './Renderer'
import { InputHandler } from './InputHandler'
import { TypingState } from './TypingState'

const container = document.getElementById('word-display')
if (!container) {
  throw new Error('Word display container not found')
}

const renderer = new Renderer(container)
const typingState = new TypingState('cat')

renderer.renderWord(typingState.getCurrentWord())

const inputHandler = new InputHandler((key) => {
  typingState.processKey(key)
  renderer.updateLetterStates(typingState.getLetterStates())
})
