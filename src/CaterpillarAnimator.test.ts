import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { CaterpillarAnimator } from './CaterpillarAnimator'

describe('CaterpillarAnimator', () => {
  let element: HTMLElement

  beforeEach(() => {
    vi.useFakeTimers()
    element = document.createElement('div')
    element.className = 'caterpillar'
    document.body.appendChild(element)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('applies crawl animation class on word complete', () => {
    const animator = new CaterpillarAnimator(element)
    animator.onWordComplete()

    expect(element.classList.contains('caterpillar-crawl')).toBe(true)
  })

  it('removes crawl animation class after duration', () => {
    const animator = new CaterpillarAnimator(element)
    animator.onWordComplete()

    expect(element.classList.contains('caterpillar-crawl')).toBe(true)

    vi.advanceTimersByTime(500)

    expect(element.classList.contains('caterpillar-crawl')).toBe(false)
  })

  it('applies stutter animation class on error', () => {
    const animator = new CaterpillarAnimator(element)
    animator.onError()

    expect(element.classList.contains('caterpillar-stutter')).toBe(true)
  })

  it('removes stutter animation class after duration', () => {
    const animator = new CaterpillarAnimator(element)
    animator.onError()

    expect(element.classList.contains('caterpillar-stutter')).toBe(true)

    vi.advanceTimersByTime(300)

    expect(element.classList.contains('caterpillar-stutter')).toBe(false)
  })
})
