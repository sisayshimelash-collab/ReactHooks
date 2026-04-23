import React, { useState } from "react";
import "./style.css";
function IncreaseDecreaseCount() {

  const [count, setCount] = useState(0);

  const increase = () => {
    setCount((prev) => prev + 1);
  };

  
  const decrease = () => {
    setCount((prev) => prev - 1);
      // prev - 1;
      // if(prev <=0) return 0
      // else return  prev - 1;
    // },
    // );
  };


  const reset = () => {
    setCount(0);
  };

  return (
    <div>
      <h2>Count: {count}</h2>
      <div className="wrapper">
        <button className="CountBtn" onClick={increase}>
          Increase
        </button>
        <button className="CountBtn" onClick={decrease}>
          Decrease
        </button>
        <button className="CountBtn" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default IncreaseDecreaseCount;
