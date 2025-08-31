import React, { useEffect } from 'react'
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import NotificationCard from '../components/NotificationCard';
import axios from 'axios'
import {serverUrl} from '../App'
import { setNotificationData } from '../redux/userSlice';

function Notifications() {
  const navigate=useNavigate()
  const {notificationData} = useSelector(state=>state.user)
  const dispatch= useDispatch()
  const ids = notificationData.map((n)=>n._id)

//   marks as read notification
const markAsRead = async ()=>{
    try {
        const result = await axios.post(`${serverUrl}/api/user/markAsRead`,{notificationId:ids},{withCredentials:true})
    } catch (error) {
        console.log(error);
        
    }
}

 //for fetch all the post 
    const fetchNotification = async()=>{
        try {
            const result= await axios.get(`${serverUrl}/api/user/getAllNotification`,{withCredentials:true})
            dispatch(setNotificationData(result.data))
        } catch (error) {
            console.log(error);
        }
       
    }


useEffect(()=>{
    markAsRead()
    fetchNotification()
},[])

  return (
    <div className='w-full h-[100vh] bg-[#1a1f23] overflow-auto'>
                {/* back button */}
                <div  className='w-full h-[80px] flex items-center gap-[20px] px-[20px] lg:hidden'>
                 <IoMdArrowRoundBack className='text-white w-[25px] h-[25px] cursor-pointer '
                     onClick={()=>navigate("/")}/>
                     <h1 className='text-white text-20px font-semibold'>Notifications</h1>
                 </div>

        {/* mapping teh notifications */}
        <div className='w-full h-[100%]  flex flex-col gap-[20px] px-[10px]'>
    {notificationData?.map((noti,index)=>(
        <NotificationCard noti={noti}  key={index}/>
    ))}
        </div>

{/* last closing div */}
    </div>
  )
}

export default Notifications