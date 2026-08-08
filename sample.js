// const userDetails = {
//   firstName: "Ravi",
//   lastName: "Kumar",
//   email: "ravi@gmail.com",
//   role: "admin",
//   password: "admin@123",
//   phoneNo: "9474511230",
//   gender: "male",
//   address: "Vijayawada",
//   state: "AP",
// };

// console.log(userDetails);

// console.log({...userDetails,password:"ahsfdqwle45367890ghasx"});

// const std1={
//     std1_Name:"sai",
//     std1_password:"admin@12"
// }
// const std2={
//     std2_name:"ravi",
//     std2_password:"admin@12"
// }
// const studentDetails={...std1,...std2}
// console.log(studentDetails);

// const arr1=[10,20,30,40]
// const arr2=["HTML","CSS","JS"]
// const arr3 =[...arr1, ...arr2,51,60,40,80,90]

// console.log(arr3);

console.log(Math.floor(Math.random() * 1000000));
console.log(new Date());

const a = new Map();
a.set("otp", 564201);
a.set("otp", 564201);

a.delete("otp");
console.log(a);

const userDetails = {
  firstName: "sai",
  lastName: "kumar",
  email: "sai@gmail.com",
  role: "user",
  password: "admin@13",
  phoneNo: "9874561230",
  gender: "male",
  address: "bangalore",
  state: "Karnataka",
  otp:5201245
};

delete userDetails.otp;
console.log(userDetails);

