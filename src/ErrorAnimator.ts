export class ErrorAnimator {
  private timeouts: Map<number, NodeJS.Timeout> = new Map()

  constructor(private onClearError: (position: number) => void) {}

  triggerError(position: number): void {
    if (this.timeouts.has(position)) {
      clearTimeout(this.timeouts.get(position))
    }

    const timeout = setTimeout(() => {
      this.onClearError(position)
      this.timeouts.delete(position)
    }, 150)

    this.timeouts.set(position, timeout)
  }

  destroy(): void {
    this.timeouts.forEach((timeout) => clearTimeout(timeout))
    this.timeouts.clear()
  }
}
