import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import {
  fetchTransaction,
  getTotalExpense,
  getTotalIncome,
} from "../services/dashboardService";
import { getUserIdFromToken } from "../../utils";

const Dashboard = () => {
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  const [balance, setBalance] = useState(0);
  const [transaction, setTransaction] = useState([]);
  const userid = getUserIdFromToken();

  useEffect(() => {
    const fetchData = async () => {
      const income = await getTotalIncome(userid);
      const expense = await getTotalExpense(userid);
      const trn = await fetchTransaction(userid);
      
      setIncome(income);
      setExpense(expense);
      setBalance(income - expense);
      setTransaction([...trn]);
      
    };

    if (userid) {
      fetchData();
    }
  }, [userid]);

  const filteredTransactions = transaction
  .slice() 
  .sort((a, b) => new Date(b.transactionDate) - new Date(a.transactionDate))
  .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-600">Total Income</h3>
          <p className="text-2xl font-bold text-green-600">₹{income}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-600">Total Expenses</h3>
          <p className="text-2xl font-bold text-red-600">₹{expense}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-600">Balance</h3>
          <p className="text-2xl font-bold text-blue-600">₹{balance}</p>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="bg-white p-6 rounded-xl shadow h-64">
        <h3 className="text-lg font-semibold mb-4">Expense by Category</h3>
        <div className="flex items-center justify-center h-full text-gray-400">
          Chart Coming Soon...
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
        <ul className="space-y-3">
          {filteredTransactions.map((tran) => (
            <li key={tran._id} className="flex justify-between">
              <span>{tran.title}</span>
              <span className={tran.type === 'expense' ? 'text-red-600' : 'text-green-600'}>
                {tran.type === "expense" ? '-'+tran.amount : '+'+tran.amount}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
