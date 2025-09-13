const Joi = require('Joi');

const addTransactionValidation = (req,res,next) =>{
    const Schema = Joi.object({
        userid: Joi.string().required(),
        title: Joi.string().min(4).max(100).required(),
        type : Joi.string().valid('income' , 'expense').required(),
        amount : Joi.number().required(),
        transactionDate : Joi.date().required(),
    });

    const {error} = Schema.validate(req.body);
    if(error){
        return res.status(400)
            .json({message : "Bad request" , error})
    }
    next();
}

// const updateTransactionValidation = (req,res,next) =>{
//     const Schema = Joi.object({
//         title: Joi.string().min(4).max(100).required(),
//         type : Joi.string().valid('income' , 'expense').required(),
//         amount : Joi.number().required(),
//         date : Joi.date().required(),
//     });

//     const {error} = Schema.validate(req.body);
//     if(error){
//         return res.status(400)
//             .json({message : "Bad request" , error})
//     }
//     next();
// }


module.exports = addTransactionValidation;