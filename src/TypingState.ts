export type CharacterState = 'pending' | 'correct' | 'incorrect'

export class TypingState {
  private position: number = 0
  private letterStates: CharacterState[]

  constructor(private word: string) {
    this.letterStates = new Array(word.length).fill('pending')
  }

  processKey(key: string): void {
    if (this.position >= this.word.length) {
      return
    }

    const expectedChar = this.word[this.position]
    if (key === expectedChar) {
      this.letterStates[this.position] = 'correct'
      this.position++
    } else {
      this.letterStates[this.position] = 'incorrect'
    }
  }

  getLetterStates(): CharacterState[] {
    return [...this.letterStates]
  }

  getCurrentPosition(): number {
    return this.position
  }

  getCurrentWord(): string {
    return this.word
  }

  clearError(position: number): void {
    if (this.letterStates[position] === 'incorrect') {
      this.letterStates[position] = 'pending'
    }
  }

  isComplete(): boolean {
    return this.position === this.word.length
  }
}
