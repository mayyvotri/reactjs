import React from "react";
class Mycomponent extends React.Component {
  // state
  state = {
    name: "Thục Đoan  ",
    address: "Tam Ki ",
    age: "26",
  };
  handleOnmouseover() {
    console.log("tên tôi là", this.state.name);
  }
  handleclick(event) {
    console.log("click me my button");
  }
  // JSX
  render() {
    return (
      <div>
        My Name is {this.state.name} and i am from {this.state.address}
        <button onClick={this.handleclick}> Click me</button>
        <button onMouseOver={this.handleOnmouseover}> Click me</button>
      </div>
    );
  }
}
export default Mycomponent;
