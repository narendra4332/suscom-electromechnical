"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AddProduct(){

const router = useRouter()

const [name,setName] = useState("")
const [category,setCategory] = useState("")
const [description,setDescription] = useState("")
const [image,setImage] = useState(null)

async function handleSubmit(e){

e.preventDefault()

const formData = new FormData()

formData.append("name",name)
formData.append("category",category)
formData.append("description",description)
formData.append("image",image)

await fetch("/api/products/add",{
method:"POST",
body:formData
})

alert("Product Added")

router.push("/admin")

}

return(

<div className="max-w-xl mx-auto p-10">

<h1 className="text-3xl font-bold mb-6">
Add Product
</h1>

<form onSubmit={handleSubmit} className="space-y-4">

<input
type="text"
placeholder="Product Name"
className="border p-2 w-full"
onChange={(e)=>setName(e.target.value)}
required
/>

<input
type="text"
placeholder="Category"
className="border p-2 w-full"
onChange={(e)=>setCategory(e.target.value)}
required
/>

<textarea
placeholder="Description"
className="border p-2 w-full"
onChange={(e)=>setDescription(e.target.value)}
required
/>

<input
type="file"
className="border p-2 w-full"
onChange={(e)=>setImage(e.target.files[0])}
required
/>

<button
className="bg-green-600 text-white px-4 py-2"
>
Add Product
</button>

</form>

</div>

)

}