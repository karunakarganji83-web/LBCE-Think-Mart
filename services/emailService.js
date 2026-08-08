const Transport = require("../config/email");
// Register Otp email

const sendOtp = async (toMail, otp) => {
  try {
    await Transport.sendMail({
      from: process.env.Email_From_User,
      to: toMail,
      subject: "Verify Otp For Register",
      html: `
        <div>
        <h2>Dear User ,</h2>
        <p>
            Welcome to Think Mart Shopping Platform one step to become customer verify user registration conformation using below OTP
        </p>

        <div>
            <h4>Your Register OTP :${otp}</h4>
        </div>
        <div>
            <span style="font-size: 18px;font-weight: bold;text-decoration: underline dashed;color: red;">Regards  :</span> <br>
            <span style="font-style: italic;">
            Email : <a href="mailto:thinkmart@supportteam@.com">thinkmart@supportteam@.com</a> </span> <br>
            <span style="font-style: italic;">Contact : 9874561230</span><br>
            <img 
            style="height:50px;width:150px;" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREVQO9C_f6aqyL3sBgvO_ZrIQttkTKJqviZdUWNw7D6g&s=10" alt="">
        </div>
    </div>`,
    });

    console.log("otp send Successfully");
    
  } catch (error) {
    console.log(error);
    console.log("failed to send otp",error);
  }
};

// register completion email

// promotion cart product mail

// ordered placed mail

module.exports={sendOtp}
