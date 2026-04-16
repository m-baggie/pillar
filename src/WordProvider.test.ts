import { describe, it, expect } from 'vitest'
import { WordProvider } from './WordProvider'

describe('WordProvider', () => {
  it('provides a word from the word list', () => {
    const words = ['cat', 'dog', 'fish']
    const provider = new WordProvider(words)

    const word = provider.nextWord()
    expect(words).toContain(word)
  })

  it('provides different words on subsequent calls', () => {
    const words = ['cat', 'dog', 'fish', 'bird', 'frog']
    const provider = new WordProvider(words)

    const word1 = provider.nextWord()
    const word2 = provider.nextWord()
    const word3 = provider.nextWord()

    expect(word1).not.toBe(word2)
    expect(word2).not.toBe(word3)
  })

  it('cycles through all words before repeating', () => {
    const words = ['cat', 'dog']
    const provider = new WordProvider(words)

    const seenWords = new Set<string>()
    seenWords.add(provider.nextWord())
    seenWords.add(provider.nextWord())

    expect(seenWords.size).toBe(2)
    expect(seenWords.has('cat')).toBe(true)
    expect(seenWords.has('dog')).toBe(true)
  })
})

describe('WordProvider with difficulty', () => {
  const wordsByDifficulty = {
    easy: ['cat', 'dog', 'run'],
    medium: ['garden', 'window', 'castle'],
    hard: ['adventure', 'challenge', 'elaborate'],
  }

  it('provides words from correct difficulty level', () => {
    const provider = new WordProvider(wordsByDifficulty, 'medium')

    const word = provider.nextWord()
    expect(wordsByDifficulty.medium).toContain(word)
  })

  it('switches difficulty levels', () => {
    const provider = new WordProvider(wordsByDifficulty, 'easy')

    provider.setDifficulty('hard')
    const word = provider.nextWord()
    expect(wordsByDifficulty.hard).toContain(word)
  })

  it('defaults to easy difficulty', () => {
    const provider = new WordProvider(wordsByDifficulty)

    const word = provider.nextWord()
    expect(wordsByDifficulty.easy).toContain(word)
  })
})
