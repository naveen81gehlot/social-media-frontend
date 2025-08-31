import { createSlice, current } from "@reduxjs/toolkit"

const storySlice = createSlice({
    name:"story",
    initialState:{
        storyData:[],
        storyList:null,
        currentUserStory:null
    },
    reducers:{
        setStoryData:(state,action)=>{
            state.storyData = action.payload
        },
         setStoryList:(state,action)=>{
            state.storyList = action.payload
        },
        setCurrentUserStory:(state,action)=>{
            state.currentUserStory = action.payload
        },
        addNewStory:(state,action)=>{
            // Add new story to the beginning of the storyList
            if (state.storyList) {
                state.storyList.unshift(action.payload)
            }
        }
    }
})

export const {setStoryData,setStoryList,setCurrentUserStory,addNewStory} =  storySlice.actions
export default storySlice.reducer

