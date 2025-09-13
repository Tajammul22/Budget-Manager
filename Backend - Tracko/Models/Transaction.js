const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TransactionSchema = new Schema({
  userid: {
    type: Schema.Types.ObjectId,
    ref: 'users',
    required: true
  },
  title :{
    type: String,
    required : true,
  },
  type: {
    type: String,
    enum: ['income', 'expense'],
    required: true
  },
  amount : {
    type: Number,
    required : true
  },
  transactionDate : {
    type: Date,
    require : true
  }

});

const TransactionModel = mongoose.model('transaction', TransactionSchema);
module.exports = TransactionModel;
