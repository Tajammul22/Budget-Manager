// AddTransactionModal.jsx
import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState, useEffect } from "react";
import { getUserIdFromToken, handleError, handleSuccess } from "../../utils";

export default function AddTransactionModal({
  isOpen,
  closeModal,
  onSave,
  editTransaction = null,
}) {
  const [transaction, setTransaction] = useState({
    title: "",
    type: "",
    amount: 0,
    transactionDate: "",
  });

  useEffect(() => {
    if (editTransaction) {
      const formattedDate = editTransaction.transactionDate
        ? new Date(editTransaction.transactionDate).toISOString().split("T")[0]
        : "";

      setTransaction({
        title: editTransaction.title,
        type: editTransaction.type,
        amount: editTransaction.amount,
        transactionDate: formattedDate,
      });
    } else {
      setTransaction({ title: "", type: "", amount: 0, transactionDate: "" });
    }
  }, [editTransaction, isOpen]);

  const userid = getUserIdFromToken();

  const handleChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    const copyTransactionData = { ...transaction };
    copyTransactionData[name] = value;
    setTransaction(copyTransactionData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editTransaction
      ? "http://localhost:3000/transaction/update-transaction"
      : "http://localhost:3000/transaction/add-transaction";

    const method = editTransaction ? "PUT" : "POST";

    const payload = editTransaction
      ? { transactionId: editTransaction._id, ...transaction }
      : { userid, ...transaction };

    const res = await fetch(url, {
      method: method,
      headers: {
        "Content-type": "application/json",
        authorization: localStorage.getItem("token"),
      },
      body: JSON.stringify(payload),
    });

    const result = await res.json();
    const { message, success, error } = result;

    console.log(result);
    if (success) {
      setTransaction({
        title: "",
        type: "",
        amount: 0,
        transactionDate: "",
      });
      handleSuccess(message);
      onSave();
    } else if (error) {
      const errMessage = error?.details[0].message;
      handleError(errMessage);
    } else if (!success) {
      handleError(message);
    }
  };

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={closeModal}>
        {/* Overlay */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
        </Transition.Child>

        {/* Modal content */}
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-90"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-90"
          >
            <Dialog.Panel className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
              <Dialog.Title className="text-xl font-semibold text-gray-900 mb-2">
                Add Transaction
              </Dialog.Title>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Title */}
                <div>
                  <label
                    htmlFor="title"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Title
                  </label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    onChange={handleChange}
                    value={transaction.title}
                    className="mt-1 w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    required
                  />
                </div>

                {/* Type */}
                <div>
                  <label
                    htmlFor="type"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Type
                  </label>
                  <select
                    id="type"
                    name="type"
                    onChange={handleChange}
                    value={transaction.type}
                    className="mt-1 w-full rounded-md border border-gray-300 bg-white shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>

                {/* Amount */}
                <div>
                  <label
                    htmlFor="amount"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Amount
                  </label>
                  <input
                    id="amount"
                    name="amount"
                    type="number"
                    min="0"
                    step="any"
                    onChange={handleChange}
                    value={transaction.amount}
                    className="mt-1 w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    required
                  />
                </div>

                {/* Transaction Date */}
                <div>
                  <label
                    htmlFor="transactionDate"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Transaction Date
                  </label>
                  <input
                    id="transactionDate"
                    name="transactionDate"
                    type="date"
                    onChange={handleChange}
                    value={transaction.transactionDate}
                    className="mt-1 w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    required
                  />
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition"
                  >
                    Save
                  </button>
                </div>
              </form>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
