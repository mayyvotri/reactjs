import React from "react";
import Userinfor from "./Userinfor";
import DisplayInfor from "./DisplayInfor";
class Mycomponent extends React.Component {
  // JSX
  state = {listUsers:
    [
      {name: "phu", age:18, address:"tam Ky"},
      {name: "doan", age:20, address:"Da Nang"},
      {name: "Van", age:18, address:"Que Son"}

    ]
  }
  render() {
    return (
      <div>
        <Userinfor />
        <hr/> 
        <hr/> 
        <DisplayInfor listUsers = {this.state.listUsers}></DisplayInfor>
      </div>
    );
  }
}
export default Mycomponent;
