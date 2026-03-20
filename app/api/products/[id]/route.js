import { db } from "@/lib/db"

export async function DELETE(request, context){

try{

const { id } = await context.params

await db.query(
"DELETE FROM products WHERE id=?",
[id]
)

return Response.json({success:true})

}catch(error){

console.log("Delete error:",error)

return Response.json({success:false})

}

}



export async function PUT(request, context){

try{

const { id } = await context.params

const body = await request.json()

const {name,category,description} = body

await db.query(
"UPDATE products SET name=?,category=?,description=? WHERE id=?",
[name,category,description,id]
)

return Response.json({success:true})

}catch(error){

console.log("Update error:",error)

return Response.json({success:false})

}

}