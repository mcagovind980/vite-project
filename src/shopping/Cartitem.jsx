import {useContext} from "react";

import {CartContext} from "./CartContext";


function CartItem({item}){


const {removeCart}=useContext(CartContext);


return(

<div className="cart-item">


<h3>
{item.name}
</h3>


<p>
${item.price}
</p>

<button className="clear-btn">Clear Cart</button>

</div>

)

}


export default CartItem;