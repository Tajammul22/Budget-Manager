import React, { useEffect, useState } from "react";
import AddTransactionModal from "../components/AddTransactionModel";
import { getUserIdFromToken } from "../../utils";
import Swal from "sweetalert2";

const Transactions = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [transaction, setTransaction] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editTransaction, setEditTransaction] = useState(null);

  const userid = getUserIdFromToken();

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const fetchTransaction = async () => {
    const url = "http://localhost:3000/transaction/get-transaction";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: localStorage.getItem("token"),
      },
      body: JSON.stringify({
        userid: userid,
      }),
    });

    const result = await response.json();
    // console.log(result);
    // console.log(result);
    if (result.success) {
      setTransaction([...result.data]);
    } else {
      console.error("Failed to fetch transaction:", result.message);
    }
  };

  const handleDelete = (transactionId) => {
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
        const res = await fetch(
          "http://localhost:3000/transaction/delete-transaction",
          {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
              authorization: localStorage.getItem("token"),
            },
            body: JSON.stringify({ transactionId }),
          }
        );

        const result = await res.json();
        if (result.success) {
          Swal.fire(
            "Deleted!",
            "Your transaction has been deleted.",
            "success"
          );
          fetchTransaction();
        } else {
          Swal.fire("Error!", result.message, "error");
        }
      }
    });
  };

  useEffect(() => {
    fetchTransaction();
    // console.log(transaction);
  }, []);

  const filteredTransactions = transaction.filter((txn) =>
    txn.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Transactions</h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          onClick={openModal}
        >
          + Add Transaction
        </button>
        <AddTransactionModal
          isOpen={isModalOpen}
          closeModal={() => {
            setEditTransaction(null);
            setIsModalOpen(false);
          }}
          onSave={() => {
            setEditTransaction(null);
            setIsModalOpen(false);
            fetchTransaction();
          }}
          editTransaction={editTransaction}
        />
      </div>

      <div className="flex justify-between items-center">
        <input
          type="text"
          placeholder="Search transactions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-xl shadow">
          <thead>
            <tr className="bg-gray-100 text-gray-600 text-left text-sm uppercase">
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Type</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((txn) => (
              <tr key={txn._id} className="border-t hover:bg-gray-50 text-sm">
                <td className="py-3 px-4">{txn.title}</td>
                <td
                  className={`py-3 px-4 font-medium ${
                    txn.type === "income" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {txn.type}
                </td>
                <td className="py-3 px-4">₹{txn.amount.toLocaleString()}</td>
                <td className="py-3 px-4">
                  {new Date(txn.transactionDate)
                    .toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })
                    .replace(/ /g, "-")}
                </td>
                <td className="py-3 px-4 space-x-2">
                  <button className="text-blue-600 hover:underline" onClick={()=>{
                    setEditTransaction(txn);
                    setIsModalOpen(true);
                  }}>
                    Edit
                  </button>
                  <button
                    className="text-red-600 hover:underline"
                    onClick={() => {
                      handleDelete(txn._id);
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredTransactions.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-4 text-gray-400">
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;
