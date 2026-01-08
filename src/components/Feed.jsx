import { useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";
import { useSelector } from "react-redux";

const Feed=()=>{
  const feed = useSelector((store)=>store.feed)
  const dispatch=useDispatch();

  const getFeed = async ()=>{
    if(feed) return;
    try{
      const res = await axios.get(BASE_URL+'/feed',{withCredentials:true});
      dispatch(addFeed(res.data.data));
    }catch(err){
      console.error(
        "Feed Fetch Error:",
        err.response?.data?.message || err.message
      );
    }
  };

  useEffect(()=>{getFeed()},[])

  if(!feed) return;

  if(feed.length <= 0){
    return <h1 className="flex justify-center items-center">No Users Found</h1>
  }
  return(
    feed && (
      <div>
        <UserCard user={feed[0]}/>
      </div>
    )
  )
}
export default Feed;