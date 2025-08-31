import { createSlice } from "@reduxjs/toolkit"

const postSlice = createSlice({
    name:"post",
    initialState:{
        postData:[]
        
    },
    reducers:{
        setPostData:(state,action)=>{
            state.postData = action.payload
        },
        addNewPost:(state,action)=>{
            // Add new post to the beginning of the array
            state.postData.unshift(action.payload)
        },
        updatePost:(state,action)=>{
            const {postId, updatedPost} = action.payload
            const index = state.postData.findIndex(post => post._id === postId)
            if(index !== -1) {
                state.postData[index] = updatedPost
            }
        },
        updatePostLikes:(state,action)=>{
            const {postId, likes} = action.payload
            const index = state.postData.findIndex(post => post._id === postId)
            if(index !== -1) {
                state.postData[index].likes = likes
            }
        },
        updatePostComments:(state,action)=>{
            const {postId, comments} = action.payload
            const index = state.postData.findIndex(post => post._id === postId)
            if(index !== -1) {
                state.postData[index].comments = comments
            }
        },
        removePost:(state,action)=>{
            const postId = action.payload
            state.postData = state.postData.filter(post => post._id !== postId)
        }
    }
})

export const {setPostData, addNewPost, updatePost, updatePostLikes, updatePostComments, removePost} =  postSlice.actions
export default postSlice.reducer

