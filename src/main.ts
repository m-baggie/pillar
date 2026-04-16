import { Renderer } from './Renderer'
import { InputHandler } from './InputHandler'

const container = document.getElementById('word-display')
if (!container) {
  throw new Error('Word display container not found')
}

const renderer = new Renderer(container)
renderer.renderWord('cat')

const inputHandler = new InputHandler((key) => {
  console.log('Key pressed:', key)
})
