import logo from '../assets/logo.png'
import dp from '../assets/dp.png'
import { FaRegHeart } from "react-icons/fa6";
import {useDispatch, useSelector} from 'react-redux'
import axios from 'axios'
import {serverUrl} from '../App'
import { toast } from 'react-toastify'
import { setUserData } from '../redux/userSlice';
import OtherUser from './OtherUser';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Notifications from '../pages/Notifications';


function LeftHome() {
    //user data
    const {userData, suggestedUsers} = useSelector(state=>state.user)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const {notificationData} =useSelector(state=>state.user) 
    const [showNotification,setShowNotification] = useState(false)

    //for logout
    const handleLogOut= async () =>{
        try {
            const result = await axios.get(`${serverUrl}/api/auth/signout`,{withCredentials:true})
             toast.success("Logged out successfully!", {
                position: "top-center",
                autoClose: 2000,
            })
          setTimeout(() => {
              dispatch(setUserData(null))
            
          }, 1000);
        } catch (error) {
             toast.error("Failed to log out. Try again.", {
                position: "top-center",
                autoClose: 2000,
            })
            console.log(error);
            
        }
    }


  return (
    <div className={`w-[25%] hidden lg:block h-[100vh] bg-[#1a1f23] border-r-2 
       border-gray-900 ${showNotification ? "overflow-hidden" : "overflow-auto"}`}>

        {/* logo and the image */}
        <div className='w-full h-[100px] flex items-center justify-between p-[20px]'>
            <img src={logo} alt="logo" className='w-[80px]'/>
            {/* notification dot */}
            <div className='relative cursor-pointer' onClick={()=>setShowNotification(prev=>!prev)}>
             <FaRegHeart  className='text-[white] w-[25px] h-[25px]'/>
             {notificationData?.length > 0 && notificationData.some((noti)=>noti.isRead===false) && 
                (<div className='w-[10px] h-[10px] bg-blue-400 rounded-full absolute top-0 right-[-5px]'></div>)
             }
            </div>
        </div>


{!showNotification &&
  <>
   {/* profile image and name */}
        <div className='flex items-center w-full justify-between gap-[10px] px-[10px] border-b-2 border-b-gray-400 py-[10px]'>
            <div className='flex items-center gap-[10px]'>
                  {/* for profile */}
                  <div className='w-[70px] h-[70px] border-2 border-[black] rounded-full cursor-pointer overflow-hidden'>
                <img src={userData.profileImage || dp} alt="db" className='w-full object-cover' />
                  </div>
                  {/* for the username */}
                  <div >
                <div className='text-[18px] text-white font-semibold'>{userData.userName}</div>
                <div className='text-[15px] text-gray-400 font-semibold'>{userData.name}</div>
             </div>
        </div>

{/* this is for logout */}
            <div 
            className='text-blue-500 font-semibold cursor-pointer'
            onClick={handleLogOut}
            >logout</div>

        </div>

        {/* suggested user */}
        <div className='w-full flex flex-col gap-[20px] p-[20px]'>
            <h1 className='text-[white] text-[19px] '>Suggested users</h1>
           {suggestedUsers && suggestedUsers.slice(0,5).map((user,index)=>(
                <OtherUser key={index} user={user}/>
           ))}
        </div>

  </>
}

{showNotification && 
  <Notifications />
}
       

       {/* last closing div */}
    </div>
  )
}

export default LeftHome
