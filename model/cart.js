const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Types.ObjectId ,required:true,unique:true},
    productIds: { type:[mongoose.Types.ObjectId] ,required:true},
    productQuantity:{type:Array}
  },
  { timestamps: true },
);
module.exports=mongoose.model("cart",cartSchema);