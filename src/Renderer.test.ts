import { describe, it, expect, beforeEach } from 'vitest'
import { Renderer } from './Renderer'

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
})
