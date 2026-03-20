import nodemailer from "nodemailer"

export async function sendEmail(data){

const transporter = nodemailer.createTransport({

host: "smtp.hostinger.com",
port: 465,
secure: true,

auth: {
user: process.env.EMAIL_USER,
pass: process.env.EMAIL_PASS
}

})

const mailOptions = {

from: process.env.EMAIL_USER,

to: process.env.ADMIN_EMAIL,

subject: "New RFQ Inquiry",

html: `
<h2>New Inquiry Received</h2>
<p><b>Company:</b> ${data.company}</p>
<p><b>GST Number:</b> ${data.gst}</p>
<p><b>Name:</b> ${data.name}</p>
<p><b>Email:</b> ${data.email}</p>
<p><b>Phone:</b> ${data.phone}</p>
<p><b>Product:</b> ${data.product}</p>
<p><b>Quantity:</b> ${data.quantity}</p>
<p><b>Message:</b> ${data.message}</p>
`

}

await transporter.sendMail(mailOptions)

}