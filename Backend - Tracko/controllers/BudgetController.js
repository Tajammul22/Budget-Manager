const BudgetModel = require("../Models/Budget");


exports.addBudget = async (req,res,next) => {
    
    try {
       
        const {userid , title , limit , spent } = req.body;

        const exsistingBudget = await BudgetModel.findOne({userid , title});
        if(exsistingBudget){
             return res.status(400).json({
                success: false,
                message: 'You already have a budget with this title.',
            });
        }
        const budget = new BudgetModel({userid , title , limit , spent});
        await budget.save();

        return res.status(201)
            .json({
                    message : 'Budget Added',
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


exports.getBudget = async (req,res,next) => {
    
    try {
       
        const { userid } = req.body;
        // console.log(userid);

        const allUserBudget = await BudgetModel.find({userid});
        
        return res.status(201)
            .json({
                    message : 'Budget Fetched Successfully',
                    data : allUserBudget,
                    success: true
            });

        
    } catch (error) {
        return res.status(500)
                .json({
                    message : 'something went wrong , please try again later' , error,
                    success: false
                });
    }
}

exports.updateBudget = async (req, res) => {
  try {
    const { budgetId, title, limit, spent } = req.body;

    const updated = await BudgetModel.findByIdAndUpdate(
      budgetId,
      { title, limit, spent },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Budget not found" });
    }

    res.status(200).json({ success: true, message: "Budget updated", data: updated });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: "Title must be unique for this user" });
    }
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

exports.deleteBudget = async (req, res) => {
  try {
    const { budgetId } = req.body;

    const deleted = await BudgetModel.findByIdAndDelete(budgetId);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Budget not found" });
    }

    res.status(200).json({ success: true, message: "Budget deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};