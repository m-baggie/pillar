export class CaterpillarAnimator {
  private crawlTimeout?: NodeJS.Timeout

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

  destroy(): void {
    if (this.crawlTimeout) {
      clearTimeout(this.crawlTimeout)
    }
  }
}
