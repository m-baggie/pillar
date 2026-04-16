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
}
