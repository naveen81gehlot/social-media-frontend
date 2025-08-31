import React, { useEffect, useState } from 'react'

import dp from '../assets/dp.png'

import VideoPlayer from '../components/VideoPlayer';

import { GoHeart } from "react-icons/go";

import { GoHeartFill } from "react-icons/go";

import { FaRegCommentAlt } from "react-icons/fa";

import { MdOutlineBookmarkBorder } from "react-icons/md";

import { GoBookmarkFill } from "react-icons/go";

import { IoSend } from "react-icons/io5";

import { FaTrash } from "react-icons/fa";
import  {useDispatch, useSelector} from 'react-redux'

import axios from 'axios'

import {serverUrl} from '../App'

import { updatePost, updatePostLikes, updatePostComments, removePost, addNewPost } from '../redux/postSlice';

import { setUserData } from '../redux/userSlice';

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import FollowButton from './FollowButton'

import { useNavigate } from 'react-router-dom';

// bad me delete karna he is saved post

function Post({post}) {

  const {userData} = useSelector(state=>state.user)

  const {socket} = useSelector(state=>state.socket)

  const[showComment, setShowComment] = useState(false)

  const [message,setMessage] = useState("")

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const dispatch = useDispatch()

  const navigate = useNavigate()

  // for handle the like 
   const handleLike = async ()=>{
    try {
      const result = await axios.get(`${serverUrl}/api/post/like/${post._id}`,{withCredentials:true})
      const updatedPost = result.data

      // Use the new Redux action to update only the specific post
      dispatch(updatePost({postId: post._id, updatedPost}))

      // Update saved posts inside userData if this post is saved
    if (userData?.saved?.some(p => p._id === post._id)) {
      const updatedSaved = userData.saved.map(p =>
        p._id === post._id ? updatedPost : p
      );
      dispatch(setUserData({...userData, saved: updatedSaved}));
    }

      toast.success("Post liked successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Failed to like post");
    }
   }

  //for handle the comment
  const handleComment= async ()=>{
    try {
      const result = await axios.post(`${serverUrl}/api/post/comment/${post._id}`,{message},{withCredentials:true})
      const updatedPost = result.data

      // Use the new Redux action to update only the specific post
      dispatch(updatePost({postId: post._id, updatedPost}))

      // Update saved posts inside userData if this post is saved
       if (userData?.saved?.some(p => p._id === post._id)) {
      const updatedSaved = userData.saved.map(p =>
        p._id === post._id ? updatedPost : p
      );
      dispatch(setUserData({...userData, saved: updatedSaved}));
    }

      setMessage("")
      toast.success("Comment added successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Failed to add comment");
    }
  }

  //for handle the handleSaved
  const handleSaved= async ()=>{
    try {
      const result = await axios.get(`${serverUrl}/api/post/saved/${post._id}`,{withCredentials:true})
      dispatch(setUserData(result.data))

      if (result.data.saved?.some(p => p._id === post._id)) {
        toast.success("Post saved successfully!");
      } else {
        toast.success("Post removed from saved!");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to save/unsave post");
    }
  }

  // for handle delete post
  const handleDelete = async () => {
    try {
      await axios.delete(`${serverUrl}/api/post/delete/${post._id}`, { withCredentials: true });
      
      // Use the new Redux action to remove the post
      dispatch(removePost(post._id));

      // Remove the post from userData saved array if it exists
      if (userData?.saved?.some(savedPost => savedPost._id === post._id)) {
        const updatedSaved = userData.saved.filter(savedPost => savedPost._id !== post._id);
        dispatch(setUserData({ ...userData, saved: updatedSaved }));
      }

      toast.success("Post deleted successfully!");
      setShowDeleteConfirm(false);
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Error deleting post");
      setShowDeleteConfirm(false);
    }
  };

  // for handle delete confirmation
  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  // for cancel delete
  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
  };

//for the real time like and comment in the post
  useEffect(()=>{
    socket?.on("likedPost",(updatedData)=>{
      // Use the new Redux action to update only the specific post's likes
      dispatch(updatePostLikes({postId: updatedData.postId, likes: updatedData.likes}))
    })

    socket?.on("commentedPost",(updatedData)=>{
      // Use the new Redux action to update only the specific post's comments
      dispatch(updatePostComments({postId: updatedData.postId, comments: updatedData.comments}))
    })

    socket?.on("newPost",(newPost)=>{
      // Add new post from any user to the beginning of the feed
      dispatch(addNewPost(newPost))
    })

    socket?.on("postSaved",()=>{
      // Update bookmark icon for all users in real-time
      // This will show the saved/unsaved status immediately
    })

    socket?.on("postDeleted",(data)=>{
      // Use the new Redux action to remove the post
      dispatch(removePost(data.postId));
      
      // Also remove from saved posts if it exists
      if (userData?.saved?.some(savedPost => savedPost._id === data.postId)) {
        const updatedSaved = userData.saved.filter(savedPost => savedPost._id !== data.postId);
        dispatch(setUserData({ ...userData, saved: updatedSaved }));
      }
    });

    return ()=>{
      socket?.off("likedPost")
                socket?.off("commentedPost")
      socket?.off("newPost")
      socket?.off("postSaved")
                socket?.off("postDeleted")
   }
  },[socket, dispatch, userData])

  return (
    // later need to chagne the color  // later i can remove the minimum hieght
    <div className='w-[90%] min-h-[250px] flex flex-col gap-[10px] bg-white items-center 
      shadow-2xl shadow-[#00000058] rounded-2xl pb-[20px]'>
        {/* for profile image and follow butn */}
        <div className='w-full h-[80px] flex justify-between items-center px-[10px]' >
            {/* for profile */}
                <div className='flex justify-center items-center  md:gap-[20px] gap-[10px]' 
                onClick={()=>navigate(`/profile/${post.author?.userName}`)}>
                     <div className='w-[40px] h-[40px] md:w-[60px] md:h-[60px] border-2 border-[black] 
                     rounded-full cursor-pointer overflow-hidden'>
                             <img src={post?.author?.profileImage || dp} alt="db" 
                             className='w-full object-cover' />
                     </div>
                     <div className='w-[150px] font-semibold truncate'>{post?.author?.userName}</div>
                </div>     
                {/* follow button or delete button */}
                {userData?._id != post.author?._id ? (
                 <FollowButton 
                tailwind=
                {'px-[10px] w-[80px] md:w-[100px] py-[5px] h-[30px] md:h-[40px] bg-black text-white rounded-2xl text-[14px] md:text-[16px] cursor-pointer'}
                targetUserId={post?.author?._id}
                />
                ) : (
                  // <button 
                  //   onClick={handleDeleteClick}
                  //   className='px-[10px] w-[80px] md:w-[100px] py-[5px] h-[30px] md:h-[40px] bg-red-600 text-white rounded-2xl text-[14px] md:text-[16px] cursor-pointer flex items-center justify-center gap-1 hover:bg-red-700 transition-colors'
                  // >
                    <FaTrash className='text-[14px]  w-[25px] h-[25px] cursor-pointer'  onClick={handleDeleteClick} />
                   
                  // </button>
                )}      
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full mx-4">
              <h3 className="text-lg font-semibold mb-4">Delete Post</h3>
              <p className="text-gray-600 mb-6">Are you sure you want to delete this post? This action cannot be undone.</p>
              <div className="flex gap-3">
                <button
                  onClick={handleCancelDelete}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

     {/*for showing the image and video  */}
        <div className='w-[90%] flex  items-center justify-center'> 
 {/* if mdeia is image*/}
      {post.mediaType=="image" && 
                <div className='w-[90%] flex  items-center justify-center'>
                    <img src={post.media} alt="" className='w-[80%] rounded-2xl max-w-full object-cover' />
                </div>
              } 

      {post.mediaType=="video" && 
                <div className='w-[90%]  flex flex-col items-center justify-center  mt-[5vh] '>
                   <VideoPlayer media={post.media}/>
                </div>
              } 
        </div>

     {/* for like and comment */}
        <div className='w-full h-[60px] flex justify-between items-center px-[20px] mt-[10px]'>
      {/* like with count */}
                 <div className='flex justify-center items-center gap-[10px]'>
                        <div className='flex justify-center items-center gap-[5px]'>
                          {!post?.likes?.includes(userData?._id) &&
                             <GoHeart className='w-[25px] h-[25px] cursor-pointer'  onClick={handleLike} />}
                          {post?.likes?.includes(userData?._id) &&
                             <GoHeartFill className='w-[25px] h-[25px] cursor-pointer text-red-600'  onClick={handleLike}  />}
                          <span>{post?.likes?.length}</span>
                        </div>
          {/*comment with count*/}
                        <div className='flex justify-center items-center gap-[5px]' onClick={()=>setShowComment(prev=>!prev)}>
                          <FaRegCommentAlt className='w-[25px] h-[25px] cursor-pointer'/>
                           <span>{post?.comments?.length}</span>
                        </div>
                 </div>

          {/* for the saved */}
  <div onClick={handleSaved}>
  {!userData?.saved?.some(savedPost => savedPost._id === post?._id) &&
    <MdOutlineBookmarkBorder className="w-[25px] h-[25px] cursor-pointer" />
  }
  {userData?.saved?.some(savedPost => savedPost._id === post?._id) &&
    <GoBookmarkFill className="w-[25px] h-[25px] cursor-pointer" />
  }
</div>
        </div>

      {/* for the caption */}
      {post.caption && 
      <div className='w-full px-[20px] gap-[10px] flex justify-start items-center'>
          <h1>{post.author?.userName}</h1>
          <div>{post.caption}</div>
        </div>
      }

        {/*for give the comment  */}
      {showComment && 
      <div className='w-full flex flex-col gap-[30px] pb-[20px]'>
        {/* comment author profile image */}
        <div className='w-full h-[80px] flex items-center justify-between px-[20px] relative'>
            <div className='w-[25px] h-[25px] md:w-[60px] md:h-[60px] border-2 border-[black] 
            rounded-full cursor-pointer overflow-hidden'>
              <img src={userData?.profileImage || dp} alt="db" className='w-full object-cover ' />
            </div>
              <input type="text" className='px-[10px] border-b-2 border-b-gray-500 
               w-[90%] outline-none h-[40px]' placeholder='Write comment' onChange={(e)=>setMessage(e.target.value)} value={message}  />
            <button 
               className={`absolute right-[20px] cursor-pointer ${!message.trim()
               ? "opacity-50 cursor-not-allowed" : ""}`} 
               onClick={handleComment}
               disabled={!message.trim()}
               >
               <IoSend className='w-[25px] h-[25px]'/>
            </button>
        </div>

        {/* for mapping the comment */}
        <div className='w-full max-h-[300px] overflow-auto'>
          {post.comments?.map((com,index)=>(
               <div key={index} 
                 className='w-full px-[20px] py-[20px] gap-[20px] flex items-center border-b-2 border-b-gray-300'>
                 <div className='w-[20px] h-[20px] md:w-[60px] md:h-[60px] border-2 border-[black] 
                     rounded-full cursor-pointer overflow-hidden'>
                             <img src={com?.author?.profileImage || dp} alt="db" 
                             className='w-full object-cover' />
                     </div>
                      <div className="flex flex-col">
                         <span className="font-semibold">{com?.author?.userName || "Unknown User"}</span>  
                         <span>{com.message}</span>
                      </div>
            </div>
          ))}
        </div>
      </div>
      }

        {/* last closing div */}
         <ToastContainer position="top-center" autoClose={2000} />
    </div>
  )
}

export default Post
