import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";

const Login = () => {

  const [email,setEmail]=useState("govindpothuraju2006@gmail.com");
  const [password,setPassword]= useState("Govindha@123");
  const dispatch =useDispatch();
  const navigate=useNavigate();
  const [error,setError] = useState();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL+"/login",
        { email, password },
        { withCredentials: true }
      );
      dispatch(addUser(res.data.user));
      return navigate("/");
    } catch (err) {
        const errorMsg =
          err.response?.data?.message ||
          err.response?.data ||
          "Something went wrong";

        setError(errorMsg);
      }
  };



  return (
  <div className="
    min-h-screen flex items-center justify-center
    bg-gradient-to-br from-sky-100 via-blue-100 to-cyan-200
    relative overflow-hidden
  ">
    {/* Soft background blobs */}
    <div className="absolute w-[420px] h-[420px] bg-sky-300/40 rounded-full blur-[120px] -top-20 -left-20" />
    <div className="absolute w-[420px] h-[420px] bg-blue-300/40 rounded-full blur-[120px] bottom-0 right-0" />

    {/* Login Card */}
    <div className="
      relative z-10 w-[380px] p-8 rounded-2xl
      bg-white/70 backdrop-blur-xl
      border border-white/40
      shadow-[0_25px_60px_rgba(59,130,246,0.25)]
    ">
      {/* Heading */}
      <h2 className="text-3xl font-bold text-slate-800 text-center">
        Welcome Back
      </h2>
      <p className="text-sky-600 text-center mt-1 mb-8">
        Login to continue
      </p>

      {/* Email */}
      <div className="mb-4">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="Email address"
          className="
            w-full px-4 py-3 rounded-xl
            bg-white/80
            border border-sky-200
            text-slate-700 placeholder-slate-400
            focus:outline-none focus:ring-2 focus:ring-sky-400
            transition-all
          "
        />
      </div>

      {/* Password */}
      <div className="mb-6">
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Password"
          className="
            w-full px-4 py-3 rounded-xl
            bg-white/80
            border border-sky-200
            text-slate-700 placeholder-slate-400
            focus:outline-none focus:ring-2 focus:ring-sky-400
            transition-all
          "
        />
      </div>
      {error && (
        <p className="text-red-500 text-sm text-center mb-4">
          {error}
        </p>
      )}
      {/* Button */}
      <button
        onClick={handleLogin}
        className="
          w-full py-3 rounded-xl
          font-semibold text-white
          bg-gradient-to-r from-sky-500 to-blue-600
          shadow-md hover:shadow-lg
          hover:scale-[1.02]
          active:scale-95
          transition-all
        "
      >
        Login
      </button>

      {/* Footer */}
      <p className="text-center text-slate-500 text-sm mt-6">
        Secure • Private • Fast
      </p>
    </div>
  </div>
);

};

export default Login;
