import { useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";

const Feed = () => {
  const feed = useSelector((store) => store.feed);
  const dispatch = useDispatch();

  useEffect(() => {
    if (feed !== null) return; // already fetched

    const getFeed = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/feed`, {
          withCredentials: true,
        });

        // Always dispatch, even if empty []
        dispatch(addFeed(res.data.data));
      } catch (err) {
        console.error("Feed error:", err);
        dispatch(addFeed([])); // prevent retry loop
      }
    };

    getFeed();
  }, [feed, dispatch]);

  // Loading
  if (feed === null) {
    return (
      <h1 className="flex justify-center items-center pt-20">
        Loading...
      </h1>
    );
  }

  // No users case (your API case)
  if (feed.length === 0) {
    return (
      <h1 className="flex justify-center items-center pt-20">
        No Users Found
      </h1>
    );
  }

  // Users exist
  return (
    <div className="pt-20 px-4 flex justify-center items-center">
      <UserCard user={feed[0]} />
    </div>
  );
};

export default Feed;
