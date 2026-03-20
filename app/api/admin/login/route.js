import { db } from "@/lib/db"
import { NextResponse } from "next/server"

export async function POST(req){

try{

const body = await req.json()

const username = body.username
const password = body.password

const [rows] = await db.query(
"SELECT * FROM admin WHERE username=? AND password=?",
[username,password]
)

if(rows.length > 0){

const response = NextResponse.json({success:true})

/* SET COOKIE */

response.cookies.set("admin","true",{
httpOnly: true,
path: "/",
maxAge: 60 * 60 // 1 hour
})

return response

}

return NextResponse.json({success:false})

}catch(err){

console.log("Login API error:",err)

return NextResponse.json({success:false})

}

}