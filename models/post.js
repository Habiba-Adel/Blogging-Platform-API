
const mongoose = require('mongoose');
const {Schema,model}=mongoose;

//we will use the _id that monogo db auto generate it cause it is more safe and it has already default indexing on it 
const post=new Schema({
title : String,
content: String,
category:String,
tags:[String]
},{
  //this is a built in option in mongoose and it is making built in auto created at and updated at from mongo and track it
  timestamps:true
});

const Post=model("Post",post);
module.exports=Post;
