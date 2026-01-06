//here we will define all the logic of all the controllers functions
//we will need first to require our used model to can making function the built in ones on it
const post=require("../models/post");//this better to be capitalized cause this what happened in real projects

const  getAll = async (req,res)=>{
//we will need to get the whole data from the data and we will making it error handling 
   try{
    //this is for searching based on term comming in the url so we will take i first 
    const { term } = req.query;
    let query = {};
    if (term) {
      query = {
        $or: [//will give the document if it is match any of this conditions 
          { title: { $regex: term, $options: 'i' } },//this is regex expression and the options for making the case insensitve 
          { content: { $regex: term, $options: 'i' } },
          { category: { $regex: term, $options: 'i' } },
        ],
      };
    }//if the term not existed it will normally return the all posts without any conditions
    //this will return all posts in the newest format according to the date
const posts=await post.find(query).sort({createdAt:-1});//this function will return all the posts from teh database without any condition
res.status(200).json(posts);
console.log("returned all the posts from the DB");
}
   catch (err){
console.log(err);
//in the json the format is key value and the key normal and the value in quotes
res.status(500).json({message:'there is error happened in getting all the posts from the DB'});

}
};

const getSpecificPost=async(req,res)=>{

  try{
    const id=req.params.id;//cause the id will be existed in the url
    const specific=await post.findById(id);//this function will return all the posts from teh database without any condition
    if (!specific) return res.status(404).json({ message: "Post not found" });
    res.status(200).json(specific);
    console.log("returned the sprcified required post from the DB");
    }
  catch (err){
    console.log(err);
    //in the json the format is key value and the key normal and the value in quotes
    res.status(500).json({message:'there is error happened in getting the needed post from the DB'});
    
    }
};

const createPost = async (req, res) => {
  try {
    const newPost = await post.create({ ...req.body });
    res.status(201).json(newPost);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error creating new post" });
  }
};

const updatePost=async(req,res)=>{
  try{
    const id=req.params.id;
    //then here we need to update this catched object with the comming new data
    const {title,content,category,tags}=req.body;
    const updatedPost = await post.findByIdAndUpdate(
      id,
      { title, content, category, tags },
      {new:true}//this is very important cause it makes the mongoose return the new one after updation not the old one
    );
    if (!updatedPost) return res.status(404).json({ message: "Post not found to be updated" });
    res.status(200).json(updatedPost);
    }
  catch (err){
    console.log(err);
    res.status(500).json({ message: "Error updating the post" });    
    }
};

const deletePost = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedPost = await post.findByIdAndDelete(id);
    if (!deletedPost) return res.status(404).json({ message: "Post not found to be deleted" });
    //just give attention here that the 204 status code not sending back any responses with it so if you want here 
    //to return any response so you can use 200 for example .json and return the needed message
    res.status(204).send();
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error deleting the post" });
  }
};

//and then will export with the same way cause we use common.js 
module.exports={
  getAll,
  getSpecificPost,
  createPost,
  updatePost,
  deletePost
};
//and there is another more easy way is to making each function when defining it to be already exported rather than getting all of then toather here
//this is an example of that
