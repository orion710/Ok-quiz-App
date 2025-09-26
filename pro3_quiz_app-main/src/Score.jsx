import React, { useState } from 'react';
import './index.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Score = ({ score, correct, incorrect, allTimeScore, account}) => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const closeModal = () => {
    setIsModalOpen(false);
  };
  const okModal = () => {
    postReport(score);
    setIsModalOpen(false);
  };
  const postReport = async (score) => {
    try {
      const response = await axios.post('http://localhost:3755/api/history', { score, correct, incorrect, account });
      console.log('Report posted successfully:', response.data);
    } catch (error) {
      console.error('Error posting report:', error);
    }
  };
  return (
    <div className="scoreContainer">
      <div className="score">Current Score: {String(score)}</div>
      <div className="correct2">Correct Answers: {String(correct)}</div>
      <div className="incorrect1">Incorrect Answers: {String(incorrect)}</div>
      <div className="allTimeScore">All Time Score: {String(allTimeScore)}</div>
      <div className="link">
        <div className="link1"><Link to="/quiz">Play Quiz</Link></div>
        <div className="link2">
          <Link to="/">Home</Link>
        </div>
      </div>
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Are you sure to send score in this MetaMask Account?</h2>
            <p>{account}</p>
            <button onClick={okModal} className='modalbtn'>OK</button>
            <button onClick={closeModal} className='modalbtn'>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Score;
