import {useContext} from "react";

import {CartContext} from "./CartContext";


function ProductCard({product}){


const {addToCart}=useContext(CartContext);



return(

<div>


<h3>
{product.name}
</h3>


<p>
${product.price}
</p>


<button

onClick={()=>addToCart(product)}

>

Add To Cart

</button>


</div>

)

}


export default ProductCard;