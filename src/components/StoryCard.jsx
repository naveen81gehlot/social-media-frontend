import React, { useEffect, useState } from 'react'
import dp from '../assets/dp.png'
import { useSelector } from 'react-redux'
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import VideoPlayer from '../components/VideoPlayer';
import { FaEye } from "react-icons/fa6";

function StoryCard({storyData}) {
  const navigate = useNavigate()
  const {userData} = useSelector(state=>state.user)
  const [progress,setProgress] = useState(0)
  const [showViewers, setShowViewers] = useState(false)

  //setting the story progress bar
  useEffect(()=>{
    const interval = setInterval(()=>{
        setProgress(prev=>{
           if(prev > 100){
                clearInterval(interval)
                navigate("/")
                return 100
          }
          return  prev + 1}
         )
        },150)
        return ()=>clearInterval(interval)
  },[navigate])


  return (
    <div className='w-full max-w-[500px] h-[100vh] border-x-2 border-gray-800 
    pt-[10px] relative flex flex-col justify-center'>

{/* back arrow buttn */}
      <div className='flex items-center gap-[10px] absolute top-[20px] px-[10px]'>
                <IoMdArrowRoundBack className='text-white w-[25px] h-[25px] cursor-pointer '
                    onClick={()=>navigate("/")}/>
                 
{/* story author details */}
        <div className='w-[30px] h-[30px] md:w-[40px] md:h-[40px] border-2 border-[black] 
                      rounded-full cursor-pointer overflow-hidden'>
                              <img src={storyData?.author?.profileImage || dp} alt="db" 
                              className='w-full object-cover' />
                      </div>
                      <div className='w-[100px] font-semibold truncate text-white'>
                       {storyData?.author?.userName}
                       </div>
      </div>

 {!showViewers && 
    <>  
         {/*for showing the image and video  */}
    <div className='w-full h-[90vh] flex  items-center justify-center'> 
     {/* if mdeia is image*/}
      {storyData?.mediaType=="image" && 
                <div className='w-[90%] flex  items-center justify-center'>
                    <img src={storyData?.media} alt="" className='w-[80%] rounded-2xl max-w-full object-cover' />
                   
                </div>
              } 
              
      {storyData?.mediaType=="video" && 
                <div className='w-[90%]  flex flex-col items-center justify-center  mt-[5vh] '>
                   <VideoPlayer media={storyData?.media}/>
                  
                </div>
              } 
   </div>

        {/* showing t he viewers // onclikc also*/}
        {storyData?.author?.userName ==  userData?.userName &&
          <div className='absolute w-full h-[70px] flex items-center gap-[10px] bottom-0
           p-2 left-0 text-white' onClick={()=>setShowViewers(true)}>
              <div className='text-white flex items-center gap-[5px] cursor-pointer'>
                <FaEye />{storyData?.viewers?.length}
                </div>
                {/*viewers dp  */}
              <div className='flex relative'>
                {storyData?.viewers?.slice(0,3).map((viewer,index)=>(
                  <div className={`w-[30px] h-[30px] border-2 border-black rounded-full
                   cursor-pointer overflow-hidden ${index > 0 ? `absolute left-[${index * 10}px]` :""}`}>
                      <img src={viewer?.profileImage || dp}  
                       className='w-full object-cover'/>
                  </div>
                ))}
              </div>
             
          </div>
        }

    </>
    }


{/* ============================================================ */}
    {/* if the showviewrs is true */}
    {showViewers && 
      <>
      {/* for the media player */}
      <div className='w-full h-[30%] flex  items-center justify-center mt-[100px] 
          overflow-hidden py-[30px] cursor-pointer' onClick={()=>setShowViewers(false)}> 
     {/* if mdeia is image*/}
      {storyData?.mediaType=="image" && 
                <div className='h-full flex  items-center justify-center'>
                    <img src={storyData?.media} alt="" className='h-full rounded-2xl max-w-full object-cover' />
                   
                </div>
              } 
              
      {storyData?.mediaType=="video" && 
                <div className='h-full  flex flex-col items-center justify-center  mt-[5vh] '>
                   <VideoPlayer media={storyData?.media}/>
                  
                </div>
              } 
      </div>

    {/* for the eye logo and count */}
      <div className='w-full h-[70%] border-t-2 border-t-gray-800 p-[20px]'>
             <div className='text-white flex items-center gap-[10px]'>
                <FaEye/>
                <span>{storyData?.viewers?.length}</span>
                <span>Viewers</span>
             </div>

            {/* viwers ke account dikhane ke liye */}
             <div className='w-full max-h-full flex flex-col gap-[10px] overflow-auto pt-[20px]'>
                  {storyData?.viewers?.map((viewer,index)=>(
                      <div className='w-full items-center flex gap-[20px]' key={index}>
                                <div className='w-[30px] h-[30px] md:w-[40px] md:h-[40px] border-2 border-[black] 
                                    rounded-full cursor-pointer overflow-hidden'>
                                            <img src={viewer?.profileImage || dp} alt="db" 
                                            className='w-full object-cover' />
                                 </div>
                                 <div className='w-[100px] font-semibold truncate text-white'>
                                     {viewer?.userName}
                                 </div>
                      </div>
                  ))}
               </div>
      </div>

      </>
    }
    {/* showing the viewer */}
   

{/* progress bar */}
         <div className='absolute top-[10px] left-0 w-full h-[5px] bg-gray-900'>
                <div className='h-full w-[200px] bg-white transition-all duration-200 ease-linear'
                 style={{width:`${progress}%`}}>
                </div>
        </div>


        {/* it is last closing div */}
    </div>
  )
}

export default StoryCard