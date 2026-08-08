const nodemailer=require("nodemailer");
const Transport=nodemailer.createTransport({
    host:"smtp.gmail.com",
    port:587,
    secure:false,
    auth:{
        user:process.env.Email,
        pass:process.env.EMAIL_PASSWORD
    }
})
module.exports=Transport;