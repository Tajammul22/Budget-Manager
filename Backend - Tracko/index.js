const http = require('http');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const authRoute = require('./Routes/authRoutes');
const BudgetRoute = require('./Routes/BudgetRoutes');
const TransactionRoutes = require('./Routes/TransactionRoutes');

require('dotenv').config();
require('./Models/db');

const app = express();

app.get('/ping', (req,res,next)=>{
    res.send('PONG');
});

app.use(bodyParser.json());
app.use(cors());
app.use('/auth' , authRoute);
app.use('/budget' , BudgetRoute);
app.use('/transaction' , TransactionRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT , ()=>{
    console.log(`server is started on http://localhost:${PORT}`);
});