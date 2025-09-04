import React, { useState, useEffect } from 'react';
import Quiz from './components/Quiz.jsx';
import Results from './components/Results.jsx';
import './App.css';

function App() {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/quizData.json')
      .then(res => res.json())
      .then(data => {
        setQuestions(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching quiz data:", error);
        setLoading(false);
      });
  }, []);

  const handleAnswerClick = (isCorrect) => {
    if (isCorrect) {
      setScore(prevScore => prevScore + 1);
    }

    const nextQuestionIndex = currentQuestionIndex + 1;
    if (nextQuestionIndex < questions.length) {
      setCurrentQuestionIndex(nextQuestionIndex);
    } else {
      setShowResults(true);
    }
  };
  
  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResults(false);
  };
  
  return (
    <div className="app">
      <h1>React Quiz App</h1>
      {loading ? (
        <p>Loading Quiz...</p>
      ) : showResults ? (
        <Results 
          score={score} 
          totalQuestions={questions.length} 
          onRestart={handleRestartQuiz} 
        />
      ) : (
        questions.length > 0 && (
          <Quiz
            question={questions[currentQuestionIndex]}
            onAnswerClick={handleAnswerClick}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
          />
        )
      )}
    </div>
  );
}

export default App;