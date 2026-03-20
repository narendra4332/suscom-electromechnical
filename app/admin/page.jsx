"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import DashboardChart from "@/components/DashboardChart"

export default function AdminDashboard(){

const router = useRouter()

const [products,setProducts] = useState([])

const [stats,setStats] = useState({
products:0,
inquiries:0,
newLeads:0,
contacted:0
})


/* ---------- LOAD DATA ---------- */

useEffect(()=>{
loadProducts()
loadStats()
},[])


/* ---------- LOGOUT ---------- */

function handleLogout(){

document.cookie = "admin=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"

window.location.href = "/admin/login"

}


/* ---------- LOAD PRODUCTS ---------- */

async function loadProducts(){

try{

const res = await fetch("/api/products")
const data = await res.json()

setProducts(data)

}catch(err){

console.log("Products error:",err)

}

}


/* ---------- LOAD STATS ---------- */

async function loadStats(){

try{

const res = await fetch("/api/dashboard")
const data = await res.json()

setStats(data)

}catch(err){

console.log("Stats error:",err)

}

}


/* ---------- DELETE PRODUCT ---------- */

async function deleteProduct(id){

if(!confirm("Delete this product?")) return

const res = await fetch(`/api/products/${id}`,{
method:"DELETE"
})

const data = await res.json()

if(data.success){
loadProducts()
}else{
alert("Delete failed")
}

}


/* ---------- UI ---------- */

return(

<div className="max-w-7xl mx-auto p-8">

{/* HEADER */}

<div className="flex justify-between items-center mb-8">

<h1 className="text-3xl font-bold">
Admin Dashboard
</h1>

</div>


{/* ACTION BUTTONS */}

<div className="flex gap-4 mb-8">

<a
href="/admin/add-product"
className="bg-green-600 text-white px-4 py-2 rounded"
>
Add Product
</a>

<a
href="/admin/inquiries"
className="bg-blue-600 text-white px-4 py-2 rounded"
>
View Inquiries
</a>

<button
onClick={handleLogout}
className="bg-red-600 text-white px-4 py-2 rounded"
>
Logout
</button>

</div>


{/* STATS */}

<div className="grid md:grid-cols-4 gap-6 mb-10">

<div className="bg-blue-500 text-white p-6 rounded">
<h2 className="text-2xl font-bold">{stats.products}</h2>
<p>Total Products</p>
</div>

<div className="bg-green-500 text-white p-6 rounded">
<h2 className="text-2xl font-bold">{stats.inquiries}</h2>
<p>Total Inquiries</p>
</div>

<div className="bg-yellow-500 text-white p-6 rounded">
<h2 className="text-2xl font-bold">{stats.newLeads}</h2>
<p>New Leads</p>
</div>

<div className="bg-purple-500 text-white p-6 rounded">
<h2 className="text-2xl font-bold">{stats.contacted}</h2>
<p>Contacted</p>
</div>

</div>


{/* CHART */}

<div className="mb-12">
<DashboardChart stats={stats} />
</div>


{/* PRODUCTS TABLE */}

<div className="bg-white shadow rounded">

<table className="w-full border">

<thead className="bg-gray-200">

<tr>
<th className="p-3 border">ID</th>
<th className="p-3 border">Name</th>
<th className="p-3 border">Category</th>
<th className="p-3 border">Action</th>
</tr>

</thead>

<tbody>

{products.map(product => (

<tr key={product.id}>

<td className="border p-2">{product.id}</td>

<td className="border p-2">{product.name}</td>

<td className="border p-2">{product.category}</td>

<td className="border p-2 space-x-2">

<a
href={`/admin/edit/${product.id}`}
className="bg-blue-500 text-white px-3 py-1 rounded"
>
Edit
</a>

<button
onClick={()=>deleteProduct(product.id)}
className="bg-red-500 text-white px-3 py-1 rounded"
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

)

}