const express = require('express');
const UserModel = require('../Models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// exports.Test = (req,res,next)=>{
//     res.send('world');
// }

exports.signup = async (req,res) =>{
    try {
        const { name , email , password} = req.body;
        const users = await UserModel.findOne({email});
        if(users){
            return res.status(409)
                .json({message : 'User is already exist, you can login', success: false});
        }
        const user = new UserModel({name, email , password});
        user.password = await bcrypt.hash(password , 10);
        await user.save();
        return res.status(201)
                .json({
                    message : 'Signup Successfully',
                    success: true
                });

        
    } catch (error) {
        return res.status(500)
                .json({
                    message : 'something went wrong , please try again later',
                    success: false
                });
    }
}

exports.login = async (req,res) =>{
    try {
        const { email , password} = req.body;
        const users = await UserModel.findOne({email});
        if(!users){
            return res.status(403)
                .json({message : 'User not found', success: false});
        }
        const isPassEqual = await bcrypt.compare(password , users.password);
        if(!isPassEqual){
            return res.status(403)
                .json({
                    message : 'Auth failed email or password is wrong',
                    success: false
                });
        }

        const jwtToken = jwt.sign(
            {email: users.email , id : users._id , name : users.name},
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        )


        return res.status(200)
                .json({
                    message : 'Login Success',
                    success: true,
                    jwtToken,
                    email,
                    name: users.name
                });

        
    } catch (error) {
        return res.status(500)
                .json({
                    message : 'something went wrong , please try again later',
                    success: false
                });
    }
}

exports.getUser = (req,res,next) =>{
    
    const user = req.user;

    return res.status(200)
            .json({
                data : user
            })
}