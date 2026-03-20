import { db } from "@/lib/db"

export async function GET(){

try{

const [[products]] = await db.query(
"SELECT COUNT(*) as total FROM products"
)

const [[inquiries]] = await db.query(
"SELECT COUNT(*) as total FROM inquiries"
)

const [[newLeads]] = await db.query(
"SELECT COUNT(*) as total FROM inquiries WHERE status='New'"
)

const [[contacted]] = await db.query(
"SELECT COUNT(*) as total FROM inquiries WHERE status='Contacted'"
)

return Response.json({

products:products.total,
inquiries:inquiries.total,
newLeads:newLeads.total,
contacted:contacted.total

})

}catch(error){

console.log(error)

return Response.json({error:"Dashboard error"})

}


}