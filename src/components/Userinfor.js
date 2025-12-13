import React from "react";
class Userinfor extends React.Component {
  // state
  state = {
    name: "Thục Đoan  ",
    address: "Tam Ki ",
    age: "26",
  };

  // hàm nhận biết thay đổi
  handleOnchangeName = (event) => {
    this.setState({
      name: event.target.value,
    });
  };
  handleOnchangeAge = (event) => {
    this.setState({
      age: event.target.value,
    });
  };
  // handleOnsubmit
  handleOnsubmit = (event) => {
    event.preventDefault();
    console.log(this.state);
  };
  render() {
    return (
      <div>
        My Name is {this.state.name} and i am from {this.state.age}
        <form
          onSubmit={(event) => {
            this.handleOnsubmit(event);
          }}
        >
          <label>Nhập tên</label>
          <input
            type="text"
            onChange={(event) => {
              this.handleOnchangeName(event);
            }}
          />
          <label>Nhập tuôi</label>
          <input
            type="text"
            onChange={(event) => {
              this.handleOnchangeAge(event);
            }}
          />
          <button> Submit </button>
        </form>
        I'm child
      </div>
    );
  }
}
export default Userinfor;
