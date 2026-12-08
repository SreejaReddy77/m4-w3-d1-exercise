import React, { Component } from 'react';

class MyComponent extends Component {
  constructor(props) {
    super(props);
    this.state = { input: '' };
  }

  render() {
    return (
      <div>
        <h2>Register Form</h2>
        <input
          type="text"
          value={this.state.input}
          onChange={(event) => this.setState({ input: event.target.value })}
        />
        <button>Submit</button>
      </div>
    );
  }
}

export default MyComponent;

