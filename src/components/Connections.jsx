import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addConnections } from "../utils/connectionSlice";

const Connections = () => {
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();

  const fetchConnections = async () => {
    try {
      const res = await axios.get(
        `${BASE_URL}/users/connections`,
        { withCredentials: true }
      );

      
      dispatch(addConnections(res.data.data));
    } catch (err) {
      console.error("Fetch connections error:", err);
      dispatch(addConnections([]));
    }
  };

  useEffect(() => {
    fetchConnections();
  }, [dispatch]);

  
  if (connections === null) return null;

  if (connections.length === 0) {
    return (
      <div className="flex justify-center items-center text-3xl text-red-400 pt-20">
        No Connections Found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black pt-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">
          Your Connections
        </h1>

        <div className="grid gap-6 sm:grid-cols-2">
          {connections.map((user) => (
            <div
              key={user._id}
              className="
                p-5 rounded-2xl
                bg-white/10 backdrop-blur-xl
                border border-white/20
                shadow-lg
              "
            >
              <div className="flex items-center gap-4">
                <img
                  src={user.photo}
                  alt={user.firstName}
                  className="w-16 h-16 rounded-full object-cover border border-white/30"
                />

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {user.firstName} {user.lastName}
                  </h2>

                  {user.age && user.gender && (
                    <p className="text-sm text-blue-300">
                      {user.age}, {user.gender}
                    </p>
                  )}
                </div>
              </div>

              <p className="mt-4 text-sm text-white/80">
                {user.about}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Connections;
