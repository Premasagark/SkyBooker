import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setLoginStatus, updateToken, updateUser } from "../slicers/AuthSlice";
import api from "../axiosHelper";
import { toast } from "react-toastify";
import passIcon from "../assets/password.svg";
import { assets } from "../assets/assets.js";

const SignUpForm = ({
  title,
  userType = "customer",
  redirectUrl = "/login",
}) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confPassword, setConfPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errNotifier, setErrNotifier] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confPassword) {
      setErrNotifier("Passwords do not match");
      return;
    }
    const tid = toast.loading("Signing up...");
    await api
      .post("/auth/signup", {
        username,
        email,
        password,
        userType,
      })
      .then((response) => {
        dispatch(updateToken(response.data.token));
        dispatch(updateUser(response.data.user));
        dispatch(setLoginStatus(true));
        console.log("Sign Up successful:", response.data);
        toast.update(tid, {
          render: "SignUp Success",
          type: "success",
          isLoading: false,
          autoClose: 2000,
          closeButton: null,
        });
        navigate(redirectUrl);
      })
      .catch((error) => {
        console.error("SignUp Failed:", error);
        toast.update(tid, {
          render: `Sign Up failed: ${error.response.data.message}`,
          type: "error",
          isLoading: false,
          autoClose: 5000,
          closeButton: null,
        });
      });
  };

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };
  const handleConfPasswordChange = (e) => {
    setConfPassword(e.target.value);
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      <div className="min-h-[80vh] bg-linear-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 sm:px-6 lg:px-8 py-8">
        <div
          className="flex flex-col w-full max-w-md mx-auto my-10 p-6 sm:p-8 lg:p-8 items-center justify-center
          border-2 border-slate-200/80 rounded-3xl shadow-2xl bg-white/80 backdrop-blur-sm"
        >
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 sm:gap-6 w-full mx-auto mt-4"
          >
            <h2
              className="text-xl sm:text-xl lg:text-3xl text-center font-bold bg-linear-to-r 
              bg-blue-500 bg-clip-text text-transparent mb-5 pb-2 sm:mb-6"
            >
              {title} Sign Up
            </h2>

            {/* Username Input */}
            <div className="border-2 border-slate-200/80 hover:border-indigo-300/80 px-4 sm:px-5 py-3 rounded-full flex items-center gap-3 mt-1 group transition-all duration-300 bg-slate-50/50 hover:bg-white/80 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-200/50">
              <img src={assets.person_svg} alt="" className=""/>
              <input
                type="text"
                id="username"
                minLength={5}
                maxLength={20}
                className="outline-none text-base sm:text-lg w-full bg-transparent placeholder-slate-400 focus:placeholder-slate-300 transition-colors duration-200"
                placeholder="Username"
                required
                value={username}
                onChange={handleUsernameChange}
              />
            </div>

            {/* Email Input */}
            <div className="border-2 border-slate-200/80 hover:border-indigo-300/80 px-4 sm:px-5 py-3 rounded-full flex items-center gap-3 mt-1 group transition-all duration-300 bg-slate-50/50 hover:bg-white/80 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-200/50">
              <svg
                className="size-5 sm:size-6 text-slate-500 transition-colors duration-200 shrink-0"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2"
                  d="m3.5 5.5 7.893 6.036a1 1 0 0 0 1.214 0L20.5 5.5M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"
                />
              </svg>
              <input
                type="email"
                id="email"
                className="outline-none text-base sm:text-lg w-full bg-transparent placeholder-slate-400 focus:placeholder-slate-300 transition-colors duration-200"
                placeholder="Email Address"
                required
                value={email}
                onChange={handleEmailChange}
              />
            </div>

            {/* Password Input */}
            <div className="relative border-2 border-slate-200/80 hover:border-indigo-300/80 px-4 sm:px-5 py-3 rounded-full flex items-center gap-3 mt-1 group transition-all duration-300 bg-slate-50/50 hover:bg-white/80 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-200/50">
              <img
                src={passIcon}
                alt=""
                className="size-5 sm:size-6 text-slate-500 transition-colors duration-200 shrink-0"
              />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                className="outline-none text-base sm:text-lg w-full bg-transparent placeholder-slate-400 focus:placeholder-slate-300 transition-colors duration-200"
                placeholder="Password"
                required
                value={password}
                onChange={handlePasswordChange}
              />
              <button
                type="button"
                className="text-xs sm:text-sm text-slate-500 font-medium w-fit hover:cursor-pointer 
                  transition-all duration-200 hover:scale-105 shrink-0"
                onClick={toggleShowPassword}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {/* Confirm Password Input */}
            <div className="relative border-2 border-slate-200/80 hover:border-indigo-300/80 px-4 sm:px-5 py-3 rounded-full flex items-center gap-3 mt-1 group transition-all duration-300 bg-slate-50/50 hover:bg-white/80 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-200/50">
              <img
                src={passIcon}
                alt=""
                className="size-5 sm:size-6 text-slate-500 group-hover:text-indigo-500 transition-colors duration-200 shrink-0"
              />
              <input
                type={showPassword ? "text" : "password"}
                id="confPassword"
                className="outline-none text-base sm:text-lg w-full bg-transparent placeholder-slate-400 focus:placeholder-slate-300 transition-colors duration-200"
                placeholder="Confirm Password"
                required
                value={confPassword}
                onChange={handleConfPasswordChange}
              />
              <button
                type="button"
                className="text-xs sm:text-sm text-slate-500 hover:text-indigo-600 font-medium w-fit hover:cursor-pointer 
                  transition-all duration-200 hover:scale-105 shrink-0"
                onClick={toggleShowPassword}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {errNotifier && (
              <span className="text-red-500 text-sm text-center font-medium -mt-2">
                {errNotifier}
              </span>
            )}

            <button
              type="submit"
              className="text-center text-md sm:text-md font-semibold text-white py-3.5 sm:py-4 mt-2
                w-full mx-auto bg-blue-700
                border-2 transition-all duration-300
                hover:cursor-pointer hover:bg-indigo-800
                hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/25 active:scale-95 rounded-full"
            >
              Create Account
            </button>
          </form>

          <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4 w-full text-center">
            <p className="text-sm sm:text-base text-slate-600">
              Already have an account?{" "}
              <button
                type="button"
                className="text-indigo-600 hover:text-indigo-800 font-semibold hover:underline transition-all duration-200
                  hover:scale-105"
                onClick={() => {
                  navigate("/login");
                }}
              >
                Sign In
              </button>
            </p>

            {userType !== "customer" && (
              <p className="text-sm sm:text-base text-slate-600">
                Register as{" "}
                <button
                  type="button"
                  className="text-indigo-600 hover:text-indigo-800 font-semibold hover:underline transition-all duration-200"
                  onClick={() => {
                    navigate("/signup");
                  }}
                >
                  Customer
                </button>
              </p>
            )}

            {userType !== "admin" && (
              <p className="text-sm sm:text-base text-slate-600">
                Register as{" "}
                <button
                  type="button"
                  className="text-indigo-600 hover:text-indigo-800 font-semibold hover:underline transition-all duration-200"
                  onClick={() => {
                    navigate("/Asignup");
                  }}
                >
                  Admin
                </button>
              </p>
            )}

            {userType !== "operator" && (
              <p className="text-sm sm:text-base text-slate-600">
                Register as{" "}
                <button
                  type="button"
                  className="text-indigo-600 hover:text-indigo-800 font-semibold hover:underline transition-all duration-200"
                  onClick={() => {
                    navigate("/Osignup");
                  }}
                >
                  Operator
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUpForm;
