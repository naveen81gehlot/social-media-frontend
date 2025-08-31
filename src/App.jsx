import React, { useRef } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import SignUp from './pages/SignUp.jsx'
import SignIn from './pages/SignIn.jsx'
import Home from './pages/Home.jsx'
import Profile from './pages/Profile.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import { useDispatch, useSelector } from 'react-redux'
import useGetCurrentUser from './hooks/useGetCurrentUser';
import getSuggestedUser from './hooks/getSuggestedUser.jsx'
import useGetAllPost from './hooks/useGetAllPost.jsx'
import EditProfile from './pages/EditProfile.jsx'
import Upload from './pages/Upload.jsx'
import { ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css"
import LoopCard from './components/LoopCard.jsx'
import useGetAllLoop from './hooks/useGetAllLoop.jsx'
import Loops from './pages/Loops.jsx'
import Story from './pages/Story.jsx'
import useGetAllStories from './hooks/useGetAllStories.jsx'
import Message from './pages/Message.jsx'
import MessageArea from './pages/MessageArea.jsx'
import { useEffect } from 'react'

//import { setOnlineUsers } from './redux/socketSlice.js'  // setSocket
import useGetPrevChatUsers from './hooks/useGetPrevChatUsers.jsx'
import Search from './pages/Search.jsx'
import useGetAllNotifications from './hooks/useGetAllNotifications.jsx'
import Notifications from './pages/Notifications.jsx'
//import { setNotificationData } from './redux/userSlice.js'
import { initSocket, closeSocket, getSocket } from './socketService.js'
import { setOnlineUsers, setSocketId, setSocket } from './redux/socketSlice.js'
import { setNotificationData } from './redux/userSlice.js'
import { setMessages } from './redux/messageSlice.js'




//export const serverUrl="http://localhost:8000"
export const serverUrl="https://social-media-backend-ir9z.onrender.com"

function App() {
      //calling the react hooks
     useGetCurrentUser();
     getSuggestedUser();
     useGetAllPost();
     useGetAllLoop()
     useGetAllStories()
     useGetPrevChatUsers()
     useGetAllNotifications()
  
 const { userData, notificationData } = useSelector(state => state.user)
  const dispatch = useDispatch()

  useEffect(() => {
    if (userData) {
      const socketIo = initSocket(serverUrl, userData._id);
      
      // Store the socket object in Redux
      dispatch(setSocket(socketIo));

      socketIo.on("connect", () => {
        dispatch(setSocketId(socketIo.id));
      });

      socketIo.on("getOnlineUsers", (users) => {
        dispatch(setOnlineUsers(users));
      });

    socketIo.on("newNotification", (noti) => {
    dispatch(setNotificationData(prev => [...prev, noti]));
  });

  // 🔥 अब सही जगह पर global newMessage listener
socketIo.on("newMessage", (mess) => {
  dispatch(setMessages(prev => [...prev, mess]));
});

      return () => {
        closeSocket();
      };
    } else {
      closeSocket();
    }
  }, [userData, dispatch]);

  return (
    <>
    <Routes>
      <Route path='/' element={userData? <Home/> : <Navigate to={"/signin"} />} />      
      <Route path='/signup' element={!userData? <SignUp/> : <Navigate to={"/"} />} />      
      <Route path='/signin' element={!userData? <SignIn/> : <Navigate to={"/"} />} />      
      <Route path='/forgot-password' element={!userData ? <ForgotPassword/> : <Navigate to={"/"} />} />   
      <Route path='/profile/:userName' element={userData? <Profile/> : <Navigate to={"/signin"} />} />  
      <Route path='/editprofile' element={userData? <EditProfile/> : <Navigate to={"/signin"} />} />  
       <Route path='/upload' element={userData? <Upload/> : <Navigate to={"/signin"} />} /> 
      <Route path='/loops' element={userData? <Loops/> : <Navigate to={"/signin"} />} />  
       <Route path='/story/:userName' element={userData? <Story/> : <Navigate to={"/signin"} />} /> 
        <Route path='/messages' element={userData? <Message/> : <Navigate to={"/signin"} />} />  
        <Route path='/messageArea' element={userData? <MessageArea/> : <Navigate to={"/signin"} />} />  
        <Route path='/search' element={userData? <Search/> : <Navigate to={"/signin"} />} />  
        <Route path='/notifications' element={userData? <Notifications/> : <Navigate to={"/signin"} />} />  

    </Routes> 
       <ToastContainer position="top-center" autoClose={2000} />
    </>
  )
}

export default App
