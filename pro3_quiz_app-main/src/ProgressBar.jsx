import React from "react";

const ProgressBar = ({ bgcolor, progress, height }) => {
  const real_progress = progress*100/60;
  const containerStyle = {
    height: height,
    width: '75%',
    backgroundColor: 'whitesmoke',
    borderRadius: 40,
    margin: 30,
  };

  const fillerStyle = {
    height: '100%',
    width: `${real_progress}%`,
    backgroundColor: bgcolor,
    borderRadius: 40,
    textAlign: 'right',
    transition: 'width 0.5s ease-in-out',
  };

  const labelStyle = {
    padding: 7,
    color: 'black',
    fontWeight: 'bold',
  };

  return (
    <div style={containerStyle}>
      <div style={fillerStyle}>
        <span style={labelStyle}>{`${progress}s`}</span>
      </div>
    </div>
  );
};

export default ProgressBar;
