import React from 'react'
import { useSelector } from 'react-redux'
import dp from '../assets/dp.png'
import { useNavigate } from 'react-router-dom'
import FollowButton from './FollowButton'

function OtherUser({user}) {

    const {userData} = useSelector(state=>state.user)
    const navigate = useNavigate()
    
  return (
    <div className='w-full h-[80px] flex items-center
        justify-between border-b-2 border-gray-800'>
            {/* for the profile image and name */}
            <div className='flex items-center gap-[10px]' onClick={()=>navigate(`/profile/${user.userName}`)}>
                              {/* for profile */}
                              <div className='w-[50px] h-[50px] border-2 border-[black]
                               rounded-full cursor-pointer overflow-hidden'
                              >
                            <img src={user.profileImage || dp} alt="db" className='w-full object-cover' />
                              </div>
                              {/* for the username */}
                              <div >
                            <div className='text-[18px] text-white font-semibold'>{user.userName}</div>
                            <div className='text-[18px] text-gray-400 font-semibold'>{user.name}</div>
                            </div>

            </div>

{/* follow button for every pgae */}
            <FollowButton 
            tailwind={'px-[10px] w-[100px] py-[5px] h-[40px] bg-[white] rounded-2xl cursor-pointer'}
            targetUserId={user?._id}
            />
            

            {/* this is the main div closer */}
        </div>
  )
}

export default OtherUser