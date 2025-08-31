import React, { useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import validator from "validator";
import ClipLoader from "react-spinners/ClipLoader"


function ForgotPassword() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // handling the steps
  const handleStep1= async ()=>{
        if (!formData.email) {
          toast.error("Please enter your email");
          return;
        }
        if (!validator.isEmail(formData.email)) {
          toast.error("Invalid email format");
          return;
       }

    try {
      setLoading(true);
      await axios.post(
        'http://localhost:8000/api/auth/sendOtp',
        {email: formData.email},
        {withCredentials:true})
      toast.success("OTP sent successfully")        //this is for the toast
      setStep(2);  
    } catch (error) {
      toast.error(error.response?.data?.message || "Error sending OTP");
    }
    finally{
      setLoading(false)
    }
  }

  const handleStep2= async ()=>{
    try {
         setLoading(true);
        //  const result =
       await axios.post(
        'http://localhost:8000/api/auth/verifyOtp',
        {email: formData.email,otp:formData.otp},
        {withCredentials:true})
      // console.log(result.data);
      toast.success("OTP verified successfully");
      setStep(3);
    } catch (error) {
       toast.error(error.response?.data?.message || "Invalid OTP");
    }finally{
      setLoading(false)
    }
  }

  const handleStep3= async ()=>{
    try {
         if (formData.newPassword !== formData.confirmPassword) {
         toast.error("Passwords do not match");
          return;
        }

        setLoading(true)
      // const result = 
      await axios.post(
        'http://localhost:8000/api/auth/resetPassword',
        {email: formData.email,password:formData.newPassword},
        {withCredentials:true})
      // console.log(result.data);
       toast.success("Password reset successfully");
    setTimeout(() => {
      navigate("/signin");
    }, 2000); 
      
    } catch (error) {
       toast.error(error.response?.data?.message || "Error resetting password");
    }
    finally{
      setLoading(false)
    }
  }
  

  // Track input focus
  const [inputClicked, setInputClicked] = useState({
    email: false,
    otp: false,
    newPassword: false,
    confirmPassword: false,
  });

  // Form state
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Handle input change
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  // Handle focus
  const handleFocus = (field) => {
    setInputClicked((prev) => ({ ...prev, [field]: true }));
  };

  // Handle blur
  const handleBlur = (field) => {
    if (!formData[field]) {
      setInputClicked((prev) => ({ ...prev, [field]: false }));
    }
  };

  return (
    <div className="w-full h-screen bg-gradient-to-b from-[#fdfeff] to-[#1a1f23] flex flex-col justify-center items-center">
      {/* Step 1 */}
      {step === 1 && (
        <div className="w-[90%] max-w-[500px] h-[500px] bg-white rounded-2xl flex justify-center items-center flex-col border-[#1a1f23] p-6">
          <h2 className="text-[30px] font-semibold mb-6">Forgot Password</h2>

          {/* Email Input */}
          <div
            className="relative flex items-center w-[90%] h-[50px] rounded-2xl border-2 border-black mt-6"
            onClick={() => setInputClicked({ ...inputClicked, email: true })}
          >
            <label
              htmlFor="email"
              className={`absolute left-[20px] px-[5px] bg-[white] text-[15px] text-gray-700 transition-all duration-300 ease-in-out 
                ${inputClicked.email ? "top-[-12px] text-[13px]" : "top-1/2 -translate-y-1/2"}`}
            >
              Enter your email
            </label>
            <input
              type="email"
              id="email"
              className="w-full h-full rounded-2xl px-[20px] outline-none"
              value={formData.email}
              onChange={handleChange}
              onFocus={() => handleFocus("email")}
              onBlur={() => handleBlur("email")}
              required
            />
          </div>

          <button
            type="button"
            onClick={handleStep1}
             className={`w-[90%] mt-[20px] bg-gradient-to-r from-black to-gray-800 
             text-white py-3 text-lg font-semibold 
             hover:from-gray-800 hover:to-black transition-all duration-300 shadow-md cursor-pointer rounded-4xl
             ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
             {loading ? (
              <ClipLoader color="#fff" size={24} />
            ) : (
              "Send OTP"
            )}
          </button>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="w-[90%] max-w-[500px] h-[500px] bg-white rounded-2xl flex justify-center items-center flex-col border-[#1a1f23] p-6">
          <h2 className="text-[30px] font-semibold mb-6">Enter OTP</h2>

          {/* OTP Input */}
          <div
            className="relative flex items-center w-[90%] h-[50px] rounded-2xl border-2 border-black mt-6"
            onClick={() => setInputClicked({ ...inputClicked, otp: true })}
          >
            <label
              htmlFor="otp"
              className={`absolute left-[20px] px-[5px] bg-white text-[15px] text-gray-700 transition-all duration-300 ease-in-out 
                ${inputClicked.otp ? "top-[-12px] text-[13px]" : "top-1/2 -translate-y-1/2"}`}
            >
              Enter the OTP
            </label>
            <input
              type="text"
              id="otp"
              className="w-full h-full rounded-2xl px-[20px] outline-none"
              value={formData.otp}
              onChange={handleChange}
              onFocus={() => handleFocus("otp")}
              onBlur={() => handleBlur("otp")}
              required
            />
          </div>

          <button
            type="button"
             onClick={handleStep2}
           className={`w-[90%] mt-[20px] bg-gradient-to-r from-black to-gray-800 
             text-white py-3 text-lg font-semibold 
             hover:from-gray-800 hover:to-black transition-all duration-300 shadow-md cursor-pointer rounded-4xl
             ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <ClipLoader color="#fff" size={24} />
            ) : (
              "Verify OTP"
            )}
          </button>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="w-[90%] max-w-[500px] h-[500px] bg-white rounded-2xl flex justify-center items-center flex-col border-[#1a1f23] p-6">
          <h2 className="text-[30px] font-semibold mb-6">Reset Password</h2>

          {/* New Password */}
          <div
            className="relative flex items-center w-[90%] h-[50px] rounded-2xl border-2 border-black mt-4"
            onClick={() => setInputClicked({ ...inputClicked, newPassword: true })}
          >
            <label
              htmlFor="newPassword"
              className={`absolute left-[20px] px-[5px] bg-white text-[15px] text-gray-700 transition-all duration-300 ease-in-out 
                ${inputClicked.newPassword ? "top-[-12px] text-[13px]" : "top-1/2 -translate-y-1/2"}`}
            >
              New Password
            </label>
            <input
              type="password"
              id="newPassword"
              className="w-full h-full rounded-2xl px-[20px] outline-none"
              value={formData.newPassword}
              onChange={handleChange}
              onFocus={() => handleFocus("newPassword")}
              onBlur={() => handleBlur("newPassword")}
              required
            />
          </div>

          {/* Confirm Password */}
          <div
            className="relative flex items-center w-[90%] h-[50px] rounded-2xl border-2 border-black mt-4"
            onClick={() => setInputClicked({ ...inputClicked, confirmPassword: true })}
          >
            <label
              htmlFor="confirmPassword"
              className={`absolute left-[20px] px-[5px] bg-white text-[15px] text-gray-700 transition-all duration-300 ease-in-out 
                ${inputClicked.confirmPassword ? "top-[-12px] text-[13px]" : "top-1/2 -translate-y-1/2"}`}
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              className="w-full h-full rounded-2xl px-[20px] outline-none"
              value={formData.confirmPassword}
              onChange={handleChange}
              onFocus={() => handleFocus("confirmPassword")}
              onBlur={() => handleBlur("confirmPassword")}
              required
            />
          </div>

          <button
            type="button"
            className={`w-[90%] mt-[20px] bg-gradient-to-r from-black to-gray-800 
             text-white py-3 text-lg font-semibold 
             hover:from-gray-800 hover:to-black transition-all duration-300 shadow-md cursor-pointer rounded-4xl
             ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              onClick={handleStep3}
          >
            {loading ? (
              <ClipLoader color="#fff" size={24} />
            ) : (
              "Reset Password"
            )}
          </button>
          
        </div>
        
      )}
      <ToastContainer autoClose={2000} theme="colored" />
    </div>
  );
}

export default ForgotPassword;
