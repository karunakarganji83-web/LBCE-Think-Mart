const mongoose=require("mongoose");
const DbConnection=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("DB connected successfully");
    } catch (error) {
        console.log("Failed to connect DB");
        console.error(error.message);
        
    }
}
module.exports=DbConnection;