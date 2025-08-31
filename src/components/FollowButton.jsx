import axios from 'axios'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { serverUrl } from '../App'
import { setFollowing, setUserData } from '../redux/userSlice'


function FollowButton({targetUserId,tailwind,onFollowChange}) {
  const dispatch = useDispatch();
const { following, userData } = useSelector((state) => state.user)

 // following may contain IDs OR user objects — normalize to IDs
 const followingIds = (following?.length ? following : userData?.following || [])
   .map(u => (typeof u === 'string' ? u : u?._id))
   .filter(Boolean);
 const isFollowing = followingIds.includes(targetUserId);

 //handel follow
  const handleFollow = async () => {
    try {
      const res = await axios.get(
        `${serverUrl}/api/user/follow/${targetUserId}`,
        { withCredentials: true }
      );

       // backend se updated list redux me bhej rhe he
      const updatedFollowing = res.data.updatedCurrentUser.following; // likely user objects array
      dispatch(setFollowing(updatedFollowing));
      // keep userData.following in sync so app ke dusre hisse me turant update ho rhi he 
      if (userData) {
        dispatch(setUserData({ ...userData, following: updatedFollowing }));
      }

      if (onFollowChange) {
        onFollowChange();
      }
    } catch (err) {
      console.log("Error follow/unfollow:", err);
    }
  };


  return (
    <button className={tailwind} onClick={handleFollow}>
{isFollowing?"Following":"Follow"}
    </button>
  )
}

export default FollowButton