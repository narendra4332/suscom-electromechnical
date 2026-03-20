"use client"

import { useEffect,useState } from "react"
import { useParams,useRouter } from "next/navigation"

export default function EditProduct(){

const {id} = useParams()
const router = useRouter()

const [name,setName] = useState("")
const [category,setCategory] = useState("")
const [description,setDescription] = useState("")

useEffect(()=>{

loadProduct()

},[])

async function loadProduct(){

const res = await fetch("/api/products")
const data = await res.json()

const product = data.find(p => p.id === Number(id))

setName(product.name)
setCategory(product.category)
setDescription(product.description)

}

async function handleUpdate(e){

e.preventDefault()

await fetch(`/api/products/${id}`,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name,
category,
description
})

})

alert("Product Updated")

router.push("/admin")

}

return(

<div className="max-w-xl mx-auto p-10">

<h1 className="text-3xl font-bold mb-6">
Edit Product
</h1>

<form onSubmit={handleUpdate} className="space-y-4">

<input
type="text"
value={name}
className="border p-2 w-full"
onChange={(e)=>setName(e.target.value)}
/>

<input
type="text"
value={category}
className="border p-2 w-full"
onChange={(e)=>setCategory(e.target.value)}
/>

<textarea
value={description}
className="border p-2 w-full"
onChange={(e)=>setDescription(e.target.value)}
/>

<button
className="bg-blue-600 text-white px-4 py-2"
>
Update Product
</button>

</form>

</div>

)

}