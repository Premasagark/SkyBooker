import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../axiosHelper";

const AdminDash = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [userCount, setUserCount] = useState(0);
  const [bookingCount, setbookingCount] = useState(0);
  const [flightsCount, setFlightsCount] = useState(0);

  const fetchData = async () => {
    await api.get("/admin/fetch-users").then((response) => {
      setUserCount(response.data.length - 1);
      setUsers(
        response.data.filter((user) => user.approval === "not-approved")
      );
    });
    await api.get("/flight/fetch-bookings").then((response) => {
      setbookingCount(response.data.length);
    });
    await api.get("/flight/fetch-flights").then((response) => {
      setFlightsCount(response.data.length);
    });
  };

  useEffect(() => { 
    fetchData();
  }, []);

  const approveRequest = async (id) => {
    try {
      await api.post("/admin/approve-operator", { id }).then((response) => {
        toast.success("Operator approved!!");
        fetchData();
      });
    } catch (err) {
      toast.error("Operator approval failed");
      console.log("Approval error: ", err);
    }
  };

  const rejectRequest = async (id) => {
    try {
      await api.post("/admin/reject-operator", { id }).then((response) => {
        toast.success("Operator rejected!!");
        fetchData();
      });
    } catch (err) {
      toast.error("Operator reject failed");
      console.log("Rejection error: ", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Users Card */}
          <div className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-slate-200/50 hover:shadow-3xl hover:shadow-blue-500/20 transition-all duration-300 cursor-pointer ">
            <div className="flex items-center gap-4 mb-6">
              <div className="size-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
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
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600 uppercase tracking-wider">
                  Total Users
                </p>
                <p className="text-3xl lg:text-4xl font-black text-slate-900">
                  {userCount.toLocaleString()}
                </p>
              </div>
            </div>
            <button
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 px-6 rounded-2xl shadow-xl hover:from-blue-600 hover:to-blue-700 hover:shadow-2xl hover:scale-105 transition-all duration-300 group-hover:bg-blue-500"
              onClick={() => navigate("/admin/all-users")}
            >
              View All
            </button>
          </div>

          {/* Bookings Card */}
          <div className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-slate-200/50 hover:shadow-3xl hover:shadow-blue-500/20 transition-all duration-300 cursor-pointer">
            <div className="flex items-center gap-4 mb-6">
              <div className="size-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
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
                    d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600 uppercase tracking-wider">
                  Total Bookings
                </p>
                <p className="text-3xl lg:text-4xl font-black text-slate-900">
                  {bookingCount.toLocaleString()}
                </p>
              </div>
            </div>
            <button
              className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold py-3 px-6 rounded-2xl shadow-xl hover:from-emerald-600 hover:to-emerald-700 hover:shadow-2xl hover:scale-105 transition-all duration-300"
              onClick={() => navigate("/all-bookings")}
            >
              View All
            </button>
          </div>

          {/* Flights Card */}
          <div className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-slate-200/50 hover:shadow-3xl hover:shadow-blue-500/20 transition-all duration-300 cursor-pointer">
            <div className="flex items-center gap-4 mb-6">
              <div className="size-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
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
              <div>
                <p className="text-sm font-medium text-slate-600 uppercase tracking-wider">
                  Total Flights
                </p>
                <p className="text-3xl lg:text-4xl font-black text-slate-900">
                  {flightsCount.toLocaleString()}
                </p>
              </div>
            </div>
            <button
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold py-3 px-6 rounded-2xl shadow-xl hover:from-indigo-600 hover:to-purple-700 hover:shadow-2xl hover:scale-105 transition-all duration-300"
              onClick={() => navigate("/all-flights")}
            >
              View All
            </button>
          </div>
        </div>

        {/* Operator Applications */}
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-slate-200/50">
          <div className="flex items-center gap-4 mb-8">
            <div className="size-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
              <svg
                className="size-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-3xl font-black bg-gradient-to-r from-slate-800 via-blue-900 to-indigo-900 bg-clip-text text-transparent">
                New Operator Applications
              </h3>
              <p className="text-slate-600 mt-1">
                {users.length} pending requests
              </p>
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {users.length === 0 ? (
              <div className="text-center py-20">
                <svg
                  className="size-24 text-slate-400 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <p className="text-2xl font-semibold text-slate-500">
                  No new requests
                </p>
                <p className="text-slate-400 mt-2">
                  All operators are approved
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {users.map((user) => (
                  <div
                    key={user._id}
                    className="group bg-gradient-to-br from-slate-50 to-blue-50 p-6 rounded-2xl border-2 border-slate-200/50 hover:border-blue-300/80 hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex items-start gap-4 mb-6">
                      <div className="size-16 bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                        <svg
                          className="size-6 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xl font-bold text-slate-900 mb-1 truncate">
                          {user.username}
                        </h4>
                        <p className="text-slate-600 text-sm mb-4 truncate">
                          {user.email}
                        </p>
                        <span className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-800 text-sm font-medium rounded-full">
                          <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                          Pending Approval
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:from-emerald-600 hover:to-emerald-700 hover:shadow-xl hover:scale-105 transition-all duration-300"
                        onClick={() => approveRequest(user._id)}
                      >
                        Approve
                      </button>
                      <button
                        className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:from-red-600 hover:to-red-700 hover:shadow-xl hover:scale-105 transition-all duration-300"
                        onClick={() => rejectRequest(user._id)}
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDash;
