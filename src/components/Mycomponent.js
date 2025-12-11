import React from "react";
class Mycomponent extends React.Component {
  // state
  state = {
    name: "Thục Đoan  ",
    address: "Tam Ki ",
    age: "26",
  };
  // JSX
  render() {
    return (
      <div>
        My Name is {this.state.name} and i am from {this.state.address}
      </div>
    );
  }
}
export default Mycomponent;
