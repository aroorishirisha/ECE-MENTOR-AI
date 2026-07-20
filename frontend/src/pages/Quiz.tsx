import React, { useState } from 'react';

const Quiz: React.FC = () => {
  const [selectedQuiz, setSelectedQuiz] = useState<string | null>(null);
  const [score, setScore] = useState<number | null>(null);

  const quizzes = [
    { id: 'q1', title: 'Digital Electronics - Basic', questions: 10, difficulty: 'Easy' },
    { id: 'q2', title: 'Analog Circuits', questions: 15, difficulty: 'Intermediate' },
    { id: 'q3', title: 'Electromagnetics Advanced', questions: 20, difficulty: 'Hard' }
  ];

  const handleStartQuiz = (quizId: string) => {
    setSelectedQuiz(quizId);
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Quiz & Assessment</h1>
      
      {!selectedQuiz ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{quiz.title}</h3>
              <p className="text-gray-600 mb-4">{quiz.questions} Questions</p>
              <button
                onClick={() => handleStartQuiz(quiz.id)}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Start Quiz
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold mb-6">Quiz Questions</h2>
          <p className="text-gray-600 mb-6">Sample question 1: What is digital logic?</p>
          <button
            onClick={() => { setSelectedQuiz(null); setScore(85); }}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Submit Quiz
          </button>
        </div>
      )}

      {score !== null && (
        <div className="mt-8 bg-green-50 border-2 border-green-300 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-green-800 mb-2">Quiz Completed!</h3>
          <p className="text-4xl font-bold text-green-600">{score}%</p>
          <button
            onClick={() => { setScore(null); setSelectedQuiz(null); }}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Back to Quizzes
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
