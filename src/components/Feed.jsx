import React, { useEffect } from 'react'
import { FaRegHeart } from "react-icons/fa6";
import logo from '../assets/logo.png'
import StoryDb from './StoryDp';
import Nav from './Nav';
import { useSelector, useDispatch } from 'react-redux';
import Post from './Post'
import { MdMessage } from "react-icons/md";
import { useNavigate } from 'react-router-dom'
import { addNewStory } from '../redux/storySlice';

function Feed() {

  const {postData} = useSelector(state=>state.post)
  const {userData,notificationData} = useSelector(state=>state.user)
  const {storyList,currentUserStory} = useSelector(state=>state.story)
  const {socket} = useSelector(state=>state.socket)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // Listen for new stories in real-time
  useEffect(() => {
    socket?.on("newStory", (newStory) => {
      // Add new story to the beginning of the storyList
      dispatch(addNewStory(newStory))
    })

    return () => {
      socket?.off("newStory")
    }
  }, [socket, dispatch])
  
  return (
    
    <div className='w-full lg:w-[50%] bg-[#1a1f23] min-h-[100vh] lg:h-[100vh] relative lg:overflow-y-auto'>
      
      {/* profile and logo at left side */}
        <div className='w-full h-[100px] flex items-center justify-between p-[20px] lg:hidden'>
            <img src={logo} alt="logo" className='w-[80px]'/>
           
            <div className='flex items-center gap-[10px]'>
             {/* notification dot */}
            <div className='relative cursor-pointer' onClick={()=>navigate("/notifications")}>
             <FaRegHeart  className='text-[white] w-[25px] h-[25px]'/>
             {notificationData?.length > 0 && notificationData.some((noti)=>noti.isRead===false) && 
                (<div className='w-[10px] h-[10px] bg-green-400 rounded-full absolute top-0 right-[-5px]'></div>)
             }
            </div>
             <MdMessage  className='text-[white] w-[25px] h-[25px]' onClick={()=>navigate("/messages")}/>
            </div>
        </div>


        {/* story card */}
        <div className='flex w-full overflow-auto gap-[10px] items-center p-[10px]'>
            {/* <StoryDb userName={"Your Story"} profileImage={userData?.profileImage}
              story={userData.story}/>                          23aug ko change kiya he*/}   

              <StoryDb userName={"Your Story"} profileImage={userData?.profileImage}
              story={currentUserStory}/>

             {/* other user sotry */}
             {storyList?.map((story ,index)=>(
              <StoryDb userName={story.author?.userName} profileImage={story.author?.profileImage}
             story={story} key={index}/>
             ))}
            
        </div>


{/* post area */}
        <div className='w-full min-h-[100vh] flex flex-col items-center
          gap-[20px] p-[10px] pt-[40px] bg-[#e8f0fe] rounded-t-[60px] relative pb-[120px]'>
          
              <Nav/>

{/* fetching all the post*/}
          {postData?.map((post,index)=>(
            <Post post={post} key={index}/>
          ))}
        </div>
  

  {/* last div closed */}
    </div>
  )
}

export default Feed