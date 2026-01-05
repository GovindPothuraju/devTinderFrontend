import React, { useState } from "react";
import axios from "axios";

const Login = () => {

  const [email,setEmail]=useState("govindpothuraju2006@gmail.com");
  const [password,setPassword]= useState("Govindha@123");

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        "https://devtinder-backend-buqu.onrender.com/login",
        { email, password },
        { withCredentials: true }
      );

      setEmail("");
      setPassword("");
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };



  return (
    <div
      className="min-h-screen flex items-center justify-center
      bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900
      relative overflow-hidden"
    >
      {/* Background Aura */}
      <div
        className="absolute w-[500px] h-[500px] bg-blue-600/30
        rounded-full blur-[140px] animate-pulse"
      />

      {/* Glass Login Card */}
      <div
        className="relative z-10 w-[380px] p-8 rounded-2xl
        bg-white/10 backdrop-blur-xl border border-white/20
        shadow-[0_0_60px_rgba(56,189,248,0.25)]
        transition-all duration-500 hover:scale-[1.02]"
      >
        {/* Heading */}
        <h2 className="text-3xl font-semibold text-white text-center mb-2">
          Welcome Back
        </h2>
        <p className="text-sky-300 text-center mb-8">
          Login to continue chatting
        </p>

        {/* Email Input */}
        <div className="mb-5">
          <input
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            type="email"
            placeholder="Email address"
            className="
              w-full px-4 py-3 rounded-xl bg-transparent
              border border-white/20
              text-white placeholder-white/40
              cursor-text
              focus:outline-none focus:border-sky-400
              focus:shadow-[0_0_20px_rgba(56,189,248,0.5)]
              transition-all duration-300
            "
          />
        </div>
        {/* Password Input */}
        <div className="mb-6">
          <input
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            type="text"
            placeholder="Password"
            className="
              w-full px-4 py-3 rounded-xl bg-transparent
              border border-white/20
              text-white placeholder-white/40
              cursor-text
              focus:outline-none focus:border-sky-400
              focus:shadow-[0_0_20px_rgba(56,189,248,0.5)]
              transition-all duration-300
            "
          />
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="
            w-full py-3 rounded-xl
            font-semibold text-white
            bg-gradient-to-r from-sky-500 to-blue-700
            shadow-lg shadow-blue-900/50
            cursor-pointer
            hover:shadow-[0_0_30px_rgba(56,189,248,0.8)]
            hover:scale-[1.02]
            active:scale-95
            transition-all duration-300
          "
        >
          Login
        </button>

        {/* Footer Text */}
        <p className="text-center text-white/40 text-sm mt-6">
          Secure • Private • Real-time
        </p>
      </div>
    </div>
  );
};

export default Login;
