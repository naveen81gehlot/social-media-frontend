import axios from 'axios'
import React from 'react'
import { serverUrl } from '../App'
import { useDispatch } from 'react-redux'

import { setNotificationData } from '../redux/userSlice'


function useGetAllNotifications() {
    //for the dispatch
    const dispatch=useDispatch()

    
  
    //for fetch all the post 
    const fetchNotification = async()=>{
        try {
            const result= await axios.get(`${serverUrl}/api/user/getAllNotification`,{withCredentials:true})
            dispatch(setNotificationData(result.data))
        } catch (error) {
            console.log(error);
        }
       
    }

     fetchNotification()

}

export default useGetAllNotifications