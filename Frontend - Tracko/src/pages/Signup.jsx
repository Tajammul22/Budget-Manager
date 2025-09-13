import React , {useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { handleError, handleSuccess } from "../../utils";

const Signup = () => {

  const navigate = useNavigate();
  const [signupInfo , setSignupInfo] = useState({
    name : "",
    email : "",
    password : "",
    // confirmPassword : ""
  })

  const handleChange = (event)=>{
    const {name , value} = event.target;
    const copySignupInfo = {...signupInfo};
    copySignupInfo[name] = value;
    setSignupInfo(copySignupInfo);
    console.log(copySignupInfo);
  }

  const handleSignup = async (event) =>{
    event.preventDefault();
    console.log('trigger');
    const {name , email , password } = signupInfo;
    console.log(signupInfo);
    if(!name || !email || !password ){
        // console.log('checked')
        return handleError('All Field are required');
    }

    // if(password !== confirmPassword){
    //     return handleError('Password and Confirm Password is not same');
    // }

    try {
      const url = "http://localhost:3000/auth/signup";
      const response = await fetch(url , {
        method : "POST",
        headers:{
          'Content-Type' : 'application/json'
        },
        body: JSON.stringify(signupInfo)
      })
      const result = await response.json();
      const {message , success , error } = result;
      if(success){
        handleSuccess(message);
        setTimeout(()=>{
          navigate('/login');
        },1000);
      }else if(error){
        const details = error?.details[0].message;
        handleError(details);
      }else if(!success){
        handleError(message);
      }
    } catch (error) {
      handleError(error);
    }


  }


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Create Account</h2>
        <form className="space-y-4" onSubmit={handleSignup}>
          <input
            onChange={handleChange}
            type="text"
            name="name"
            placeholder="Full Name"
            value={signupInfo.name}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            onChange={handleChange}
            type="email"
            name="email"
            placeholder="Email"
            value={signupInfo.email}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            onChange={handleChange}
            type="password"
            name="password"
            placeholder="Password"
            value={signupInfo.password}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
           {/* <input
            onChange={handleChange}
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={signupInfo.confirmPassword}                    
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          /> */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            
          >
            Sign Up
          </button>
        </form>
        <p className="text-sm mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
