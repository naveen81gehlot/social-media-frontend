import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IoMdArrowRoundBack } from "react-icons/io";
import { FiPlusSquare } from "react-icons/fi";
import VideoPlayer from '../components/VideoPlayer';
import ClipLoader from 'react-spinners/ClipLoader';
import { ToastContainer ,toast} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from 'axios'
import { serverUrl } from '../App';
import { useDispatch, useSelector } from 'react-redux';
import { setPostData } from '../redux/postSlice';
import { setCurrentUserStory, setStoryData } from '../redux/storySlice';
import { setLoopData } from '../redux/loopSlice';
import { setUserData } from '../redux/userSlice';

function Upload() {
  const navigate = useNavigate()
  const [uploadType,setUploadType] = useState("post")
  const [frontendMedia , setFrontendMedia] = useState(null)
  const [backendMedia , setBackendMedia] = useState(null)
  const [mediaType , setMediaType] =useState("")
  const [caption , setCaption]= useState("")
  const mediaInput = useRef()
  const dispatch = useDispatch()
  const {postData} = useSelector(state=>state.post)
  const {storyData} = useSelector(state=>state.story)
  const {loopData} = useSelector(state=>state.loop)
  const [loading ,setLoading]= useState(false)
 
// for handle the media and its type
  const handleMedia = (e)=> {
    const file = e.target.files[0]
    // console.log(file);
    if(file.type.includes("image")){
      setMediaType("image")
    }else{
      setMediaType("video")
    }
    setBackendMedia(file)
    setFrontendMedia(URL.createObjectURL(file))
  }

  // for upload the post 
  const uploadPost = async ()=>{
   
    try {
      const formData = new FormData()
      formData.append("caption",caption)
      formData.append("mediaType",mediaType)
      formData.append("media",backendMedia)

      const result = await axios.post(`${serverUrl}/api/post/upload`,
        formData,
        {withCredentials:true})

      // Add the new post to the beginning of the feed immediately
      const newPost = result.data
      const updatedPosts = [newPost, ...postData]
      dispatch(setPostData(updatedPosts))
     
      toast.success("Post Uploaded successfully")
       setLoading(false)
       //for toast we use the setTimeOut
      setTimeout(() => {
         navigate("/")
      }, 1000);
    } catch (error) {
        console.log(error);
        toast.error("Error in post upload")
       setLoading(false)
    }
  }

// for upload the story 
  const uploadStory = async ()=>{
    try {
      const formData = new FormData()
   
      formData.append("mediaType",mediaType)
      formData.append("media",backendMedia)
      const result = await axios.post(`${serverUrl}/api/story/upload`,formData,{withCredentials:true})
      // change on 23aug   
    //  setUserData((prev)=>({...prev,story:result.data}))
    dispatch(setCurrentUserStory(result.data))  //it change after the slice chagen set
      toast.success("Story Uploaded successfully")
       setLoading(false)
       setTimeout(() => {
        navigate("/")
       }, 1000);
    } catch (error) {
        console.log(error);
        toast.error("Error in story upload")
      
    }
  }

  // for upload the reel/loop 
  const uploadLoop = async ()=>{
    try {
      const formData = new FormData()
      formData.append("caption",caption)
      formData.append("media",backendMedia)
      const result = await axios.post(`${serverUrl}/api/loop/upload`,formData,{withCredentials:true})
     
      dispatch(setLoopData([...loopData,result.data]))
       toast.success("Story Uploaded successfully")
       setLoading(false)
      setTimeout(() => {
        navigate("/")
       }, 1000);
    } catch (error) {
        console.log(error);
      
    }
  }

  //handleUpload
  const handleUpload = async ()=>{
    setLoading(true)
    if(uploadType=="post"){
      uploadPost()
    }
    else if(uploadType=="story"){
      uploadStory()
    }
    else {
      uploadLoop()
    }
  }


  return (
    <div className='w-full h-[100vh] bg-[#1a1f23] flex flex-col items-center'>

        {/* back button */}
          <div  className='w-full h-[80px] flex items-center gap-[20px] px-[20px] '>
           <IoMdArrowRoundBack className='text-white w-[25px] h-[25px] cursor-pointer '
               onClick={()=>navigate("/")}/>
               <h1 className='text-white text-[20px] font-semibold'>Upload Media</h1>
           </div>

{/* post story loop ke name wali div */}
          <div className='w-[90%] max-w-[600px] h-[80px] bg-[white] 
          rounded-full flex justify-around items-center gap-[10px]'>

 {/* post */} <div className={`${uploadType=="post"?"bg-[black] text-white shadow-2xl shadow-black":""} w-[28%] h-[80%] 
                flex justify-center items-center text-[19px] font-semibold hover:bg-black hover:text-white cursor-pointer 
                hover:shadow-2xl hover:shadow-black rounded-full`} onClick={()=>setUploadType("post")}>Post</div>

{/* story */}  <div className={`${uploadType=="story"?"bg-[black] text-white shadow-2xl shadow-black":""} w-[28%] h-[80%] 
                flex justify-center items-center text-[19px] font-semibold hover:bg-black hover:text-white cursor-pointer 
                hover:shadow-2xl hover:shadow-black rounded-full`} onClick={()=>setUploadType("story")}>Story</div>

 {/* reel/loop */}<div className={`${uploadType=="loop"?"bg-[black] text-white shadow-2xl shadow-black":""} w-[28%] h-[80%] 
                flex justify-center items-center text-[19px] font-semibold hover:bg-black hover:text-white cursor-pointer 
                hover:shadow-2xl hover:shadow-black rounded-full`} onClick={()=>setUploadType("loop")}>Loop</div>
          </div>

{/* upload box */}

    {!frontendMedia &&  <div className='w-[80%] max-w-[500px] h-[250px] bg-[#0e1316] border-gray-800 border-2 flex flex-col 
                items-center justify-center gap-[8px] mt-[15vh] rounded-2xl cursor-pointer hover:bg-[#353a3d]'
                 onClick={()=>mediaInput.current.click()}>
                  <input type="file" hidden accept={uploadType=="loop"?"video/*":""} ref= {mediaInput} onChange={handleMedia}/>
                  <FiPlusSquare className='text-white w-[30px] h-[30px] cursor-pointer'/>
                 <div className='text-white text-[19px] font-semibold'> upload  {uploadType}</div>
                </div>
                }

{/* if we have frontend media */}
      {frontendMedia &&
        <div className='w-[80%] max-w-[500px] h-[250px]  flex flex-col items-center justify-center  mt-[15vh] '> 
 {/* if mdeia is image*/}
      {mediaType=="image" && 
                <div className='w-[80%] max-w-[500px] h-[250px]  flex flex-col items-center justify-center  mt-[5vh] '>
                    <img src={frontendMedia} alt="" className='h-[60%] rounded-2xl' />
                   {uploadType!="story" &&
                    <input type="text" className='w-full border-gray-400 border-b-2 outline-none 
                    px-[10px] py-[5px] text-white mt-[20px]' placeholder='Write caption' 
                     onChange={(e)=>setCaption(e.target.value) } value={caption}
                    />}
                </div>
              } 
              
      {mediaType=="video" && 
                <div className='w-[80%] max-w-[500px] h-[250px]  flex flex-col items-center justify-center  mt-[5vh] '>
                   <VideoPlayer media={frontendMedia}/>
                   {uploadType!="story" &&
                  //  input box
                    <input type="text" className='w-full border-gray-400 border-b-2 outline-none 
                    px-[10px] py-[5px] text-white mt-[20px]' placeholder='Write caption'
                   onChange={(e)=>setCaption(e.target.value) } value={caption}
                    />}
                </div>
              } 

        </div>
      }


  {/* if frontend have then button will show */}
      { frontendMedia && 
        <button className='px-[10px] w-[60%] max-w-[400px] py-[5px] h-[50px]
           bg-white mt-[50px] cursor-pointer rounded-2xl'
           onClick={handleUpload}>
            {loading?<ClipLoader size= {30} color='black'/>:`Upload ${mediaType}`} </button>
           
        }
          

      {/* lst closing div */}
        <ToastContainer position="top-center" autoClose={2000} />
    </div>
  )
}

export default Upload