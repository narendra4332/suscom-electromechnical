import { db } from "@/lib/db"
import fs from "fs"
import path from "path"

export async function POST(req){

const data = await req.formData()

const name = data.get("name")
const category = data.get("category")
const description = data.get("description")
const image = data.get("image")

const bytes = await image.arrayBuffer()
const buffer = Buffer.from(bytes)

const fileName = Date.now() + "-" + image.name

const uploadPath = path.join(process.cwd(),"public/uploads",fileName)

fs.writeFileSync(uploadPath,buffer)

await db.query(
"INSERT INTO products (name,category,description,image) VALUES (?,?,?,?)",
[name,category,description,fileName]
)

return Response.json({success:true})

}