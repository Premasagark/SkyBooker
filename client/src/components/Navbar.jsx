import api from "../axiosHelper";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { handleLogout } from "../slicers/AuthSlice";
import { toast } from "react-toastify";

const customerMenu = [
  { name: "Home", path: "/" },
  { name: "Search", path: "/search" },
  { name: "Bookings", path: "/bookings" },
  { name: "Logout", path: "/" },
];

const adminMenu = [
  { name: "Dashboard", path: "/admin" },
  { name: "Users", path: "/admin/all-users" },
  { name: "All Bookings", path: "/all-bookings" },
  { name: "Manage Flights", path: "/all-flights" },
  { name: "Logout", path: "/" },
];

const operatorMenu = [
  { name: "Dashboard", path: "/flight-admin" },
  { name: "Bookings", path: "/flight-bookings" },
  { name: "Flights", path: "/flights" },
  { name: "Logout", path: "/" },
];

const logoutMenu = [
  { name: "Home", path: "/" },
  { name: "Login", path: "/login" },
];

const Navbar = () => {
  const isLoginedIn = useSelector((state) => state.auth.isLoginedIn);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userType = user?.userType;
  const menuItems = isLoginedIn
    ? userType === "admin"
      ? adminMenu
      : userType === "operator"
      ? operatorMenu
      : customerMenu
    : logoutMenu;

  const capitalizeFirstLetter = (str) => {
    if (typeof str !== "string" || str.length === 0) return str;
    return `(${str.charAt(0).toUpperCase() + str.slice(1)})`;
  };

  const handlePath = async (item) => {
    if (item.name === "Logout") {
      try {
        await api.get("/auth/logout"); // ✅ Fixed API path
        dispatch(handleLogout());
        localStorage.removeItem("userType");
        toast.success("Logout Success", {
          position: "top-right",
          autoClose: 2000,
        });
        navigate("/");
      } catch (err) {
        console.error("Logout failed:", err);
        toast.error("Logout failed");
      }
      return;
    }
    navigate(item.path);
  };

  return (
    <nav className="bg-white/90 backdrop-blur-xl border-b-2 border-slate-200/60 shadow-xl sticky top-0 z-50 px-6 lg:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <div className="size-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl flex items-center justify-center">
            <svg
              className="size-7 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </div>
          <button
            className="font-black text-2xl lg:text-3xl bg-gradient-to-r from-slate-800 via-blue-900 to-indigo-900 bg-clip-text text-transparent hover:scale-105 transition-all duration-300"
            onClick={() => navigate("/")}
          >
            {`SkyBooker ${
              ["admin", "operator"].includes(userType)
                ? capitalizeFirstLetter(userType)
                : ""
            }`}
          </button>
        </div>

        {/* Navigation Menu */}
        <div className="hidden md:flex items-center gap-2 lg:gap-3 xl:gap-4">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              type="button"
              className={`px-4 lg:px-6 py-2.5 lg:py-3 text-sm lg:text-base font-semibold rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-md ${
                item.name === "Logout"
                  ? "bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 hover:shadow-red-500/25"
                  : "bg-white/80 text-slate-800 hover:bg-blue-500/90 hover:text-white hover:shadow-blue-500/20 border border-slate-200/50 hover:border-blue-300/80"
              }`}
              onClick={() => handlePath(item)}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 rounded-xl bg-white/80 hover:bg-blue-500/90 hover:text-white transition-all duration-300 shadow-md">
          <svg
            className="size-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
