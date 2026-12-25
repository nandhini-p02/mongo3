const mongoose = require("mongoose");
const Chat = require("./models/chats.js");

async function main(){
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp ');
}
main()
  .then(()=>{
    console.log("connection successful");
  })
  .catch((err)=>{
    console.log(err);
  });

let allChats = [
  {
  from:"hari",
  to: "krish",
  msg:"hii lets go for walk",
  created_at: new Date()
  },
  {
  from:"ram",
  to: "priya",
  msg:"today we have extar class",
  created_at: new Date()
  },
  {
  from:"rohit",
  to: "smriti",
  msg:"caption meet today at 5",
  created_at: new Date()
  },
];

Chat.insertMany(allChats);


