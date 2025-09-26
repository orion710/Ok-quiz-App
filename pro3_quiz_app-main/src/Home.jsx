import React, {useState} from 'react';
import { Link,useNavigate } from 'react-router-dom';


const Home = () => {
  const navigate = useNavigate();
  const [account, setAccount] = useState(null);

  const connectMetaMask = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setAccount(accounts[0]);
        console.log(accounts[0]);
        localStorage.setItem('account', accounts[0]);
        navigate('/quiz');
        // You can now use this account to start the quiz or other logic
      } catch (error) {
        console.error('Connection to MetaMask denied or error:', error);
      }
    } else {
      alert('MetaMask is not installed. Please install it to use this app.');
    }
  };

  return (
    <div className="home">
      <div className='detail'>DETAILS</div>
      <ul className="intro">
        <li>You have to answer 10 questions</li>
        <li>For every correct answer you will get 1 point</li>
        <li>For every incorrect answer you will lose 1 point</li>
        <li>
          You have 60 seconds to answer the question, if you fail to answer within 
          60 seconds you will lose 1 point{' '}
        {account && <p>Connected MetaMask Account: {account}</p>}
        </li>
      </ul>
      <div className="link">
        <button className='link1' onClick={connectMetaMask}>Start the Quiz</button>
        <Link to="/results" className='link2'>All Time Score</Link>
      </div>
    </div>
  );
};

export default Home;
