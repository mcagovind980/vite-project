import {createContext,useState} from "react";


export const CartContext=createContext();


export function CartProvider({children}){


const [cart,setCart]=useState([]);



const addToCart=(product)=>{

setCart([
    ...cart,
    product
])

}



const removeCart=(id)=>{

setCart(
cart.filter(item=>item.id!==id)
)

}



const clearCart=()=>{

setCart([])

}



return(

<CartContext.Provider

value={{
cart,
addToCart,
removeCart,
clearCart
}}

>

{children}

</CartContext.Provider>


)

}