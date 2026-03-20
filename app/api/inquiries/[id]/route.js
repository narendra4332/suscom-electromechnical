import { db } from "@/lib/db"


export async function DELETE(req, context){

try{

const { id } = await context.params

await db.query(
"DELETE FROM inquiries WHERE id=?",
[id]
)

return Response.json({success:true})

}catch(error){

console.log("Delete error:",error)

return Response.json({success:false})

}

}



export async function PUT(req, context){

try{

const { id } = await context.params

const body = await req.json()

await db.query(

"UPDATE inquiries SET status=? WHERE id=?",

[body.status,id]

)

return Response.json({success:true})

}catch(error){

console.log("Status update error:",error)

return Response.json({success:false})

}

}