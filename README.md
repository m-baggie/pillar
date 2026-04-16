# Caterpillar - Typing Trainer

A lightweight typing trainer for kids and adults, built with TypeScript and TDD principles.

## Features

- **Simple Mechanic**: Words appear one at a time. Type them correctly to progress.
- **Visual Feedback**: Letters turn green when correct, glitch animation when wrong.
- **Caterpillar Companion**: Animated caterpillar that crawls on success and stutters on errors.
- **Difficulty Levels**: Choose from Easy, Medium, or Hard word lists.
- **No Distractions**: No scores, no timers, no noise. Just focused practice.
- **Fully Tested**: Built with Test-Driven Development (23 tests, all passing).

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Open your browser to the URL shown in the terminal (usually `http://localhost:5173`).

### Testing

Run the test suite:

```bash
npm test
```

### Building

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## How to Use

1. Open the app in your browser
2. Select a difficulty level (Easy, Medium, or Hard)
3. Start typing the displayed word
4. Letters turn **green** when correct
5. Letters **glitch** when you make a mistake
6. The caterpillar **crawls** when you complete a word
7. The caterpillar **stutters** when you make a mistake
8. A new word appears automatically after completion

## Architecture

Built using vertical slices with TDD:

- **Renderer**: Displays words as individual letter spans
- **TypingState**: Tracks typing progress and letter states
- **InputHandler**: Captures keyboard events
- **ErrorAnimator**: Manages error state timing
- **CaterpillarAnimator**: Controls caterpillar animations
- **WordProvider**: Manages word selection and difficulty levels

## Tech Stack

- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **Vitest**: Unit testing framework
- **CSS**: Custom animations and styling

## License

MIT
