import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { setRequests, removeRequest } from "../utils/requestSlice";

const Requests = () => {
  const requests = useSelector((store) => store.requests);
  const dispatch = useDispatch();

  const fetchRequests = async () => {
    try {
      const res = await axios.get(
        `${BASE_URL}/users/requests/received`,
        { withCredentials: true }
      );
      dispatch(setRequests(res.data.data));
    } catch (err) {
      console.error("Fetch error:", err);
      dispatch(setRequests([])); 
    }
  };

  useEffect(() => {
    fetchRequests();
  }, [dispatch]);

  const reviewRequest = async (status, requestId) => {
    try {
      await axios.post(
        `${BASE_URL}/request/review/${status}/${requestId}`,
        {},
        { withCredentials: true }
      );
      dispatch(removeRequest(requestId));
    } catch (err) {
      console.error("Review error:", err);
    }
  };

  if (requests === null) return null;

  if (requests.length === 0) {
    return (
      <div className="flex justify-center items-center text-3xl text-red-400 pt-20">
        No Requests Found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-white text-center mb-10">
          Connection Requests
        </h1>

        <div className="grid gap-6">
          {requests.map((request) => {
            const { firstName, lastName, photo, age, gender, about } =
              request.fromUserId;

            return (
              <div
                key={request._id}
                className="flex flex-col sm:flex-row gap-5 p-5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg"
              >
                <img
                  src={photo}
                  alt="profile"
                  className="w-20 h-20 rounded-full object-cover border border-white/30"
                />

                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-white">
                    {firstName} {lastName}
                  </h2>

                  {age && gender && (
                    <p className="text-blue-300 text-sm">
                      {age}, {gender}
                    </p>
                  )}

                  <p className="text-white/80 mt-2">{about}</p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() =>
                      reviewRequest("rejected", request._id)
                    }
                    className="px-5 py-2 rounded-xl bg-red-500/70 text-white"
                  >
                    Reject
                  </button>

                  <button
                    onClick={() =>
                      reviewRequest("accepted", request._id)
                    }
                    className="px-5 py-2 rounded-xl bg-green-500/80 text-white"
                  >
                    Accept
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Requests;
