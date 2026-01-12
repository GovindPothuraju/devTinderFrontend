import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate} from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";

const NavBar = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await axios.post(
      `${BASE_URL}/logout`,
      {},
      { withCredentials: true }
    );
    dispatch(addUser(null));
    navigate("/login", { replace: true });
  };

  if (!user) return null;

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50
      px-6 py-3 flex items-center justify-between
      bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900
      shadow-lg backdrop-blur-md border-b border-blue-800"
    >
      {/* Left: Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
          C
        </div>
        <h1 className="text-xl font-semibold text-white tracking-wide">
          Connect<span className="text-sky-400">a</span>
        </h1>
      </div>

      {/* Right: Profile */}
      <div className="flex items-center gap-4">
        <div className="text-slate-200 text-sm hidden md:block">
          Welcome <span className="font-semibold text-white">{user.firstName}</span>
        </div>

        <div className="relative">
          {/* Avatar */}
          <img
            onClick={() => setOpen(!open)}
            src={user.photo || "https://i.pravatar.cc/150"}
            alt="profile"
            className="w-10 h-10 rounded-full border-2 border-sky-400
            cursor-pointer hover:scale-105 transition-transform"
          />

          {/* Dropdown */}
          <div
            className={`absolute right-0 mt-3 w-48 rounded-2xl z-50
            bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900
            border border-blue-800 shadow-2xl backdrop-blur-xl
            transform transition-all duration-200 origin-top-right
            ${
              open
                ? "scale-100 opacity-100"
                : "scale-95 opacity-0 pointer-events-none"
            }`}
          >
            <div className="px-4 py-3 border-b border-blue-800">
              <p className="text-sm text-slate-400">Signed in as</p>
              <p className="text-sm font-semibold text-white truncate">
                {user.firstName}
              </p>
            </div>

            <ul className="py-2">
            
                <li>
                  <button
                    onClick={() => {
                      setOpen(false);
                      navigate("/profile");
                    }}
                    className="w-full text-left px-4 py-2 text-slate-200
                    hover:bg-blue-900/50 hover:text-white transition"
                  >
                    👤 Profile
                  </button>
                </li>
              

               <li>
                  <button
                    onClick={() => {
                      setOpen(false);
                      navigate("/");
                    }}
                    className="w-full text-left px-4 py-2 text-slate-200
                    hover:bg-blue-900/50 hover:text-white transition"
                  >
                    🏠 Feed
                  </button>
                </li>
              
              
                <li>
                  <button
                    onClick={() => {
                      setOpen(false);
                      navigate("/connections");
                    }}
                    className="w-full text-left px-4 py-2 text-slate-200
                    hover:bg-blue-900/50 hover:text-white transition"
                  >
                    🏠 Connections
                  </button>
                </li>

                 <li>
                  <button
                    onClick={() => {
                      setOpen(false);
                      navigate("/requests");
                    }}
                    className="w-full text-left px-4 py-2 text-slate-200
                    hover:bg-blue-900/50 hover:text-white transition"
                  >
                    🏠 Requests
                  </button>
                </li>
              

              <li>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-red-400
                  hover:bg-red-500/10 transition"
                >
                  🚪 Logout
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
