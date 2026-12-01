# Expense Tracker

A simple and intuitive expense tracking application built with React and Vite. Track your daily expenses, see running totals, and manage your spending effectively.

## Features

- ✅ Add expenses with name and amount
- 📊 Real-time total calculation
- 🗑️ Delete expenses individually
- 📱 Fully responsive design
- 🎨 Modern gradient UI
- ⚡ Fast and lightweight with Vite
- ✨ Smooth animations and transitions

## Tech Stack

- **React 19** - UI library
- **Vite 6** - Build tool and dev server
- **Vitest** - Unit testing framework
- **Testing Library** - Component testing utilities
- **CSS3** - Styling with modern features

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/code-gamerr/ReactForge-Day3.git
cd ReactForge-Day3
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm test` - Run tests once
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Run ESLint

## Running Tests

Run the test suite with:
```bash
npm test
```

For watch mode during development:
```bash
npm run test:watch
```

## Deployment

This app is deployed to GitHub Pages. The live version is available at:
**[https://code-gamerr.github.io/ReactForge-Day3/](https://code-gamerr.github.io/ReactForge-Day3/)**

### Manual Deployment

To deploy manually:
1. Build the project: `npm run build`
2. The build output will be in the `dist` folder
3. Deploy the `dist` folder to your hosting service

## Project Structure

```
ReactForge-Day3/
├── public/              # Static assets
├── src/
│   ├── App.css         # Main component styles
│   ├── App.js          # Main App component
│   ├── App.test.js     # Component tests
│   ├── index.css       # Global styles
│   ├── index.js        # App entry point
│   └── setupTests.js   # Test configuration
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
└── package.json        # Dependencies and scripts
```

## CI/CD

This project uses GitHub Actions for continuous integration and deployment:
- Automated testing on every push
- ESLint checks for code quality
- Security audits with npm audit
- Secret scanning with gitleaks
- Automated deployment to GitHub Pages

## Contributing

This is a learning project from the ReactForge series (Day 3). Feel free to fork and experiment!

## License

MIT License - feel free to use this project for learning purposes.

## Acknowledgments

Part of the ReactForge learning series by Arnav Singh (@code-gamerr)
