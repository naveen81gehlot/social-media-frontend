import { createSlice } from "@reduxjs/toolkit"

const userSlice = createSlice({
    name:"user",
    initialState:{
        userData:null,
        suggestedUsers:null,
        profileData:null,
        following:[],
        searchData:null,
        notificationData:[]
    },
    reducers:{
        setUserData:(state,action)=>{
            state.userData = action.payload
        },
        setSuggestedUser:(state,action)=>{
            state.suggestedUsers = action.payload
        },
        setProfileData:(state,action)=>{
            state.profileData = action.payload
        },
        setFollowing:(state,action)=>{
            state.following = action.payload
        },
        toggleFollow:(state,action)=>{
            const targetUserId = action.payload
            if(state.following.includes(targetUserId)){
               state.following = state.following.filter(id=>id != targetUserId)
            }else{
                 state.following.push(targetUserId)
            }
        },
         setSearchData:(state,action)=>{
            state.searchData = action.payload
        },
       setNotificationData: (state, action) => {
  if (typeof action.payload === "function") {
    state.notificationData = action.payload(state.notificationData);
  } else {
    state.notificationData = action.payload;
  }
}
    }
})

export const {setUserData , setSuggestedUser,setProfileData,
    toggleFollow,setFollowing,setSearchData,setNotificationData} =  userSlice.actions
export default userSlice.reducer

