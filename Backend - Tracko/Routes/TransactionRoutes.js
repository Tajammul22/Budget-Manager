const { getTransaction, addTransaction, updateTransaction, deleteTransaction, getTotalIncome, getTotalExpense } = require('../controllers/TransactionController');
const { ensureAuthentication } = require('../Middlewares/Auth');
const addTransactionValidation = require('../Middlewares/TransactionValidation');

const TransactionRoutes = require('express').Router();

TransactionRoutes.post('/get-transaction' , ensureAuthentication , getTransaction );
TransactionRoutes.post('/add-transaction' , ensureAuthentication , addTransactionValidation, addTransaction );
TransactionRoutes.put('/update-transaction' , ensureAuthentication , updateTransaction );
TransactionRoutes.delete('/delete-transaction' , ensureAuthentication , deleteTransaction );
TransactionRoutes.post('/total-income' , ensureAuthentication , getTotalIncome );
TransactionRoutes.post('/total-expense' , ensureAuthentication , getTotalExpense );


module.exports = TransactionRoutes;