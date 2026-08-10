import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);


  const decrement = () => setCount((prev) => (prev > 0 ? prev - 1 : 0));

  const reset = () => setCount(0);

  return (
    <>
      <div className="counter-card">
        <p className="counter-label">Current Count</p>
        <h1 className="counter-value">{count}</h1>

        
        {count === 0 && (
          <p className="counter-message">Minimum limit reached</p>
        )}

        <div className="counter-buttons">
          <button className="btn btn-decrement" onClick={decrement}>
            − Decrement
          </button>
          <button className="btn btn-reset" onClick={reset}>
            Reset
          </button>
          <button className="btn btn-increment" onClick={increment}>
            + Increment
          </button>
        </div>
      </div>
    </>
  );
}

export default Counter;
