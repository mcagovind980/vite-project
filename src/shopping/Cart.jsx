import {useContext} from "react";

import {CartContext} from "./CartContext";

import CartItem from "./CartItem";


function Cart(){


const {
cart,
clearCart
}=useContext(CartContext);



const total=cart.reduce(

(sum,item)=>

sum+item.price

,0)



return(

<div className="cart">


<h2>Cart</h2>


{
cart.map(item=>(

<CartItem

key={item.id}

item={item}

/>

))

}



<h3>
Total : ${total}
</h3>


<button onClick={clearCart}>

Clear Cart

</button>


</div>

)


}


export default Cart;