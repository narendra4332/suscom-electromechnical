import { NextResponse } from "next/server"

export function proxy(request){

const admin = request.cookies.get("admin")
const { pathname } = request.nextUrl

if(pathname === "/admin/login"){
return NextResponse.next()
}

if(pathname.startsWith("/admin")){

if(!admin){
return NextResponse.redirect(new URL("/admin/login", request.url))
}

}

return NextResponse.next()

}