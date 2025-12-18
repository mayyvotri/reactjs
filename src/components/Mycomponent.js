import React from "react";
import Userinfor from "./Userinfor";
import AddUserInfor from "./AddUserInfor";
class Mycomponent extends React.Component {
  // JSX
  state = {listUsers:
    [
      {name: "phu", age:18, address:"tam Ky"},
      {name: "doan", age:20, address:"Da Nang"},
      {name: "Van", age:18, address:"Que Son"}

    ]
  }
  AddUserInfor = (AddObj) => {
    this.setState({
      listUsers : [AddObj,...this.state.listUsers]
    })
 
  }
  render() {
    return (
      <div>
        <Userinfor AddUserInfor = {this.AddUserInfor} />
        <hr/> 
        <hr/> 
        <AddUserInfor listUsers = {this.state.listUsers}></AddUserInfor>
      </div>
    );
  }
}
export default Mycomponent;
