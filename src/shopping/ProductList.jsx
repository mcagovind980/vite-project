import ProductCard from "./ProductCard";


const products=[

{
id:1,
name:"Laptop",
price:800,
image:"laptop.jpg"
},

{
id:2,
name:"Phone",
price:500,
image:"phone.jpg"
},

{
id:3,
name:"Headphones",
price:100,
image:"headphones.jpg"
}

]



function ProductList(){


return(

<div className="products">

<h2>Products</h2>


{
products.map(product=>(

<ProductCard

key={product.id}

product={product}

/>

))

}


</div>


)


}


export default ProductList;