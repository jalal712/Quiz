import React from 'react';
import { useState } from 'react';

function Quiz() {
  const ListOfQuestion = [
    {
      question: "What is the capital of France?",
      option: ["Paris", "London", "Berlin", "Madrid"],
      answer: "Paris",
    },
    {
      question: "What is 2 + 2?",
      option: ["3", "4", "5", "6"],
      answer: "4",
    },
    {
      question: "What is the largest planet in our solar system?",
      option: ["Earth", "Mars", "Jupiter", "Saturn"],
      answer: "Jupiter",
    },
    {
      question: "Who wrote 'To Kill a Mockingbird'?",
      option: ["Harper Lee", "Mark Twain", "Ernest Hemingway", "F. Scott Fitzgerald"],
      answer: "Harper Lee",
    },
    {
      question: "What is the boiling point of water?",
      option: ["100°C", "90°C", "80°C", "110°C"],
      answer: "100°C",
    },
    {
      question: "What is the chemical symbol for gold?",
      option: ["Au", "Ag", "Pb", "Fe"],
      answer: "Au",
    },
    {
      question: "Who painted the Mona Lisa?",
      option: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
      answer: "Leonardo da Vinci",
    },
    {
      question: "What is the capital of Japan?",
      option: ["Tokyo", "Seoul", "Beijing", "Bangkok"],
      answer: "Tokyo",
    },
  ];

  const [indexQuestion, setIndexQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswer = (selectedOption) => {
    const isCorrect = selectedOption === ListOfQuestion[indexQuestion].answer;
    if (isCorrect) {
      setScore(score + 1);
      alert("Correct!");
    } else {
      alert(`Incorrect! The correct answer is ${ListOfQuestion[indexQuestion].answer}`);
    }

    if (indexQuestion < ListOfQuestion.length - 1) {
      setIndexQuestion(indexQuestion + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setIndexQuestion(0);
    setScore(0);
    setQuizCompleted(false);
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="bg-blue-300 text-3xl text-center p-4 rounded-md">Quiz</h1>

      {quizCompleted ? (
        <div className="text-center">
          <h2 className="text-2xl mb-4">Quiz Completed!</h2>
          <p className="text-lg">Your score: {score} out of {ListOfQuestion.length}</p>
          <button
            className="bg-blue-500 text-white p-2 rounded-md mt-4"
            onClick={resetQuiz}
          >
            Restart Quiz
          </button>
        </div>
      ) : (
        <>
          <h2 className="bg-red-500 text-white p-2 rounded-md my-4">
            {ListOfQuestion[indexQuestion].question}
          </h2>
          <div className="flex flex-col">
            {ListOfQuestion[indexQuestion].option.map((opt, index) => (
              <button
                key={index}
                className="bg-green-300 m-2 p-2 rounded-md hover:bg-green-400"
                onClick={() => handleAnswer(opt)}
                aria-label={`Option ${opt}`}
              >
                {opt}
              </button>
            ))}
          </div>
          <h3 className="text-center mt-4">
            Question {indexQuestion + 1} of {ListOfQuestion.length}
          </h3>
        </>
      )}
    </div>
  );
}

export default Quiz;