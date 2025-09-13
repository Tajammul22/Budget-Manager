import React, { useEffect, useState } from "react";
import AddBudgetModal from "../components/AddBudgetModel";
import { getUserIdFromToken, handleSuccess } from "../../utils";
import Swal from "sweetalert2";

const Budgets = () => {
  const [budgets, setBudgets] = useState([]);
  const [editBudget, setEditBudget] = useState(null);

  const userid = getUserIdFromToken();
  // console.log(userid);

  const fetchBudget = async () => {
    const url = "http://localhost:3000/budget/get-budget";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("token"),
      },
      body: JSON.stringify({
        userid: userid,
      }),
    });

    const result = await response.json();
    
    if (result.success) {
      setBudgets([...result.data]);
    } else {
      console.error("Failed to fetch budgets:", result.message);
    }
  };

  const handleDelete = (budgetId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to delete this budget?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await fetch("http://localhost:3000/budget/delete-budget", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            authorization: localStorage.getItem("token"),
          },
          body: JSON.stringify({ budgetId }),
        });

        const result = await res.json();
        if (result.success) {
          Swal.fire("Deleted!", "Your budget has been deleted.", "success");
          fetchBudget();
        } else {
          Swal.fire("Error!", result.message, "error");
        }
      }
    });
  };

  useEffect(() => {
    fetchBudget();
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Budgets</h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={openModal}
        >
          + Add Budget
        </button>
        <AddBudgetModal
          isOpen={isModalOpen}
          closeModal={() => {
            setEditBudget(null);
            setIsModalOpen(false);
          }}
          onSave={() => {
            fetchBudget();
            setEditBudget(null);
            setIsModalOpen(false);
          }}
          editBudget={editBudget}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.map((budget) => {
          const remaining = budget.limit - budget.spent;
          const percentSpent = Math.min(
            Math.round((budget.spent / budget.limit) * 100),
            100
          );

          return (
            <div
              key={budget._id}
              className="bg-white rounded-xl shadow p-5 space-y-3 border"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">{budget.title}</h2>
                <span
                  className={`text-sm px-2 py-1 rounded ${
                    remaining < 0
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  ₹{remaining.toLocaleString()} left
                </span>
              </div>

              <div className="text-sm text-gray-500">
                {budget.note || "This is fot tesing"}
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${
                    percentSpent >= 100 ? "bg-red-500" : "bg-blue-500"
                  }`}
                  style={{ width: `${percentSpent}%` }}
                ></div>
              </div>

              <div className="flex justify-between text-sm font-medium">
                <span>Spent: ₹{budget.spent.toLocaleString()}</span>
                <span>Limit: ₹{budget.limit.toLocaleString()}</span>
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  className="text-blue-600 hover:underline text-sm"
                  onClick={() => {
                    setEditBudget(budget);
                    setIsModalOpen(true);
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="text-red-600 hover:underline text-sm"
                  onClick={() => {
                    handleDelete(budget._id);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Budgets;
