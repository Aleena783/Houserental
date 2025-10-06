// const mongoose=require('mongoose')
// require('dotenv').config()
// const mongo_url=process.env.MONGO_URL

// const connectDB=async()=>{


// try{
//     await mongoose.connect(mongo_url)
//     console.log('mongodb connected')
// }catch(err){
//     console.log(err)
//     process.exit(1)
// }

// }
// module.exports=connectDB

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb+srv://aleenabiju23420:eXqbGDNRQyeIUkFD@cluster0.gnqhs10.mongodb.net/ShareMart?retryWrites=true&w=majority&appName=Cluster0", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(" MongoDB Connected");
  } catch (err) {
    console.error(" MongoDB connection error:", err);
    process.exit(1);
  }
};

module.exports = connectDB;
