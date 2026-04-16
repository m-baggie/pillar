export class CaterpillarAnimator {
  private crawlTimeout?: NodeJS.Timeout
  private stutterTimeout?: NodeJS.Timeout

  constructor(private element: HTMLElement) {}

  onWordComplete(): void {
    this.element.classList.add('caterpillar-crawl')

    if (this.crawlTimeout) {
      clearTimeout(this.crawlTimeout)
    }

    this.crawlTimeout = setTimeout(() => {
      this.element.classList.remove('caterpillar-crawl')
    }, 500)
  }

  onError(): void {
    this.element.classList.add('caterpillar-stutter')

    if (this.stutterTimeout) {
      clearTimeout(this.stutterTimeout)
    }

    this.stutterTimeout = setTimeout(() => {
      this.element.classList.remove('caterpillar-stutter')
    }, 300)
  }

  destroy(): void {
    if (this.crawlTimeout) {
      clearTimeout(this.crawlTimeout)
    }
    if (this.stutterTimeout) {
      clearTimeout(this.stutterTimeout)
    }
  }
}
