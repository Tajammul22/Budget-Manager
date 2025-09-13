// AddBudgetModal.jsx
import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useEffect, useState } from 'react';
import { getUserIdFromToken, handleError, handleSuccess } from '../../utils';

export default function AddBudgetModal({ isOpen, closeModal, onSave, editBudget = null }) {
  const userid = getUserIdFromToken();
  const [budgetData, setBudgetData] = useState({
    title: "",
    limit: 0,
    spent: 0,
  });

  useEffect(() => {
    if (editBudget) {
      setBudgetData({
        title: editBudget.title,
        limit: editBudget.limit,
        spent: editBudget.spent,
      });
    } else {
      setBudgetData({ title: "", limit: 0, spent: 0 });
    }
  }, [editBudget, isOpen]);



  const handleChange = (e) => {
    e.preventDefault();
    const {name , value} = e.target;
    const copyBudgetData = {...budgetData};
    copyBudgetData[name] = value;
    setBudgetData(copyBudgetData)
    // console.log(copyBudgetData);
  };

  const handleSubmit = async (e) =>{
    e.preventDefault();
    const url = editBudget 
      ? `http://localhost:3000/budget/update-budget` 
      : `http://localhost:3000/budget/add-budget`;

    const method = editBudget ? "PUT" : "POST";

    const payload = editBudget
      ? { budgetId: editBudget._id, ...budgetData }
      : { userid, ...budgetData };

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'authorization': localStorage.getItem('token'),
      },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    const {message , success , error} = result;
    if(success){
      setBudgetData({
        title : "",
        limit : 0,
        spent : 0
      });
      handleSuccess(message);
      onSave();
    }else if(error){
      const errMessage = error?.details[0].message;
      handleError(errMessage);
    }else if(!success){
      handleError(message)
    }
  }

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={closeModal}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/30" />
        </Transition.Child>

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
            <Dialog.Panel className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
              <Dialog.Title className="text-lg font-semibold text-gray-900">
                Add Budget
              </Dialog.Title>
              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Title</label>
                  <input
                    type="text"
                    name='title'
                    value={budgetData.title}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Limit</label>
                  <input
                    type="number"
                    name='limit'
                    value={budgetData.limit}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Spend</label>
                  <input
                    type="number"
                    name='spent'
                    value={budgetData.spent}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    required
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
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
