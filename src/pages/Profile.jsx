import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { serverUrl } from '../App'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setProfileData,  setUserData } from '../redux/userSlice'
import { IoMdArrowRoundBack } from "react-icons/io";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import dp from '../assets/dp.png'
import Nav from '../components/Nav'
import FollowButton from '../components/FollowButton'
import Post from '../components/Post'
import { setSelectedUser } from '../redux/messageSlice'


function Profile() {
    const {userName} = useParams()
    // useSelector
    const {profileData ,userData}= useSelector(state=>state.user)
     // useSelector
    const {postData}= useSelector(state=>state.post)
    // dispatch
    const dispatch = useDispatch()
    const navigate = useNavigate()
     const [postType ,setPostType]= useState("posts")

     //for handle the profile
    const handleProfile = async ()=>{
        try {
            const result = await axios.get(`${serverUrl}/api/user/getProfile/${userName}`,{withCredentials:true})
            dispatch(setProfileData(result.data))
        } catch (error) {
            console.log(error);
            
        }
    }


    //for logout
    const handleLogOut= async () =>{
        try {
            const result = await axios.get(`${serverUrl}/api/auth/signout`,{withCredentials:true})
             toast.success("Logged out successfully!", {
                position: "top-center",
                autoClose: 1000,
            })
           // dispatch(setUserData(null)) for showing the toast we are giving the settimeout
      setTimeout(() => {
      dispatch(setUserData(null))
    }, 2000)
        } catch (error) {
             toast.error("Failed to log out. Try again.", {
                position: "top-center",
                autoClose: 2000,
            })
        }
      }

    useEffect(()=>{
        handleProfile()
    },[userName,dispatch,userData])

    // Socket events are now handled globally in App.jsx
    // No need for duplicate listeners here

  return (
    <div className='w-full min-h-screen bg-[#1a1f23]'>
        
{ /* top line or back butn and username and logut  */}
         <div className='w-full h-[80px] flex justify-between items-center px-[30px]  text-white'>
          {/* back icon */}
               <div onClick={()=>navigate("/")}>
               <IoMdArrowRoundBack className='text-white w-[25px] h-[25px] cursor-pointer'/>
               </div>
          {/* userName */}
               <div className='font-semibold text-[20px]'>{profileData?.userName}</div>
          {/* logout */}
          {profileData?._id === userData?._id && 
          <div className='font-semibold cursor-pointer text-[20px]
          text-blue-500' onClick={handleLogOut}>Log Out</div>
          }
              
              </div> 

{/* profile image and dp */}
    <div className='w-full h-[150px] flex items-start gap-[20px] lg:gap-[50px]
          pt-[20px] px-[10px] justify-center' >
            {/*profile image */}
            <div className='w-[80px] h-[80px] md:w-[140px] md:h-[140px] border-2 border-[black]
                 rounded-full cursor-pointer overflow-hidden'>
                 <img src={profileData?.profileImage || dp} alt="db" className='w-full object-cover' />
            </div>

        {/* user details */}
           <div className=''>
               <div className='font-semibold text-[22px] text-white'>{profileData?.name}</div>
               <div className='text-[17px] text-[#ffffffe8]'>{profileData?.profession || "new user"}</div>
               <div className='text-[17px] text-[#ffffffe8]'>{profileData?.bio}</div>
           </div>

    </div>

      {/* followers and following div and post count*/}
<div className='w-full h-[100px] flex items-center justify-center gap-[40px]
            md:gap-[60px] px-[20%] pt-[30px] text-white ' >
          {/* post count*/}
               <div>
                   <div className='text-[22px] md:text-[30px] font-semibold'>{profileData?.posts?.length}</div>
                   <div className='text-[18px] md:text-[22px] text-[#ffffffc7]'>Posts</div>
               </div>

          {/* Followers */}
         <div className="flex flex-col items-center">
                <div className="flex items-center gap-[10px]">
                    <div className="relative w-[100px] h-[40px]">
                      {profileData?.followers?.slice(0, 3).map((user, index) => (
                        <div
                          key={index}
                          className="w-[40px] h-[40px] border-2 border-[black] rounded-full cursor-pointer overflow-hidden absolute"
                          style={{ left: `${index * 10}px` }}
                        >
                         <img
                           src={user?.profileImage || dp}
                           alt="db"
                           className="w-full h-full object-cover"
                         />
                        </div>
                      ))}
                    </div>

    {/* followers count */}
                  <div className="text-[22px] md:text-[30px] font-semibold">
                    {profileData?.followers?.length}
                  </div>
            </div>
                 <div className="text-[18px] md:text-[22px] text-[#ffffffc7]">
                 Followers
                 </div>
   </div>


{/* Followings */}
<div className="flex flex-col items-center">
     <div className="flex items-center gap-[5px]">
       <div className="relative w-[100px] h-[40px]">
         {profileData?.following?.slice(0, 3).map((user, index) => (
           <div
             key={index}
             className={`w-[40px] h-[40px] border-2 border-[black] rounded-full
               cursor-pointer overflow-hidden absolute ${index>0 ? `absolute left-[${index*10}px]`:""}`}
            // style={{ left: `${index * 10}px` }}
           >
             <img
               src={user?.profileImage || dp}
               alt="db"
               className="w-full h-full object-cover"
             />
           </div>
         ))}
       </div>
   
       {/* followings count */}
       <div className="text-[22px] md:text-[30px] font-semibold">
         {profileData?.following?.length}
       </div>
     </div>
   
     <div className="text-[18px] md:text-[22px] text-[#ffffffc7]">
       Followings
       </div>
   
               </div>
  </div>


      {/* for the button and follow button  */}
      <div className='w-full h-[80px] flex justify-center items-center 
        gap-[20px] mt-[10px]'>
           {profileData?._id==userData._id && 
             <button className='px-[10px] min-w-[150px] py-[5px] h-[40px]
               bg-[white] cursor-pointer rounded-2xl' onClick={()=>navigate("/editprofile")}>Edit Profile</button>
             }
  {/* This is for the other user here two button have */}
         {profileData?._id!=userData._id && 
          <>
 {/* follow button from controller  && message button*/}
          <FollowButton 
           tailwind={'px-[10px] min-w-[150px] py-[5px] h-[40px] bg-[white] cursor-pointer rounded-2xl'}
           targetUserId={profileData?._id}
           onFollowChange={handleProfile}
           />
          
          <button className='px-[10px] min-w-[150px] py-[5px] h-[40px]
          bg-[white] cursor-pointer rounded-2xl' onClick={()=>{
            dispatch(setSelectedUser(profileData))
            navigate("/messageArea")}}>
            message
          </button>
          </>
        }
      </div>
    
{/* for the post and saved post and nav also */}
<div className="w-full flex justify-center bg-[#6a929b">
  <div className="w-full max-w-[900px] flex flex-col items-center gap-[20px] pt-[30px] pb-[100px]">
    
      {/* saved ko handle karne ke liye */}
      {profileData?._id == userData._id && 
      
         <div className='w-[90%] max-w-[500px] h-[80px] bg-[white] 
          rounded-full flex justify-center items-center gap-[10px]'>

 {/* post */} <div className={`${postType=="posts"?"bg-[black] text-white shadow-2xl shadow-black":""} w-[28%] h-[80%] 
                flex justify-center items-center text-[19px] font-semibold hover:bg-black hover:text-white cursor-pointer 
                hover:shadow-2xl hover:shadow-black rounded-full`} onClick={()=>setPostType("posts")}>Posts</div>

{/* story */}  <div className={`${postType=="saved"?"bg-[black] text-white shadow-2xl shadow-black":""} w-[28%] h-[80%] 
                flex justify-center items-center text-[19px] font-semibold hover:bg-black hover:text-white cursor-pointer 
                hover:shadow-2xl hover:shadow-black rounded-full`} onClick={()=>setPostType("saved")}>saved</div>

</div>
      }
      

    <Nav/>

{/* if the user is same means login */}
      {profileData?._id == userData._id &&

//post dekhne ke liye 
<>
{postType == "posts" &&
  postData.map((post , index)=>(
    post.author?._id == profileData?._id && <Post post={post} key={post._id || index}/>
  )
)}

    {/*sved ki post dekhne ke liye */}
    { postType == "saved" &&
  userData?.saved?.map((savedPost, index) => (
    <Post post={savedPost} key={savedPost?._id || index} />
  ))}
  </>
}

{/* if we see other user profile */}
{profileData?._id != userData._id &&
          //post dekhne ke liye 
  postData.map((post , index)=>(
    post.author?._id == profileData?._id && <Post post={post} key={post._id || index}/>
  )
)
  
}


      

    
    
    </div>
</div>

{/* it is the last div close */}
<ToastContainer position="top-center" autoClose={2000} />
    </div>
  )
}

export default Profile
