import { CharacterState } from './TypingState'

export class Renderer {
  constructor(private container: HTMLElement) {}

  renderWord(word: string): void {
    this.container.innerHTML = ''

    for (const char of word) {
      const span = document.createElement('span')
      span.className = 'letter'
      span.textContent = char
      this.container.appendChild(span)
    }
  }

  updateLetterStates(states: CharacterState[]): void {
    const letters = this.container.querySelectorAll('.letter')

    letters.forEach((letter, index) => {
      letter.classList.remove('letter-correct', 'letter-error', 'letter-pending')

      if (states[index] === 'correct') {
        letter.classList.add('letter-correct')
      } else if (states[index] === 'incorrect') {
        letter.classList.add('letter-error')
      } else {
        letter.classList.add('letter-pending')
      }
    })
  }
}
