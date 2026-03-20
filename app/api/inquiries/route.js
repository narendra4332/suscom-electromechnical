import { db } from "@/lib/db"
import { sendEmail } from "@/lib/mailer"


/* GET ALL INQUIRIES */

export async function GET(){

try{

const [rows] = await db.query(
"SELECT * FROM inquiries ORDER BY id DESC"
)

return Response.json(rows)

}catch(error){

console.log("Fetch inquiries error:",error)

return Response.json({error:"Database error"})

}

}



/* CREATE NEW INQUIRY */

export async function POST(req){

try{

const body = await req.json()

const {name,company,email,phone,gst,product,quantity,message} = body

await db.query(

"INSERT INTO inquiries (name,company,email,phone,gst,product,quantity,message) VALUES (?,?,?,?,?,?,?,?)",

[name,company,email,phone,gst,product,quantity,message]

)

await sendEmail(body)

return Response.json({success:true})

}catch(error){

console.log("Inquiry submit error:",error)

return Response.json({success:false})

}

}