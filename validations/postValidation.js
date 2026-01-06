const Joi=require('joi');
//cause this validations will happened in the requests comming from the user 
const createPostSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  content: Joi.string().min(10).required(),
  category: Joi.string().min(2).max(50).required(),
  tags: Joi.array().items(Joi.string()).optional()
});

const updatePostSchema = Joi.object({
  title: Joi.string().min(3).max(100).optional(),
  content: Joi.string().min(10).optional(),
  category: Joi.string().min(2).max(50).optional(),
  tags: Joi.array().items(Joi.string()).optional()
});

module.exports = { createPostSchema, updatePostSchema };