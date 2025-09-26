import React, { useEffect, useState } from 'react';
import Answer from './Answer';
import Question from './Question';
import './index.css';
import ProgressBar from './ProgressBar';

const Cards = ({
  randomNumnber,
  data,
  checkAnswer,
  isRevealed,
  selectedIndex,
  correctIndex,
  count,
  seconds,
  score
}) => {
  console.log(score);
  const [showEffect, setShowEffect] = useState(false);
  useEffect(() => {
    increaseScore();
  }, [score]);
  const increaseScore = () => {
    setShowEffect(true);
  };
  useEffect(() => {
    if (showEffect) {
      const timer = setTimeout(() => setShowEffect(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [showEffect]);
  return (
    <div className="card">
      <div className='top_main'>
        <div className='cal_question'>
          <div className='count'>{count + 1}</div>/10
        </div>
        <div className='score_cal'>score: {String(score)}</div>
        {showEffect && <div className="firecracker-effect" />}
      </div>
      <ProgressBar bgcolor="orange" progress={seconds} height={24} />
      <Question randomNumnber={randomNumnber} data={data} />
      <Answer
        randomNumnber={randomNumnber}
        number={0}
        data={data}
        checkAnswer={checkAnswer}
        isRevealed={isRevealed}
        selectedIndex={selectedIndex}
        correctIndex={correctIndex}
      />
      <Answer
        randomNumnber={randomNumnber}
        number={1}
        data={data}
        checkAnswer={checkAnswer}
        isRevealed={isRevealed}
        selectedIndex={selectedIndex}
        correctIndex={correctIndex}
      />
      <Answer
        randomNumnber={randomNumnber}
        number={2}
        data={data}
        checkAnswer={checkAnswer}
        isRevealed={isRevealed}
        selectedIndex={selectedIndex}
        correctIndex={correctIndex}
      />
      <Answer
        randomNumnber={randomNumnber}
        number={3}
        data={data}
        checkAnswer={checkAnswer}
        isRevealed={isRevealed}
        selectedIndex={selectedIndex}
        correctIndex={correctIndex}
      />

    </div>
  );
};

export default Cards;
