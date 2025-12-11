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
  // hàm nhận biết thay đổi
  handleOnchange = (event) => {
    this.setState({
      name: event.target.value,
    });
  };
  // handleOnsubmit
  handleOnsubmit = (event) => {
    event.preventDefault();
    alert("me");
  };
  // JSX
  render() {
    return (
      <div>
        My Name is {this.state.name} and i am from {this.state.age}
        <form
          onSubmit={(event) => {
            this.handleOnsubmit(event);
          }}
        >
          <input
            type="text"
            onChange={(event) => {
              this.handleOnchange(event);
            }}
          />
          <button> Submit </button>
        </form>
      </div>
    );
  }
}
export default Mycomponent;
