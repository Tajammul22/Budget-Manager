const express = require('express');
const authController = require('../controllers/authController');
const { signupValidation, loginValidation } = require('../Middlewares/AuthValidation');
const { ensureAuthentication } = require('../Middlewares/Auth');
const authRoute = express.Router();

authRoute.post('/signup' , signupValidation , authController.signup);
authRoute.post('/login' , loginValidation , authController.login);
authRoute.get('/user-detail' , ensureAuthentication , authController.getUser);


module.exports = authRoute;
