import React , {useEffect, useState} from "react";
import userimg from "../assets/user.png"
import { useNavigate } from "react-router-dom";
import { handleSuccess } from "../../utils";

const Navbar = () => {
  const [username , setUsername] = useState('');

  const navigate = useNavigate();
  
  useEffect(()=>{
    setUsername(localStorage.getItem('loggedInUser'));
  },[])

  const handleClick = ()=>{
    localStorage.removeItem('token');
    localStorage.removeItem('loggedInUser');
    handleSuccess('Byy');
    setTimeout(()=>{
      navigate('/login');
    },1000);
  }

  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <div className="flex items-center space-x-3">
        <img
          src={userimg}
          alt="User"
          className="w-8 h-8 rounded-full object-cover"
        />
        <span className="text-sm font-medium">Hello, {username}</span>
        <button onClick={handleClick}>Logout</button>
      </div>
    </div>
  );
};

export default Navbar;
