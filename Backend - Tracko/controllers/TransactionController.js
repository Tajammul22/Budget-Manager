const BudgetModel = require("../Models/Budget");
const TransactionModel = require("../Models/Transaction");
const mongoose = require("mongoose");

exports.getTransaction = async (req, res, next) => {
  try {
    const { userid } = req.body;

    const allUserTransaction = await TransactionModel.find({ userid });

    return res.status(201).json({
      message: "Transaction Fetched Successfully",
      data: allUserTransaction,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "something went wrong , please try again later",
      error,
      success: false,
    });
  }
};

exports.addTransaction = async (req, res, next) => {
  try {
    const { userid, title, type, amount, transactionDate } = req.body;

    const transaction = new TransactionModel({
      userid,
      title,
      type,
      amount,
      transactionDate,
    });
    const finalTransaction = await transaction.save();

    const budgetExists = await BudgetModel.findOne({
      title: { $regex: `^${finalTransaction.title}$`, $options: "i" },
      userid,
    });

    if (budgetExists) {
      await BudgetModel.updateOne(
        {
          title: { $regex: `^${finalTransaction.title}$`, $options: "i" },
          userid,
        },
        { $inc: { spent: finalTransaction.amount } }
      );
    } else {
      await BudgetModel.updateOne(
        { title: "Miscellaneous", userid },
        {
          $inc: {
            spent: finalTransaction.amount,
            limit: finalTransaction.amount,
          },
          $setOnInsert: {
            title: "Miscellaneous",
            userid,
            createdAt: new Date(),
          },
        },
        { upsert: true }
      );
    }

    return res.status(201).json({
      message: "Transaction Added Successfully",
      data: transaction,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "something went wrong , please try again later",
      error,
      success: false,
    });
  }
};

exports.deleteTransaction = async (req, res, next) => {
  try {
    const { transactionId } = req.body;

    const deleted = await TransactionModel.findByIdAndDelete(transactionId);

    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Transaction not found" });
    }

    return res.status(201).json({
      message: "Transaction Deleted Successfully",
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "something went wrong , please try again later",
      error,
      success: false,
    });
  }
};

exports.updateTransaction = async (req, res, next) => {
  try {
    const { transactionId, title, type, amount, transactionDate, userid } =
      req.body;

    // 1️⃣ Find the old transaction
    const oldTransaction = await TransactionModel.findById(transactionId);
    if (!oldTransaction) {
      return res
        .status(404)
        .json({ success: false, message: "Transaction not found" });
    }

    // 2️⃣ Update the transaction
    const updated = await TransactionModel.findByIdAndUpdate(
      transactionId,
      { title, type, amount, transactionDate },
      { new: true, runValidators: true }
    );

    // Calculate difference
    const amountDiff = amount - oldTransaction.amount;

    // 3️⃣ If title changed, remove old amount from old budget
    if (oldTransaction.title.toLowerCase() !== title.toLowerCase()) {
      // Reduce from old budget
      await BudgetModel.updateOne(
        {
          title: { $regex: `^${oldTransaction.title}$`, $options: "i" },
          userid,
        },
        { $inc: { spent: -oldTransaction.amount } }
      );

      // Add to new budget (or Miscellaneous)
      const budgetExists = await BudgetModel.findOne({
        title: { $regex: `^${title}$`, $options: "i" },
        userid,
      });

      if (budgetExists) {
        await BudgetModel.updateOne(
          { title: { $regex: `^${title}$`, $options: "i" }, userid },
          { $inc: { spent: amount } }
        );
      } else {
        await BudgetModel.updateOne(
          { title: "Miscellaneous", userid },
          {
            $inc: { spent: amount, limit: amount },
            $setOnInsert: {
              title: "Miscellaneous",
              userid,
              createdAt: new Date(),
            },
          },
          { upsert: true }
        );
      }
    } else {
      // 4️⃣ If title same, just update by difference
      await BudgetModel.updateOne(
        { title: { $regex: `^${title}$`, $options: "i" }, userid },
        { $inc: { spent: amountDiff } }
      );
    }

    return res.status(200).json({
      message: "Transaction Updated Successfully",
      data: updated,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "something went wrong , please try again later",
      error,
      success: false,
    });
  }
};

exports.getTotalIncome = async (req, res, next) => {
  try {
    const { userid } = req.body;
    console.log(userid);
    const totalIncomeResult = await TransactionModel.aggregate([
      {
        $match: {
          type: "income",
          userid: new mongoose.Types.ObjectId(userid),
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    const totalIncome = totalIncomeResult[0]?.total || 0;

    if (!totalIncomeResult) {
      return res
        .status(404)
        .json({ success: false, message: "Transaction not found" });
    }

    return res.status(201).json({
      message: "Data Fetched",
      data: totalIncome,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "something went wrong , please try again later",
      error,
      success: false,
    });
  }
};

exports.getTotalExpense = async (req, res, next) => {
  try {
    const { userid } = req.body;
    console.log(userid);
    const totalExpenseResult = await TransactionModel.aggregate([
      {
        $match: {
          type: "expense",
          userid: new mongoose.Types.ObjectId(userid),
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    const totalExpense = totalExpenseResult[0]?.total || 0;

    if (!totalExpenseResult) {
      return res
        .status(404)
        .json({ success: false, message: "Transaction not found" });
    }

    return res.status(201).json({
      message: "Data Fetched",
      data: totalExpense,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "something went wrong , please try again later",
      error,
      success: false,
    });
  }
};
