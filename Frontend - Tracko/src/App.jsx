import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route , Navigate  } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Transactions from "./pages/Transactions";
import Budgets from "./pages/Budgets";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import DashboardLayout from "./layouts/DashboardLayout";
import { ToastContainer } from "react-toastify";
import RefreshHandler from "./RefreshHandler";



function App() {

  const [isAuthenticated , setIsAuthenticated] = useState(false);

  const PrivateRoute = ({element}) =>{
    return isAuthenticated ? element : <Navigate to="/login" />
  }

  return (
    <Router>
      <RefreshHandler setIsAuthenticated={setIsAuthenticated} />
      <Routes>
        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

         {/* Protected Dashboard Routes */}
        <Route path="/" element={<PrivateRoute element={<DashboardLayout />} />}>
          <Route index element={<PrivateRoute element={<Dashboard />} />} />
          <Route path="/dashboard" element={<Navigate to="/" replace />} />
          <Route path="/transactions" element={<PrivateRoute element={<Transactions />} />} />
          <Route path="/budgets" element={<PrivateRoute element={<Budgets />} />} />
          <Route path="/reports" element={<PrivateRoute element={<Reports />} />} />
          <Route path="/settings"  element={<PrivateRoute element={<Settings />} />} />
        </Route>
      </Routes>
      <ToastContainer />
    </Router>
  );
}

export default App;
