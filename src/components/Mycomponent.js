import React from "react";
class Mycomponent extends React.Component {
  // state
  state = {
    name: "Thục Đoan  ",
    address: "Tam Ki ",
    age: "26",
  };
  handleOnmouseover = (event) => {
    console.log("tên tôi là", this.state.name);
  };

  handleclick = (event) => {
    console.log("click me my button");
    console.log("i'm", Math.floor(Math.random() * 100 + 1));
    this.setState({
      name: "Thiên Phú",
    });
    this.setState({
      age: Math.floor(Math.random() * 100 + 1),
    });
  };
  // JSX
  render() {
    return (
      <div>
        My Name is {this.state.name} and i am from {this.state.age}
        <button onClick={(event) => this.handleclick(event)}> Click me</button>
        <button onMouseOver={(event) => this.handleOnmouseover(event)}>
          Hover me
        </button>
      </div>
    );
  }
}
export default Mycomponent;
