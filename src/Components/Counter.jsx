import React, { useState } from "react";

const Counter = () => {

const [count, setCount] = useState(0);

const increase = () => {
    setCount(count + 1);
}

const decrease = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Counter</h1>
         <h2 className="count">{count}</h2>
    

        <div className="button-group">
        <button className="btn increase" onClick={increase}>Increase</button>
          <button className="btn decrease" onClick={decrease}>Decrease </button>
          <button className="btn reset" onClick={reset}>Reset</button>

        </div>
      </div>
    </div>
  );
};

export default Counter;
