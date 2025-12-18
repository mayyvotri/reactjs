import React from "react";
class AddUserInfor extends React.Component{
  state =  {
    IsShowListUser : true
  }
    HideShowUser=(event)=> {
        this.setState({
            IsShowListUser : !this.state.IsShowListUser
        })
    }
    
    render(){
    const { listUsers } = this.props ; 
    console.log(listUsers); 
    
   
    return(
        <div>
            <div> 
                <span onClick={(event)=>{this.HideShowUser(event)}}>
                    {this.state.IsShowListUser === true?"hide show user" :  "show user"} 
                </span>
            </div>
            { this.state.IsShowListUser && < div>
           {listUsers.map((user)=> {
              return( 
            
              <div key = {user.address} className={+user.age>18?"red":"green"}>
                <div> My Nam is {user.name} </div>
                <div> I am {user.age}</div>
                <hr/>
                 </div>
               
                 )
           })}
             </div>}
        </div>
    )
}

}
export default AddUserInfor