const postControllers=require('../controllers/post');
const express=require('express');
const validate=require('../middlewares/validate');
const {  createPostSchema, updatePostSchema}=require('../validations/postValidation');
//and then here we will need to define an express router to use it in defining the routes 
const router=express.Router();

router.get('/',postControllers.getAll);

router.get('/:id',postControllers.getSpecificPost);

router.post('/',validate(createPostSchema),postControllers.createPost);

router.put('/:id',validate(updatePostSchema),postControllers.updatePost);

router.delete('/:id',postControllers.deletePost);

//and now we will need to export the whole file as a common js to be available in the index.js
module.exports=router;