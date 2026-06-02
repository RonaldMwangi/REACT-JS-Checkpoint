# React Bootstrap Checkpoint

This project is a simple React application created as part of a React checkpoint exercise. It demonstrates the use of React-Bootstrap components including Navbar, Cards, and layout components.

## Project Setup

### Prerequisites
- Node.js (v24.13.0 or higher)
- npm (v11.6.2 or higher)

### Installation

```bash
# Clone or navigate to the project
cd react-app

# Install dependencies
npm install
```

### Available Scripts

In the project directory, you can run:

#### `npm start`

Runs the app in the development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.
You may also see any lint errors in the console.

#### `npm run build`

Builds the app for production to the `build` folder.
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.
Your app is ready to be deployed!

#### `npm test`

Launches the test runner in the interactive watch mode.

#### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time.

## Project Structure

```
react-app/
├── node_modules/
├── public/
├── src/
│   ├── index.js          # Main entry point with Bootstrap CSS import
│   ├── App.js            # Main App component with Navbar and Cards
│   └── reportWebVitals.js
├── package.json
└── README.md
```

## Features

This application includes:

- **Navbar**: A responsive navigation bar with dark theme styling
- **Heading**: A centered page heading
- **Three Cards**: Responsive card components displayed in a row layout using React-Bootstrap's grid system

## Dependencies

- `react` - JavaScript library for building user interfaces
- `react-dom` - React package for working with the DOM
- `react-bootstrap` - Bootstrap components built with React
- `bootstrap` - CSS framework for styling

## Usage

After starting the app with `npm start`, you will see:

1. A dark-themed navigation bar at the top labeled "React Bootstrap App"
2. A centered heading "My Cards"
3. Three responsive cards displayed side-by-side on medium screens and stacked on smaller screens

Each card contains:
- A title
- Descriptive text
- A "Learn more" link

## Learn More

- [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started)
- [React documentation](https://reactjs.org/)
- [React-Bootstrap documentation](https://react-bootstrap.github.io/)