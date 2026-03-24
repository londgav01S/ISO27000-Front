import React, { useState, useEffect } from 'react';
import './SimpleCaptcha.css';

const SimpleCaptcha = ({ onVerify }) => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState('');

  // Generar una pregunta matemática simple
  useEffect(() => {
    generateQuestion();
  }, []);

  const generateQuestion = () => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const correctAnswer = num1 + num2;
    
    setQuestion(`${num1} + ${num2} = ?`);
    setAnswer(correctAnswer);
    setUserAnswer('');
    setError('');
    setIsVerified(false);
  };

  const handleVerify = () => {
    if (parseInt(userAnswer) === answer) {
      setIsVerified(true);
      setError('');
      onVerify(true);
    } else {
      setError('Respuesta incorrecta. Intenta de nuevo.');
      setIsVerified(false);
      generateQuestion();
      onVerify(false);
    }
  };

  const handleRefresh = () => {
    generateQuestion();
  };

  return (
    <div className="captcha-container">
      <h3 className="captcha-title">Verificación de Seguridad</h3>
      <div className="captcha-box">
        <div className="captcha-question">
          <span className="question-text">{question}</span>
          <button 
            type="button" 
            className="refresh-btn" 
            onClick={handleRefresh}
            title="Generar nueva pregunta"
          >
            🔄
          </button>
        </div>

        <input
          type="number"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          placeholder="Ingresa tu respuesta"
          className="captcha-input"
          disabled={isVerified}
        />

        <button
          type="button"
          onClick={handleVerify}
          className={`verify-btn ${isVerified ? 'verified' : ''}`}
          disabled={isVerified || !userAnswer}
        >
          {isVerified ? '✓ Verificado' : 'Verificar'}
        </button>

        {error && <p className="captcha-error">{error}</p>}
        {isVerified && <p className="captcha-success">¡Verificación completada!</p>}
      </div>
    </div>
  );
};

export default SimpleCaptcha;
