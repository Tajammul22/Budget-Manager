const { addBudget, getBudget, updateBudget, deleteBudget } = require('../controllers/BudgetController');
const { ensureAuthentication } = require('../Middlewares/Auth');
const addBudgetValidation = require('../Middlewares/BudgetValidation');

const BudgetRoute = require('express').Router();

BudgetRoute.post('/add-budget' , ensureAuthentication , addBudgetValidation , addBudget );
BudgetRoute.post('/get-budget' , ensureAuthentication , getBudget );
BudgetRoute.put('/update-budget' , ensureAuthentication , updateBudget );
BudgetRoute.delete('/delete-budget' , ensureAuthentication , deleteBudget );

module.exports = BudgetRoute;