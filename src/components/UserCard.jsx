import axios from "axios";
import { useDispatch } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { removeUserFromFeed } from "../utils/feedSlice";
import { useState } from "react";

const UserCard = ({ user }) => {
  const { _id, firstName, lastName, photo, about, skills, age, gender } = user;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const handleRequest = async (status) => {
    if (loading) return;
    setLoading(true);

    try {
      await axios.post(
        `${BASE_URL}/request/send/${status}/${_id}`,
        {},
        { withCredentials: true }
      );
      dispatch(removeUserFromFeed(_id));
    } catch {
      alert("Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-800 text-white rounded-2xl shadow-xl overflow-hidden w-full max-w-sm">
      
      {/* Image */}
      <div className="relative">
        <img
          src={photo}
          alt={`${firstName} ${lastName}`}
          loading="lazy"
          className="w-full h-60 object-cover"
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-4">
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
        {about && (
          <p className="text-sm text-slate-300 line-clamp-3">{about}</p>
        )}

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

        <div className="flex gap-3 pt-3">
          <button
            onClick={() => handleRequest("ignored")}
            className="flex-1 border border-slate-600 text-slate-300 rounded-xl py-2 hover:bg-slate-700 transition"
          >
            ❌ Ignore
          </button>

          <button
            onClick={() => handleRequest("interested")}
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
