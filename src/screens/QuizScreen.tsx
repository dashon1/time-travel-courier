import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import './QuizScreen.css';

export default function QuizScreen() {
  const navigate = useNavigate();
  const { missionId } = useParams<{ missionId: string }>();
  const { getMissionById, getQuizzesByMission } = useGame();

  const mission = getMissionById(missionId || '');
  const quizzes = getQuizzesByMission(missionId || '');

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const civColor = mission?.civilization_id === 'egypt' ? '#D4A574' :
                  mission?.civilization_id === 'rome' ? '#8B4513' : '#228B22';

  if (!mission || quizzes.length === 0) {
    return (
      <div className="quiz-screen">
        <div className="error-message">
          <h2>Quiz Not Available</h2>
          <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
      </div>
    );
  }

  const quiz = quizzes[currentQuestion];

  const handleSelectAnswer = (answer: string) => {
    if (showFeedback) return;
    setSelectedAnswer(answer);
    setShowFeedback(true);

    if (answer === quiz.correct_answer) {
      setCorrectCount(c => c + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizzes.length - 1) {
      setCurrentQuestion(q => q + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setQuizComplete(true);
    }
  };

  const handleFinish = () => {
    navigate(`/mission/${missionId}/reward`);
  };

  return (
    <div className="quiz-screen">
      <header className="quiz-header" style={{ '--civ-color': civColor } as React.CSSProperties}>
        <button className="btn-back" onClick={() => navigate(-1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h2>Quick Quiz!</h2>
        <div className="quiz-progress">
          <span>{currentQuestion + 1}/{quizzes.length}</span>
        </div>
      </header>

      <main className="quiz-content">
        {!quizComplete ? (
          <div className="quiz-card">
            <div className="question-header">
              <span className="question-number">Question {currentQuestion + 1}</span>
              <div className="score-badge">
                <span>Correct: {correctCount}</span>
              </div>
            </div>

            <h3 className="question-text">{quiz.question_text}</h3>

            <div className="answers-grid">
              {quiz.answer_choices.map((answer, index) => {
                let className = 'answer-btn';
                if (selectedAnswer === answer) {
                  className += answer === quiz.correct_answer ? ' correct' : ' incorrect';
                } else if (showFeedback && answer === quiz.correct_answer) {
                  className += ' correct';
                }

                return (
                  <button
                    key={index}
                    className={className}
                    onClick={() => handleSelectAnswer(answer)}
                    disabled={showFeedback}
                  >
                    {answer}
                  </button>
                );
              })}
            </div>

            {showFeedback && (
              <div className={`feedback ${selectedAnswer === quiz.correct_answer ? 'correct' : 'incorrect'}`}>
                <div className="feedback-icon">
                  {selectedAnswer === quiz.correct_answer ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  )}
                </div>
                <p>{quiz.feedback_text}</p>
              </div>
            )}

            {showFeedback && (
              <button className="btn-next" onClick={handleNext}>
                {currentQuestion < quizzes.length - 1 ? 'Next Question' : 'See Results'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        ) : (
          <div className="quiz-results">
            <div className="results-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="7" />
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
              </svg>
            </div>

            <h2>Quiz Complete!</h2>

            <div className="results-score">
              <span className="score-number">{correctCount}</span>
              <span className="score-divider">/</span>
              <span className="score-total">{quizzes.length}</span>
            </div>

            <p className="results-message">
              {correctCount === quizzes.length
                ? 'Perfect! You\'re a history superstar!'
                : correctCount >= quizzes.length / 2
                  ? 'Great job! You learned a lot!'
                  : 'Keep exploring to learn more!'}
            </p>

            <div className="results-breakdown">
              {quizzes.map((q, i) => (
                <div key={i} className="breakdown-item">
                  <span>Q{i + 1}: {q.question_text.substring(0, 30)}...</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              ))}
            </div>

            <button className="btn-finish" onClick={handleFinish}>
              Continue to Rewards
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </button>
          </div>
        )}
      </main>
    </div>
  );
}