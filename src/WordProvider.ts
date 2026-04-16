export type DifficultyLevel = 'easy' | 'medium' | 'hard'

export type WordList = string[] | Record<DifficultyLevel, string[]>

export class WordProvider {
  private availableWords: string[]
  private currentIndex: number = 0
  private wordsByDifficulty?: Record<DifficultyLevel, string[]>
  private currentDifficulty?: DifficultyLevel
  private simpleWords?: string[]

  constructor(words: WordList, difficulty?: DifficultyLevel) {
    if (Array.isArray(words)) {
      this.simpleWords = words
      this.availableWords = this.shuffleWords([...words])
    } else {
      this.wordsByDifficulty = words
      this.currentDifficulty = difficulty || 'easy'
      const wordList = this.wordsByDifficulty[this.currentDifficulty]
      this.availableWords = this.shuffleWords([...wordList])
    }
  }

  nextWord(): string {
    if (this.currentIndex >= this.availableWords.length) {
      const wordList = this.getCurrentWordList()
      this.availableWords = this.shuffleWords([...wordList])
      this.currentIndex = 0
    }

    const word = this.availableWords[this.currentIndex]
    this.currentIndex++
    return word
  }

  setDifficulty(difficulty: DifficultyLevel): void {
    if (!this.wordsByDifficulty) {
      throw new Error('Difficulty levels not configured')
    }

    this.currentDifficulty = difficulty
    const wordList = this.wordsByDifficulty[difficulty]
    this.availableWords = this.shuffleWords([...wordList])
    this.currentIndex = 0
  }

  private getCurrentWordList(): string[] {
    if (this.simpleWords) {
      return this.simpleWords
    }
    if (this.wordsByDifficulty && this.currentDifficulty) {
      return this.wordsByDifficulty[this.currentDifficulty]
    }
    throw new Error('No word list configured')
  }

  private shuffleWords(words: string[]): string[] {
    const shuffled = [...words]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }
}
