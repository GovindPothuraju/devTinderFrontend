import React from "react";

const NavBar = () => {
  return (
    <nav className="w-full px-6 py-3 flex items-center justify-between
      bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900
      shadow-lg backdrop-blur-md border-b border-blue-800">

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
      <div className="flex items-center gap-3 cursor-pointer group">
        <img
          src="https://i.pravatar.cc/300"
          alt="profile"
          className="w-10 h-10 rounded-full border-2 border-sky-400
          group-hover:scale-105 transition-transform duration-200"
        />
      </div>

    </nav>
  );
};

export default NavBar;
