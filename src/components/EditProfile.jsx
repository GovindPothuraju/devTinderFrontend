import { useState } from "react";
import UserCard from "./UserCard";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user.firstName || "");
  const [lastName, setLastName] = useState(user.lastName || "");
  const [photo, setPhoto] = useState(user.photo || "");
  const [age, setAge] = useState(user.age || "");
  const [gender, setGender] = useState(user.gender || "");
  const [about, setAbout] = useState(user.about || "");
  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);
  const MAX_ABOUT_CHARS = 200;
  const MIN_ABOUT_CHARS = 10;
  const [aboutError, setAboutError] = useState("");


  const dispatch = useDispatch();

  const saveProfile = async () => {
    setError("");
    setShowToast(false);

    try {
      const res = await axios.patch(
        `${BASE_URL}/profile/edit`,
        { firstName, lastName, photo, age, gender, about },
        { withCredentials: true }
      );

      dispatch(addUser(res.data.data));
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Something went wrong"
      );
    }
  };

  const handleAboutChange = (e) => {
  const value = e.target.value;

  if (value.length > MAX_ABOUT_CHARS) return;

  setAbout(value);

  if (value.length > 0 && value.length < MIN_ABOUT_CHARS) {
    setAboutError("About must be at least 10 characters");
  } else {
    setAboutError("");
  }
};

  return (
    <>
      {/* PAGE WRAPPER */}
      <div
        className="
          min-h-screen pt-20 pb-10 px-4
          bg-gradient-to-br from-[#0F172A] via-[#0B1F44] to-[#1E3A8A]
        "
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-10">

            {/* FORM */}
            <div className="w-full lg:w-1/2">
              <div className="
                bg-white/10 backdrop-blur-xl
                border border-blue-400/30
                rounded-3xl p-8
                shadow-2xl shadow-blue-500/20
              ">
                <h2 className="text-3xl font-bold text-center text-blue-100 mb-8">
                  Edit Profile
                </h2>

                {/* First Name */}
                <label className="block mb-5">
                  <span className="text-sm font-semibold text-blue-200 mb-1 block">
                    First Name
                  </span>
                  <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full h-14 px-4 rounded-xl bg-white/10 text-white
                    border border-blue-400/40 focus:ring-4 focus:ring-blue-500/30"
                  />
                </label>

                {/* Last Name */}
                <label className="block mb-5">
                  <span className="text-sm font-semibold text-blue-200 mb-1 block">
                    Last Name
                  </span>
                  <input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full h-14 px-4 rounded-xl bg-white/10 text-white
                    border border-blue-400/40 focus:ring-4 focus:ring-blue-500/30"
                  />
                </label>

                {/* Photo */}
                <label className="block mb-5">
                  <span className="text-sm font-semibold text-blue-200 mb-1 block">
                    Photo URL
                  </span>
                  <input
                    value={photo}
                    onChange={(e) => setPhoto(e.target.value)}
                    className="w-full h-14 px-4 rounded-xl bg-white/10 text-white
                    border border-blue-400/40 focus:ring-4 focus:ring-blue-500/30"
                  />
                </label>

                {/* Age */}
                <label className="block mb-5">
                  <span className="text-sm font-semibold text-blue-200 mb-1 block">
                    Age
                  </span>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full h-14 px-4 rounded-xl bg-white/10 text-white
                    border border-blue-400/40 focus:ring-4 focus:ring-blue-500/30"
                  />
                </label>

                {/* Gender */}
                <label className="block mb-5">
                  <span className="text-sm font-semibold text-blue-200 mb-1 block">
                    Gender
                  </span>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full h-14 px-4 rounded-xl bg-white/10 text-white
                    border border-blue-400/40 focus:ring-4 focus:ring-blue-500/30"
                  >
                    <option value="" className="text-black">Select gender</option>
                    <option value="male" className="text-black">Male</option>
                    <option value="female" className="text-black">Female</option>
                    <option value="other" className="text-black">Other</option>
                  </select>
                </label>

                {/* About */}
                <label className="block mb-6">
                  <span className="text-sm font-semibold text-blue-200 mb-1 block">
                    About
                  </span>

                  <textarea
                    rows={3}
                    value={about}
                    onChange={handleAboutChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white/10 text-white
                      border resize-none transition-all
                      ${
                        aboutError
                          ? "border-red-400 focus:ring-red-500/40"
                          : "border-blue-400/40 focus:ring-4 focus:ring-blue-500/30"
                      }`}
                  />

                  {/* Bottom row */}
                  <div className="flex justify-between mt-1 text-xs">
                    <span className={aboutError ? "text-red-400" : "text-blue-300"}>
                      {aboutError || "Tell something about yourself"}
                    </span>

                    <span
                      className={`${
                        about.length > MAX_ABOUT_CHARS - 20
                          ? "text-red-400"
                          : "text-blue-300"
                      }`}
                    >
                      {about.length}/{MAX_ABOUT_CHARS}
                    </span>
                  </div>
                </label>


                {error && (
                  <p className="text-red-400 text-sm text-center mb-4">{error}</p>
                )}

                <button
                  onClick={saveProfile}
                  className="w-full h-14 rounded-2xl
                  bg-gradient-to-r from-blue-600 to-sky-400
                  text-white font-bold text-lg hover:scale-[1.02] transition"
                >
                  💾 Save Profile
                </button>
              </div>
            </div>

            {/* PREVIEW */}
            <div className="w-full lg:w-1/2 flex justify-center">
              <UserCard
                user={{ firstName, lastName, photo, age, gender, about }}
                preview
              />
            </div>

          </div>
        </div>
      </div>

      {/* TOAST */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50">
          <div className="bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-xl">
            Profile saved successfully
          </div>
        </div>
      )}
    </>
  );
};

export default EditProfile;
