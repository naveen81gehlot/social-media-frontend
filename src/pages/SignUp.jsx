import React, { useState } from "react";
import Six from "../assets/six.png";
import Logo from "../assets/logo.png"
import { FaRegEye } from "react-icons/fa";
import { IoMdEyeOff } from "react-icons/io";
import axios from 'axios'
 import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from "react-router-dom";
import {useDispatch} from 'react-redux'
import { setUserData } from "../redux/userSlice";
import { serverUrl } from "../App";



function SignUp() {

    // for floating the lable
     const [inputClicked, setInputClicked]=useState({
        name:false,
        userName:false,
        email:false,
        password:false
     })

     //for eyes on the password
     const [showPassword, setShowPassword]=useState(false)

     //for navigating the page
     const navigate=useNavigate()
     //for dispatch
     const dispatch=useDispatch()  //fro using the reducer

     //this is for the floating lable
     const [formData, setFormData] = useState({
       name: "",
       userName: "",
       email: "",
       password: "",
     });
     const handleFocus = (field) => {
       setInputClicked({ ...inputClicked, [field]: true });
     };
    const handleBlur = (field) => {
        if (formData[field].trim() === "") {
        setInputClicked({ ...inputClicked, [field]: false });
        }
     };
    const handleChange = (e) => {
  const { id, value } = e.target;

  // formData update
  setFormData((prev) => ({
    ...prev,
    [id]: value
  }));

  // label float ka control
  setInputClicked((prev) => ({
    ...prev,
    [id]: value.trim() !== ""
  }));
    };

   //handle the signup 
    const handleSignUp = async ()=>{
      const { name, email, userName, password } = formData;
       if (!name || !email || !userName || !password) {
    toast.warn("Please fill in all fields", { position: "top-center" });
    return;
  }
      try {
        const result = await axios.post(`${serverUrl}/api/auth/signup`,
          {name,email,userName,password},{withCredentials:true})
          

    setFormData({
      name: "",
      userName: "",
      email: "",
      password: "",
    });

    setInputClicked({
      name: false,
      userName: false,
      email: false,
      password: false
    });
        // dispatch(setUserData(result.data))
           toast.success("Signup successful!", { position: "top-center" });
      // change karne ke bad
        setTimeout(() => {
            navigate("/signin");
        }, 1000);
      } catch (error) {
       if (error.response?.data?.message) {
      toast.error(`${error.response.data.message}`, { position: "top-center" });
    } else {
      toast.error("Something went wrong. Try again!", { position: "top-center" });
    }
      }
    }
// from-[#fdfeff] to-[#e297deb9]

//#ff00f2b9
  return (
    <div className="w-full h-screen bg-gradient-to-b from-[#fdfeff] to-[#1a1f23]
     flex flex-col justify-center items-center text-white">

{/* this is the signup box*=======================================================================================*/}
      <div
        className="w-[90%] lg:max-w-[60%] h-[600px] bg-white rounded-2xl flex justify-center items-center
        overflow-hidden border-2 border-[#1a1f23]"
      >
{/* this div is for inoput box */}
        <div className="w-full lg:w-[50%] h-full bg-white flex flex-col items-center gap-[20px] text-black">
          {/* for image */}
             <div className="flex gap-[10px] items-center text-[20px] font-semibold mt-[40px]">
                  <span>Sign up to</span>
                  <img src={Six} alt="vype-logo" className="w-[70px]" />
             </div>

{/* this is for the input boxes */}
            <div className="relative flex items-center justify-start  w-[90%] h-[50px] rounded-2xl
             mt-[30px] border-2 border-black" onClick={()=>{setInputClicked({...inputClicked,name:true})}} 
             >
{/* name */}
            <label
            htmlFor="name"
            className={`text-gray-700 absolute left-[20px] p-[5px] bg-white text-[15px] transition-all duration-300
              ease-in-out ${inputClicked.name ? "top-[-15px] translate-y-0" : "top-1/2 -translate-y-1/2"}`}
            >
              Enter your name
            </label>

            <input type="text" id="name" className="w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border=0" required  
              value={formData.name}
              onChange={handleChange}
              onFocus={() => handleFocus("name")}
              onBlur={() => handleBlur("name")}
           />
          </div>
{/* userName */}
         <div className="relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl
            border-2 border-black" onClick={()=>{setInputClicked({...inputClicked,userName:true})}} >
            <label
             htmlFor="userName"
             className={`text-gray-700 absolute left-[20px] p-[5px] bg-white text-[15px] transition-all duration-300
             ease-in-out ${inputClicked.userName ? "top-[-15px] translate-y-0" : "top-1/2 -translate-y-1/2"}`}
            >
              Enter userName
            </label>

            <input type="text" id="userName" className="w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border=0 " required
              value={formData.userName}
              onChange={handleChange}
              onFocus={() => handleFocus("userName")}
              onBlur={() => handleBlur("userName")}/>
          </div>
{/* email */}
          <div className="relative flex items-center justify-start  w-[90%] h-[50px] rounded-2xl
            border-2 border-black" onClick={()=>{setInputClicked({...inputClicked,email:true})}} >
            <label
              htmlFor="email"
              className={`text-gray-700 absolute left-[20px] p-[5px] bg-white text-[15px] transition-all duration-300 
              ease-in-out ${inputClicked.email ? "top-[-15px] translate-y-0" : "top-1/2 -translate-y-1/2"}`}
            >
              Enter your email
            </label>
            <input type="email" id="email" className="w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border=0" required
              value={formData.email}
              onChange={handleChange}
              onFocus={() => handleFocus("email")}
              onBlur={() => handleBlur("email")}/>
          </div>
{/* password */}
          <div className="relative flex items-center justify-start  w-[90%] h-[50px] rounded-2xl
            border-2 border-black" onClick={()=>{setInputClicked({...inputClicked,password:true})}} >
            <label
              htmlFor="password"
              className={`text-gray-700 absolute left-[20px] p-[5px] bg-white text-[15px] transition-all duration-300 
              ease-in-out ${inputClicked.password ? "top-[-15px] translate-y-0" : "top-1/2 -translate-y-1/2"}`}
            >
            Enter password
            </label>
            <input type={showPassword ? "text" :"password"} id="password" 
              className="w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border=0" required
              value={formData.password}
              onChange={handleChange}
              onFocus={() => handleFocus("password")}
              onBlur={() => handleBlur("password")}/>
              {!showPassword ?  <FaRegEye className="absolute cursor-pointer right-[20px] w-[25px] h-[25px] "
               onClick={() => setShowPassword(true)}
              /> :<IoMdEyeOff className="absolute cursor-pointer right-[20px] w-[25px] h-[25px] "
               onClick={() => setShowPassword(false)}/>}
             </div>

            <button type="button"
             className="w-[90%] mt-[10px] bg-gradient-to-r from-black to-gray-800 
             text-white py-3 text-lg font-semibold 
             hover:from-gray-800 hover:to-black transition-all duration-300 shadow-md cursor-pointer rounded-4xl"
           onClick={handleSignUp}
           >           
           Sign Up
          </button>
                <p className="mt-4 text-[20px] text-gray-800 cursor-pointer" onClick={()=>navigate("/signin")}>
                 Already have an account?{" "}
                 <span className="text-black font-semibold hover:underline cursor-pointer">
                 Sign In
                </span>
                </p>
        </div> 

{/* ===================================================================================================================================================================== */}
        {/* this is for the image and the logos */}
        <div
          className="md:w-[50%] h-full hidden lg:flex
            justify-center items-center bg-gradient-to-b from-[#fdfeff] to-[#1a1f23] flex-col gap-[10px] text-white text-[16px] 
            font-semibold rounded-l-[30px] shadow-2xl shadow-black"
        >
          <img src={Logo} alt="logo" />
          <p >Not Just A Platform ,It's Vybe</p>
        </div>
      </div>
      {/* ToastContainer ko yaha render karo */}
      <ToastContainer autoClose={2000} theme="colored" />
    
    </div>
  );
}

export default SignUp;
