const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, required: true, default: "user" },
    password: { type: String, required: true },
    phoneNo: { type: String, length: 10, required: true, unique: true },
    gender: { type: String, required: true },
    address: { type: String, required: true, default: "NA" },
    state: { type: String, required: true },
  },
  { timestamps: true },
);

const usersModel = mongoose.model("users", UserSchema);
module.exports = usersModel;
