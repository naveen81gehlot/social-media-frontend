import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'

function SenderMessage({message}) {

  const {userData} = useSelector(state=>state.user)
  const {messages} = useSelector(state=>state.message)
  const scroll = useRef()

  //scroll in message
  useEffect(()=>{
    scroll.current.scrollIntoView({behavior:"smooth"})
  },[message.message,message.image])

  return (
    <div ref={scroll}
     className='w-fit max-w-[60%] bg-gradient-to-br from-[#9500ff] to-[#ff0095] rounded-2xl
     rounded-bl-2xl rounded-br-0 px-[10px] py-[10px] relative ml-auto right-0 flex flex-col gap-[10px]'>
      {/* if the message is image */}
        {message.image && 
          <img src={message.image} alt="" 
          className='h-[200px] object-cover rounded-2xl'/>
        }
  {/* if the message is message */}
        { message.message && 
        <div className='text-[18px] text-white  wrap-break-word'>
          {message.message}
        </div>
        }

{/* profile image of the sender */}
         <div className='w-[30px] h-[30px] rounded-full cursor-pointer overflow-hidden absolute
           right-[-20px] bottom-[-40px]'>
              <img src={userData.profileImage} alt="" 
              className='w-full object-cover'/>
         </div>



      {/*this is the last closing div  */}
    </div>
  )
}

export default SenderMessage