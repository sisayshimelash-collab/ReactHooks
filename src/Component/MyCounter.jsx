import { Component } from "react";
import CounterDisplayer from "./CounterDisplayer";
import EvenCounterDisplayer from "./EvenCounterDisplayer";

export default class MyCounter extends Component {
  constructor() {
    super();

    this.state = {
      count: 0,
      evenCount: 0,
    };
  }

  allClicksCounter = () => {
    this.setState((prevState) => {
      const newCount = prevState.count + 1;

      return {
        count: newCount,
        evenCount:
          newCount % 2 === 0 ? prevState.evenCount + 2 : prevState.evenCount,
      };
    });
  };

  render() {
    return (
      <div>
        <button
          onClick={this.allClicksCounter}
          style={{
            backgroundColor: "green",
            color: "white",
            padding: "30px",
            border: "none",
          }}
        >
         <h2> Click here</h2>
        </button>

        <CounterDisplayer count={this.state.count} />
        <EvenCounterDisplayer evenCount={this.state.evenCount} />
      </div>
    );
  }
}
