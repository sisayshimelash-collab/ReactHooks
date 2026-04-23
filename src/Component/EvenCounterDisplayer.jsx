import React, { Component } from 'react'

export default class EvenCounterDisplayer extends Component {
  render() {
    return (
      <div>
       <h3 Style = {{color: "black"}}>Clicked: {this.props.evenCount} Times</h3>
      </div>
    )
  }
}
