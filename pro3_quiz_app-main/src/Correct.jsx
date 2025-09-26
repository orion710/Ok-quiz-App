import React, { useState, useEffect } from "react";
import "./index.css"; // We'll define styles here

function ScoreCounter() {
  const [score, setScore] = useState(0);
  const [showEffect, setShowEffect] = useState(false);

  // Increment score and trigger effect
  const increaseScore = () => {
    setScore(prev => prev + 1);
    setShowEffect(true);
  };

  // Hide the effect after animation ends (about 1 second)
  useEffect(() => {
    if (showEffect) {
      const timer = setTimeout(() => setShowEffect(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [showEffect]); 

  return (
    <div className="score-container">
      <div className="score">{score}</div>
      <button onClick={increaseScore}>Increase Score</button>
      {showEffect && <div className="firecracker-effect" />}
    </div>
  );
}

export default ScoreCounter;
