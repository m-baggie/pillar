export class InputHandler {
  private handleKeyDown: (event: KeyboardEvent) => void

  constructor(private onKey: (key: string) => void) {
    this.handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.length === 1) {
        this.onKey(event.key)
      }
    }

    document.addEventListener('keydown', this.handleKeyDown)
  }

  destroy(): void {
    document.removeEventListener('keydown', this.handleKeyDown)
  }
}
