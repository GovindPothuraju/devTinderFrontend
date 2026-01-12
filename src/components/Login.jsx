import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [email, setEmail] = useState("govindpothuraju2006@gmail.com");
  const [password, setPassword] = useState("Govindha@123");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        { email, password },
        { withCredentials: true }
      );
      console.log(res);
      dispatch(addUser(res.data.user));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  const handleSignUp = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, email, password },
        { withCredentials: true }
      );
      console.log(res)
      dispatch(addUser(res.data.user));
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 via-blue-100 to-cyan-200 relative overflow-hidden">

      {/* Glow blobs */}
      <div className="absolute w-[500px] h-[500px] bg-sky-400/40 rounded-full blur-[140px] -top-32 -left-32" />
      <div className="absolute w-[500px] h-[500px] bg-blue-400/40 rounded-full blur-[140px] bottom-0 right-0" />

      {/* Glass Card */}
      <div className="relative z-10 w-[400px] p-8 rounded-3xl bg-white/30 backdrop-blur-2xl border border-white/40 shadow-[0_30px_80px_rgba(59,130,246,0.35)] transition-all duration-500">

        <h2 className="text-3xl font-bold text-slate-800 text-center">
          {isLoginForm ? "Welcome Back 👋" : "Create Account ✨"}
        </h2>

        <p className="text-center text-sky-700 mt-2 mb-8">
          {isLoginForm
            ? "Login to continue to devTinder"
            : "Signup and start matching developers"}
        </p>

        {/* Signup Fields */}
        {!isLoginForm && (
          <div className="grid grid-cols-2 gap-4 animate-fadeIn">
            <Input value={firstName} setValue={setFirstName} placeholder="First Name" />
            <Input value={lastName} setValue={setLastName} placeholder="Last Name" />
          </div>
        )}

        {/* Email */}
        <Input
          value={email}
          setValue={setEmail}
          placeholder="Email Address"
          type="email"
        />

        {/* Password */}
        <Input
          value={password}
          setValue={setPassword}
          placeholder="Password"
          type="password"
        />

        {error && (
          <p className="text-red-500 text-sm text-center mt-2">{error}</p>
        )}

        {/* CTA Button */}
        <button
          onClick={isLoginForm ? handleLogin : handleSignUp}
          className="w-full mt-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-sky-500 to-blue-600 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-300"
        >
          {isLoginForm ? "Login" : "Create Account"}
        </button>

        {/* Toggle */}
        <p
          className="text-center mt-6 text-slate-600 cursor-pointer hover:text-blue-600 transition"
          onClick={() => {
            setIsLoginForm(!isLoginForm);
            setError("");
          }}
        >
          {isLoginForm
            ? "New here? Create an account"
            : "Already have an account? Login"}
        </p>

        <p className="text-center text-xs text-slate-500 mt-6">
          Secure • Private • Premium Experience
        </p>
      </div>
    </div>
  );
};

/* Reusable Input */
const Input = ({ value, setValue, placeholder, type = "text" }) => (
  <div className="mt-4">
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
      type={type}
      placeholder={placeholder}
      className="w-full px-4 py-3 rounded-xl bg-white/70 border border-white/50 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white transition-all duration-300"
    />
  </div>
);

export default Login;
