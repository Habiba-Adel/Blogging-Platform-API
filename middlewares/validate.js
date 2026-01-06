const validate = (schema) => {
  //this is a middleware to return this function 
  return (req, res, next) => {
    const { error } = schema.validate(req.body);

    if (error) {
      return res.status(400).json({message: "Validation error"});
    }

    next();
  };
};

module.exports = validate;
