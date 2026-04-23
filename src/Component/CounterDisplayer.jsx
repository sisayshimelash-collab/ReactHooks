import React, { Component } from 'react'

export default class CounterDisplayer extends Component {
  render() {
    return (
      <div>
        <h3 Style={{ color: "black" }}>Number of all clicks: {this.props.count}</h3>
      </div>
    );
  }
}
