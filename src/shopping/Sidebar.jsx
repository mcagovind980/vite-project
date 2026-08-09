import {useContext} from "react";

import {UserContext} from "./UserContext";


function Sidebar(){


const {user}=useContext(UserContext);


return(

<div className="sidebar">

<h3>Sidebar</h3>

<p>Home</p>

<p>Products</p>

<p>Orders</p>

<p>Profile</p>


<h4>
User : {user.name}
</h4>


</div>


)

}


export default Sidebar;