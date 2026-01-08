import axios from "axios";
import { useDispatch } from "react-redux";
import { BASE_URL } from "../utils/constants";
import {removeUserFromFeed} from "../utils/feedSlice";


const UserCard = ({user})=>{
  const {_id ,firstName,lastName,photo,about,skills,age,gender}= user;
  const dispatch =useDispatch();

  const handleRequest= async(status,userId)=>{
      try{
        const res= await axios.post(BASE_URL+"/request/send/"+status+"/"+userId,
          {},
          {withCredentials:true}
        )
        dispatch(removeUserFromFeed(userId));
      }catch(err){
        return err.message;
      }
  }
  return (
    <div className="bg-slate-800 text-white rounded-2xl shadow-xl overflow-hidden w-full max-w-sm mx-auto">
      
      {/* Profile Image */}
      <div className="relative">
        <img
          src={photo}
          alt={`${firstName} ${lastName}`}
          className="w-full h-60 object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <h2 className="text-xl font-semibold">
            {firstName} {lastName}
            {age && <span className="text-slate-300 text-sm">, {age}</span>}
          </h2>
          {gender && (
            <p className="text-xs text-slate-300 capitalize">{gender}</p>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* About */}
        {about && (
          <p className="text-sm text-slate-300 line-clamp-3">
            {about}
          </p>
        )}

        {/* Skills */}
        {skills?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {skills.slice(0, 5).map((skill, idx) => (
              <span
                key={idx}
                className="bg-blue-600/20 text-blue-400 text-xs px-3 py-1 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-3">
          <button
            onClick={()=>handleRequest("ignored",_id)}
            className="flex-1 border border-slate-600 text-slate-300 rounded-xl py-2 hover:bg-slate-700 transition"
          >
            ❌ Ignore
          </button>

          <button
            onClick={()=>handleRequest("interested",_id)}
            className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl py-2 hover:opacity-90 transition"
          >
            🤝 Connect
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;