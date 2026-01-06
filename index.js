//require all needed packages 
const dotenv=require('dotenv');
const express=require('express');
const postRoutes=require('./routes/post');
const mongoose  = require('mongoose');

//Set up things 
dotenv.config();
const app=express();
//please ever never never ever putting the password in its <> this will making bad authentication request and error to connecting 
mongoose.connect(process.env.MONGOURL)
.then(() => console.log("MongoDB connected successfully"))
.catch((err) => console.error("MongoDB connection error:", err));


//Middleware
//needing to ensuring that all the comming requests was parsed into JSON
app.use(express.json());


//now lets define our main routes 
//and here we use .use not .get cause here we will dealing with another multiple routers inside this file not just one controller function
app.use('/post',postRoutes);

//then the last step is to starting the server
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});