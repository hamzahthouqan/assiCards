import React from 'react';

const Counter = ({ onIncrement }) => {
  return (
    <div className="mt-3">
      <button className="btn btn-primary" onClick={onIncrement}>
        Increment Count
      </button>
    </div>
  );
};

export default Counter;
