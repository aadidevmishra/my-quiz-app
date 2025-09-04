# React Quiz App

A simple quiz application built with React and Vite. Users can answer multiple-choice questions and view their final score at the end.

## Features

- Multiple-choice quiz with 5 questions
- Score tracking
- Results summary with option to restart the quiz
- Responsive and modern UI

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/your-username/my-quiz-app.git
   cd my-quiz-app
   ```

2. Install dependencies:
   ```sh
   npm install
   ```

### Running the App

Start the development server:
```sh
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the app.

### Building for Production

To build the app for production:
```sh
npm run build
```

To preview the production build:
```sh
npm run preview
```

## Project Structure

```
my-quiz-app/
├── public/
│   └── quizData.json      # Quiz questions data
├── src/
│   ├── App.jsx            # Main app component
│   ├── components/
│   │   ├── Quiz.jsx       # Quiz UI component
│   │   └── Results.jsx    # Results UI component
│   ├── App.css            # App styles
│   └── main.jsx           # Entry point
├── index.html
├── package.json
└── README.md
```

## Customization

- To add or edit quiz questions, modify [`public/quizData.json`](public/quizData.json).

## License

This project is open source and available under