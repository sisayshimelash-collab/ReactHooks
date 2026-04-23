import React, { useState } from "react";

function IncreaseDecreaseCount() {

  const [count, setCount] = useState(0);

  const increase = () => {
    setCount((prev) => prev + 1);
  };

  
  const decrease = () => {
    setCount((prev) => {
      if(prev <=0) return 0
      else return  prev - 1;
    });
  };


  const reset = () => {
    setCount(0);
  };

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default IncreaseDecreaseCount;
