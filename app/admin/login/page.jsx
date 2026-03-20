"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AdminLogin(){

const router = useRouter()

const [username,setUsername] = useState("")
const [password,setPassword] = useState("")

async function handleLogin(e){

e.preventDefault()

try{

const res = await fetch("/api/admin/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
username,
password
})
})

const data = await res.json()

if(data.success){

localStorage.setItem("admin","true")

router.push("/admin")

}else{

alert("Invalid username or password")

}

}catch(err){

console.log("Login error:",err)

alert("Login error")

}

}

return(

<div className="max-w-md mx-auto p-10">

<h1 className="text-2xl font-bold mb-6">
Admin Login
</h1>

<form onSubmit={handleLogin} className="space-y-4">

<input
type="text"
placeholder="Username"
className="border p-2 w-full"
onChange={(e)=>setUsername(e.target.value)}
required
/>

<input
type="password"
placeholder="Password"
className="border p-2 w-full"
onChange={(e)=>setPassword(e.target.value)}
required
/>

<button
type="submit"
className="bg-blue-600 text-white px-4 py-2 w-full"
>
Login
</button>

</form>

</div>

)

}