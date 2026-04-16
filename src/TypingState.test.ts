import { describe, it, expect, beforeEach } from 'vitest'
import { TypingState, CharacterState } from './TypingState'

describe('TypingState', () => {
  let state: TypingState

  beforeEach(() => {
    state = new TypingState('cat')
  })

  it('adds correct state to letter when correct key pressed', () => {
    state.processKey('c')

    const states = state.getLetterStates()
    expect(states[0]).toBe('correct')
    expect(states[1]).toBe('pending')
    expect(states[2]).toBe('pending')
  })

  it('advances to next letter after correct input', () => {
    state.processKey('c')
    expect(state.getCurrentPosition()).toBe(1)

    state.processKey('a')
    expect(state.getCurrentPosition()).toBe(2)
  })

  it('does not advance position on incorrect input', () => {
    state.processKey('x')
    expect(state.getCurrentPosition()).toBe(0)
  })

  it('marks letter as error on incorrect input', () => {
    state.processKey('x')

    const states = state.getLetterStates()
    expect(states[0]).toBe('incorrect')
  })

  it('clears error state at position', () => {
    state.processKey('x')
    expect(state.getLetterStates()[0]).toBe('incorrect')

    state.clearError(0)
    expect(state.getLetterStates()[0]).toBe('pending')
  })

  it('detects when all letters typed correctly', () => {
    expect(state.isComplete()).toBe(false)

    state.processKey('c')
    expect(state.isComplete()).toBe(false)

    state.processKey('a')
    expect(state.isComplete()).toBe(false)

    state.processKey('t')
    expect(state.isComplete()).toBe(true)
  })
})
