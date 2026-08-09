import {useContext} from "react";


import {ThemeContext} from "./ThemeContext";

import {UserContext} from "./UserContext";

import {CartContext} from "./CartContext";



function Footer(){


const {theme}=useContext(ThemeContext);

const {user}=useContext(UserContext);

const {cart}=useContext(CartContext);



return(

<footer>


<h3>
Current Theme : {theme}
</h3>


<h3>
Logged User : {user.name}
</h3>


<h3>
Items : {cart.length}
</h3>


</footer>

)


}


export default Footer;