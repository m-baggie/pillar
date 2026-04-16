export class WordProvider {
  private availableWords: string[]
  private currentIndex: number = 0

  constructor(private words: string[]) {
    this.availableWords = this.shuffleWords([...words])
  }

  nextWord(): string {
    if (this.currentIndex >= this.availableWords.length) {
      this.availableWords = this.shuffleWords([...this.words])
      this.currentIndex = 0
    }

    const word = this.availableWords[this.currentIndex]
    this.currentIndex++
    return word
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
