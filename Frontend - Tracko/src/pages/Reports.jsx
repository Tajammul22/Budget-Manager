import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { useEffect } from "react";
import { useState } from "react";
import {
  fetchTransaction,
  getTotalExpense,
  getTotalIncome,
} from "../services/dashboardService";
import { getUserIdFromToken } from "../../utils";

const COLORS = ["#34D399", "#F87171"]; // green (income), red (expense)

const summary = {
  income: 25000,
  expense: 18000,
  balance: 7000,
};



const monthlyData = [
  { month: "Jan", income: 20000, expense: 15000 },
  { month: "Feb", income: 25000, expense: 18000 },
  { month: "Mar", income: 22000, expense: 19000 },
  { month: "Apr", income: 28000, expense: 17000 },
  { month: "May", income: 26000, expense: 21000 },
];

const Reports = () => {

  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  const [balance, setBalance] = useState(0);
  const userid = getUserIdFromToken();
  

  useEffect(() => {
    const fetchData = async () => {
      const income = await getTotalIncome(userid);
      const expense = await getTotalExpense(userid);
      
      setIncome(income);
      setExpense(expense);
      setBalance(income - expense);
    };

    if (userid) {
      fetchData();
    }
  }, [userid]);

  const pieData = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];


  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Reports</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-green-100 p-4 rounded-lg">
          <h2 className="text-lg font-semibold text-green-700">Total Income</h2>
          <p className="text-xl font-bold text-green-800">₹{income}</p>
        </div>
        <div className="bg-red-100 p-4 rounded-lg">
          <h2 className="text-lg font-semibold text-red-700">Total Expenses</h2>
          <p className="text-xl font-bold text-red-800">₹{expense}</p>
        </div>
        <div className="bg-blue-100 p-4 rounded-lg">
          <h2 className="text-lg font-semibold text-blue-700">Balance</h2>
          <p className="text-xl font-bold text-blue-800">₹{balance}</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="text-lg font-semibold mb-2">Income vs Expenses</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="text-lg font-semibold mb-2">Monthly Trends</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="income" stroke="#34D399" strokeWidth={2} />
              <Line type="monotone" dataKey="expense" stroke="#F87171" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Reports;
