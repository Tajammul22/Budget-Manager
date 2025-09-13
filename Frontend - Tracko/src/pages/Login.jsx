import React , {useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { handleError, handleSuccess } from "../../utils";

const Login = () => {

  const navigate = useNavigate();
  const [loginInfo , setLoginInfo] = useState({
    email : "",
    password : "",
  })

  const handleChange = (event)=>{
    const {name , value} = event.target;
    const copyLoginInfo = {...loginInfo};
    copyLoginInfo[name] = value;
    setLoginInfo(copyLoginInfo);
    // console.log(copyLoginInfo);
  }

  const handleLogin = async (event) =>{
    event.preventDefault();
    // console.log('trigger');
    const {email , password } = loginInfo;
    // console.log(loginInfo);
    if(!email || !password ){
        // console.log('checked')
        return handleError('All Field are required');
    }

    // if(password !== confirmPassword){
    //     return handleError('Password and Confirm Password is not same');
    // }

    try {
      const url = "http://localhost:3000/auth/login";
      const response = await fetch(url , {
        method : "POST",
        headers:{
          'Content-Type' : 'application/json'
        },
        body: JSON.stringify(loginInfo)
      })
      const result = await response.json();
      const {message , success , jwtToken , name , error } = result;
      if(success){
        handleSuccess(message);
        setTimeout(()=>{
          localStorage.setItem('token' , jwtToken);
          localStorage.setItem('loggedInUser' , name);
          navigate('/dashboard');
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
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <form className="space-y-4" onSubmit={handleLogin}>
          
          <input
            onChange={handleChange}
            type="email"
            name="email"
            placeholder="Email"
            value={loginInfo.email}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            onChange={handleChange}
            type="password"
            name="password"
            placeholder="Password"
            value={loginInfo.password}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
           {/* <input
            onChange={handleChange}
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={loginInfo.confirmPassword}                    
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          /> */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            
          >
            Login
          </button>
        </form>
        <p className="text-sm mt-4 text-center">
          Don't have account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
