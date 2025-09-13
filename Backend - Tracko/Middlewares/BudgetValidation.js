const Joi = require('Joi');

const addBudgetValidation = (req,res,next) =>{
    const Schema = Joi.object({
        userid: Joi.string(),
        title: Joi.string().min(4).max(100).required(),
        limit : Joi.number().required(),
        spent : Joi.number().required()
    });

    const {error} = Schema.validate(req.body);
    if(error){
        return res.status(400)
            .json({message : "Bad request" , error})
    }
    next();
}




module.exports = addBudgetValidation;