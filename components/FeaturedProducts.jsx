"use client"

import { useEffect, useState } from "react"
import ProductCard from "./ProductCard"

export default function FeaturedProducts(){

const [products,setProducts] = useState([])
const [loading,setLoading] = useState(true)

useEffect(()=>{

async function loadProducts(){

try{

const res = await fetch("/api/products")

if(!res.ok){
throw new Error("API error")
}

const data = await res.json()

setProducts(data)

}catch(err){

console.log("Products fetch error:",err)

}finally{

setLoading(false)

}

}

loadProducts()

},[])

if(loading){
return(
<div className="text-center py-20">
Loading products...
</div>
)
}

return(

<section className="py-20">

<div className="max-w-7xl mx-auto px-6">

<h2 className="text-3xl font-bold mb-10 text-center">
Featured Products
</h2>

<div className="grid md:grid-cols-4 gap-8">

{products.slice(0,8).map(product => (
<ProductCard key={product.id} product={product} />
))}

</div>

</div>

</section>

)

}