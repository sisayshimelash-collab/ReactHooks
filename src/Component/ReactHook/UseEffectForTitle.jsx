import  { useState, useEffect } from "react";

function UseEffectForTitle() {
  const [count, setCount] = useState(0);

 
  const increase = () => {
    setCount((prev) => prev + 1);
  };

  useEffect(() => {
    alert("Component is mounted");
  }, []);

  
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div className="CountBtn">
      <button onClick={increase}>Click Here</button>
      <h2>Count: {count}</h2>
    </div>
  );
}

export default UseEffectForTitle;
