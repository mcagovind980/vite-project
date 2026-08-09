import {useContext} from "react";


import {UserContext} from "./UserContext";

import {ThemeContext} from "./ThemeContext";

import {CartContext} from "./CartContext";


function Profile(){


const {user,updateUser}=useContext(UserContext);

const {theme}=useContext(ThemeContext);

const {cart}=useContext(CartContext);



return(

<div className="profile">


<h2>Profile</h2>


<p>
Name : {user.name}
</p>


<p>
Email : {user.email}
</p>


<p>
Role : {user.role}
</p>


<p>
Theme : {theme}
</p>


<p>
Cart Items : {cart.length}
</p>


<button onClick={updateUser}>

Update Name

</button>


</div>

)

}


export default Profile;