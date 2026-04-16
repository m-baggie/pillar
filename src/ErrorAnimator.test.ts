import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ErrorAnimator } from './ErrorAnimator'

describe('ErrorAnimator', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('clears error state after animation duration', () => {
    const clearError = vi.fn()
    const animator = new ErrorAnimator(clearError)

    animator.triggerError(0)
    expect(clearError).not.toHaveBeenCalled()

    vi.advanceTimersByTime(150)
    expect(clearError).toHaveBeenCalledWith(0)
  })

  it('handles multiple errors at different positions', () => {
    const clearError = vi.fn()
    const animator = new ErrorAnimator(clearError)

    animator.triggerError(0)
    vi.advanceTimersByTime(50)
    animator.triggerError(1)

    vi.advanceTimersByTime(100)
    expect(clearError).toHaveBeenCalledWith(0)
    expect(clearError).not.toHaveBeenCalledWith(1)

    vi.advanceTimersByTime(50)
    expect(clearError).toHaveBeenCalledWith(1)
  })
})
