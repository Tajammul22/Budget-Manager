import React from "react";

const Settings = () => {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Settings</h1>

      {/* Profile Settings */}
      <div className="bg-white rounded shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-700">Profile Info</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="border p-2 rounded w-full"
          />
          <input
            type="email"
            placeholder="Email"
            className="border p-2 rounded w-full"
          />
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Save Profile
        </button>
      </div>

      {/* Preferences */}
      <div className="bg-white rounded shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-700">Preferences</h2>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Dark Mode</span>
          <label className="inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:bg-blue-600 transition-all"></div>
          </label>
        </div>
      </div>

      {/* Change Password */}
      <div className="bg-white rounded shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-700">Change Password</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="password"
            placeholder="Current Password"
            className="border p-2 rounded w-full"
          />
          <input
            type="password"
            placeholder="New Password"
            className="border p-2 rounded w-full"
          />
          <input
            type="password"
            placeholder="Confirm New Password"
            className="border p-2 rounded w-full md:col-span-2"
          />
        </div>
        <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
          Update Password
        </button>
      </div>
    </div>
  );
};

export default Settings;
