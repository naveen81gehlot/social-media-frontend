import axios from 'axios'
import React, { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch } from 'react-redux'
import { setPostData } from '../redux/postSlice'


function useGetAllPost() {
    //for the dispatch
    const dispatch=useDispatch()
   
    //fetcing all the post
  useEffect(()=>{
    //for fetch all the post 
    const fetchPost = async()=>{
        try {
            const result= await axios.get(`${serverUrl}/api/post/getAll`,{withCredentials:true})
            dispatch(setPostData(result.data))
        } catch (error) {
            console.log(error);
        }
       
    }
     fetchPost()
  },[dispatch])

  
}

export default useGetAllPost