import { Renderer } from './Renderer'
import { InputHandler } from './InputHandler'
import { TypingState } from './TypingState'
import { ErrorAnimator } from './ErrorAnimator'
import { CaterpillarAnimator } from './CaterpillarAnimator'
import { WordProvider, DifficultyLevel } from './WordProvider'
import { WORDS_BY_DIFFICULTY } from './words'

const container = document.getElementById('word-display')
if (!container) {
  throw new Error('Word display container not found')
}

const caterpillarElement = document.getElementById('caterpillar')
if (!caterpillarElement) {
  throw new Error('Caterpillar element not found')
}

const renderer = new Renderer(container)
const wordProvider = new WordProvider(WORDS_BY_DIFFICULTY, 'easy')
let typingState = new TypingState(wordProvider.nextWord())

const errorAnimator = new ErrorAnimator((position) => {
  typingState.clearError(position)
  renderer.updateLetterStates(typingState.getLetterStates())
})

const caterpillarAnimator = new CaterpillarAnimator(caterpillarElement)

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
    caterpillarAnimator.onError()
  }

  if (typingState.isComplete()) {
    caterpillarAnimator.onWordComplete()
    setTimeout(() => {
      loadNextWord()
    }, 500)
  }
})

const difficultyButtons = document.querySelectorAll('.difficulty-btn')
difficultyButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const difficulty = button.getAttribute('data-difficulty') as DifficultyLevel

    difficultyButtons.forEach((btn) => btn.classList.remove('active'))
    button.classList.add('active')

    wordProvider.setDifficulty(difficulty)
    loadNextWord()
  })
})
