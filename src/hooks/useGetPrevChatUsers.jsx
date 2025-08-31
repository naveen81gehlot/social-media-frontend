import axios from 'axios'
import React, { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setPrevChatUsers } from '../redux/messageSlice'


function useGetPrevChatUsers() {
    //for the dispatch
    const dispatch=useDispatch()
    const {messages} = useSelector(state=>state.message)

//fatching the previous chats
  useEffect(()=>{
    const fetchPrevChat = async()=>{
        try {
            const result= await axios.get(`${serverUrl}/api/message/previousChats`,{withCredentials:true})
            dispatch(setPrevChatUsers(result.data))
            
        } catch (error) {
            console.log(error);
        }
       
    }
     fetchPrevChat()
  },[messages])
}

export default useGetPrevChatUsers