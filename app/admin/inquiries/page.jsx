"use client"

import { useEffect, useState } from "react"

export default function Inquiries(){

const [inquiries,setInquiries] = useState([])

useEffect(()=>{
loadInquiries()
},[])

async function loadInquiries(){

const res = await fetch("/api/inquiries")
const data = await res.json()

setInquiries(data)

}

async function deleteInquiry(id){

if(!confirm("Delete this inquiry?")) return

await fetch(`/api/inquiries/${id}`,{
method:"DELETE"
})

loadInquiries()

}

async function updateStatus(id,status){

await fetch(`/api/inquiries/${id}`,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({status})

})

loadInquiries()

}

return(

<div className="max-w-7xl mx-auto p-10">

<h1 className="text-3xl font-bold mb-6">
Customer Inquiries
</h1>

<table className="w-full border">

<thead className="bg-gray-200">

<tr>
<th className="border p-2">Company</th>
<th className="border p-2">GST</th>
<th className="border p-2">Name</th>
<th className="border p-2">Email</th>
<th className="border p-2">Phone</th>
<th className="border p-2">Product</th>
<th className="border p-2">Quantity</th>
<th className="border p-2">Date</th>
<th className="border p-2">Status</th>
<th className="border p-2">Action</th>
</tr>

</thead>

<tbody>

{inquiries.map(item =>(

<tr key={item.id}>

<td className="border p-2">{item.company}</td>
<td className="border p-2">{item.gst}</td>
<td className="border p-2">{item.name}</td>
<td className="border p-2">{item.email}</td>
<td className="border p-2">{item.phone}</td>
<td className="border p-2">{item.product}</td>
<td className="border p-2">{item.quantity}</td>
<td className="border p-2">
{new Date(item.created_at).toLocaleString()}
</td>

<td className="border p-2">

<select
value={item.status}
onChange={(e)=>updateStatus(item.id,e.target.value)}
>

<option>New</option>
<option>Contacted</option>
<option>Closed</option>

</select>

</td>

<td className="border p-2">

<button
onClick={()=>deleteInquiry(item.id)}
className="bg-red-500 text-white px-3 py-1"
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

)

}