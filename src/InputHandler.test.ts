import { describe, it, expect, vi } from 'vitest'
import { InputHandler } from './InputHandler'

describe('InputHandler', () => {
  it('captures keyboard input and emits key events', () => {
    const callback = vi.fn()
    const handler = new InputHandler(callback)

    const event = new KeyboardEvent('keydown', { key: 'c' })
    document.dispatchEvent(event)

    expect(callback).toHaveBeenCalledWith('c')

    handler.destroy()
  })

  it('ignores special keys', () => {
    const callback = vi.fn()
    const handler = new InputHandler(callback)

    const event = new KeyboardEvent('keydown', { key: 'Shift' })
    document.dispatchEvent(event)

    expect(callback).not.toHaveBeenCalled()

    handler.destroy()
  })
})
