import React, { useEffect, useState } from 'react'
import dp from '../assets/dp.png'
import { FiPlusCircle } from "react-icons/fi";
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios'
import {serverUrl} from '../App'

function StoryDb({ profileImage, userName ,story}) {

  const navigate = useNavigate()
  const {userData} = useSelector(state=>state.user)
  const {storyData,storyList} = useSelector(state=>state.story)
  const [viewed, setViewed] = useState(false)

  useEffect(()=>{
   if( story?.viewers?.some((viewer)=>
      viewer?._id?.toString()== userData._id?.toString() ||   viewer == userData._id?.toString()))
   {
      setViewed(true)
    }else{
      setViewed(false)
    }
  },[storyData,storyList,userData,story])

  const handleViewers = async ()=>{
    try {
      const result = await axios.get(`${serverUrl}/api/story/view/${story._id}`,{withCredentials:true})
    } catch (error) {
      console.log(error);
      
    }
  }

  //handle the login user story
  const handleClick = ()=>{
    if(!story && userName == "Your Story"){
      navigate("/upload")
    }else if(story && userName == "Your Story"){
      handleViewers()
      navigate(`/story/${userData.userName}`)
    }else if(story){
      handleViewers()
        navigate(`/story/${userName}`)
    }
  }

  return (
    <div className='flex flex-col w-[80px]'>
    <div className={`w-[80px] h-[80px] ${!story  ? null : !viewed ?
    "bg-gradient-to-b from-blue-500 to-blue-950 " : "bg-gradient-to-r from-gray-500 to-black-950 " }
       rounded-full flex items-center justify-center relative cursor-pointer`}
       onClick={handleClick}>
      {/* Inner profile */}
      <div className="w-[70px] h-[70px] bg-black rounded-full overflow-hidden">
        <img
          src={profileImage || dp}
          alt="profile"
          className="w-full h-full object-cover"
        />
        {!story && userName=="Your Story" &&
           <div>
           <FiPlusCircle className='text-black bg-white absolute bottom-[8px] right-[8px]
          w-[25px] h-[25px] rounded-full cursor-pointer'/>
           </div>
        }
      
      </div>

    </div>
{/* this is for the username above the story */}
<div className='text-14px text-center truncate w-full text-white'>{userName}</div>
    
    {/* this is the end */}
    </div>
  )
}

export default StoryDb
