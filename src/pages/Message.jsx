import React from 'react'
import { useNavigate } from 'react-router-dom'
import { IoMdArrowRoundBack } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';
import OnlineUser from '../components/OnlineUser';
import { setSelectedUser } from '../redux/messageSlice';
import dp from '../assets/dp.png'

function Message() {

    const navigate = useNavigate()
    const {userData} = useSelector(state=>state.user)
    const {onlineUsers} = useSelector(state=>state.socket)
    const {prevChatUsers,selectedUser} = useSelector(state=>state.message)
    const dispatch = useDispatch()

  return (
    <div className='w-full min-h-[100vh] flex flex-col bg-[#1a1f23]
      gap-[20px] p-[20px]'>
            {/* backn arraow button */}
                <div  className='w-full h-[80px] flex items-center gap-[20px] px-[20px] '>
                        <IoMdArrowRoundBack className='text-white w-[25px] h-[25px] cursor-pointer lg:hidden'
                            onClick={()=>navigate("/")}/>
                            <h1 className='text-white text-20px font-semibold'>Messages</h1>
                </div>

          {/* showing th online user */}
          <div className='w-full h-[80px] flex gap-[20px] justify-start items-center
           overflow-x-auto p-[20px] border-b-2 border-gray-800'>
{userData?.following?.map((user,index)=>(
  onlineUsers?.includes(user?._id) &&
  <OnlineUser user={user} key={index}/>
))}
          </div>

{/* getting the previous chating user */}
    <div className='w-full h-full flex flex-col overflow-auto gap-[20px]'>
        {prevChatUsers?.map((user,index)=>(
          <div className='tex-white cursor-pointer w-full flex items-center gap-[10px]' key={index}
             onClick={()=> {dispatch(setSelectedUser(user)) 
             navigate("/messageArea")}}>
              {/* online  */}
              {onlineUsers?.includes(user._id) ? <OnlineUser user={user}/> :
                 <div className='w-[50px] h-[50px] border-2 border-[black]
                             rounded-full cursor-pointer overflow-hidden'>
                            <img src={user?.profileImage || dp} alt="db" className='w-full object-cover' />
                            </div>
                            
              }
              <div className='flex flex-col'>
            <div className='text-white text-[18px] font-semibold'>{user.userName}</div>
             {onlineUsers?.includes(user?._id) && <div className='text-blue-500 text-[15px]'>Active Now</div> }
        </div>
          </div>
        ))}
{/* username */}
        


      </div>



{/* last closing div */}
    </div>
  )
}

export default Message