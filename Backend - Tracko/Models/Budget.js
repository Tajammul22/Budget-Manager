const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BudgetSchema = new Schema({
  userid: {
    type: Schema.Types.ObjectId,
    ref: 'users',
    required: true
  },
  title: {
    type: String,
    required: true,
  },
  spent: {
    type: Number,
    default: 0,
  },
  limit: {
    type: Number,
    required: true,
  }
});

// Unique title per user
BudgetSchema.index({ userid: 1, title: 1 }, { unique: true });

const BudgetModel = mongoose.model('budget', BudgetSchema);
module.exports = BudgetModel;
