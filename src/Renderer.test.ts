import { describe, it, expect, beforeEach } from 'vitest'
import { Renderer } from './Renderer'
import { CharacterState } from './TypingState'

describe('Renderer', () => {
  let container: HTMLElement

  beforeEach(() => {
    container = document.createElement('div')
    document.body.appendChild(container)
  })

  it('renders a word as individual letter spans', () => {
    const renderer = new Renderer(container)
    renderer.renderWord('cat')

    const letters = container.querySelectorAll('.letter')
    expect(letters).toHaveLength(3)
    expect(letters[0].textContent).toBe('c')
    expect(letters[1].textContent).toBe('a')
    expect(letters[2].textContent).toBe('t')
  })

  it('updates letter classes based on states', () => {
    const renderer = new Renderer(container)
    renderer.renderWord('cat')
    renderer.updateLetterStates(['correct', 'pending', 'pending'])

    const letters = container.querySelectorAll('.letter')
    expect(letters[0].classList.contains('letter-correct')).toBe(true)
    expect(letters[1].classList.contains('letter-correct')).toBe(false)
  })

  it('applies error class on incorrect state', () => {
    const renderer = new Renderer(container)
    renderer.renderWord('cat')
    renderer.updateLetterStates(['incorrect', 'pending', 'pending'])

    const letters = container.querySelectorAll('.letter')
    expect(letters[0].classList.contains('letter-error')).toBe(true)
  })
})
