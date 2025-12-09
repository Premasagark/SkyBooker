import { useState, useEffect } from "react";
import api from "../../axiosHelper";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const NewFlight = () => {
  const userData = useSelector((state) => state.auth.user);

  const [flightName, setFlightName] = useState("");
  const [flightId, setFlightId] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [startTime, setStartTime] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [totalSeats, setTotalSeats] = useState("");
  const [basePrice, setBasePrice] = useState("");

  // ✅ Fix: Set flightName from userData safely
  useEffect(() => {
    if (userData?.username) {
      setFlightName(userData.username);
    }
  }, [userData]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const inputs = {
      flightName,
      flightId,
      origin,
      destination,
      departureTime: startTime,
      arrivalTime,
      basePrice: parseFloat(basePrice),
      totalSeats: parseInt(totalSeats),
    };

    try {
      // ✅ Fixed API path
      await api.post("/flight/add-Flight", inputs);
      toast.success("Flight added successfully!!");

      // Reset form
      setFlightName(userData?.username || "");
      setFlightId("");
      setOrigin("");
      setDestination("");
      setStartTime("");
      setArrivalTime("");
      setTotalSeats("");
      setBasePrice("");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add flight");
      console.error("Add flight error:", error);
    }
  };

  // Loading state while userData loads
  if (!userData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="size-12 mx-auto mb-4 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin"></div>
          <p className="text-lg text-slate-600 font-semibold">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {userData.approval === "not-approved" ? (
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-200/50 p-12 rounded-3xl shadow-2xl text-center max-w-2xl mx-auto">
            <div className="size-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
              <svg
                className="size-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h3 className="text-3xl font-black text-orange-800 mb-4">
              Approval Required!
            </h3>
            <p className="text-xl text-orange-700 font-semibold leading-relaxed">
              Your application is under processing. It needs approval from the
              administrator. Kindly be patient!
            </p>
          </div>
        ) : (
          <div className="bg-white/80 backdrop-blur-sm p-8 lg:p-12 rounded-3xl shadow-2xl border-2 border-slate-200/50">
            <div className="flex items-center gap-4 mb-8">
              <div className="size-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
                <svg
                  className="size-8 text-white"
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
                <h2 className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-slate-800 via-blue-900 to-indigo-900 bg-clip-text text-transparent">
                  Add New Flight
                </h2>
                <p className="text-slate-600 text-lg mt-2">
                  Create a new flight schedule
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Flight Name & ID */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="relative group">
                  <input
                    type="text"
                    className="w-full px-5 py-4 text-lg border-2 border-slate-200/80 rounded-2xl bg-slate-50/50 focus:bg-white peer transition-all duration-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-200/50 group-hover:border-slate-300/80"
                    value={flightName}
                    onChange={(e) => setFlightName(e.target.value)}
                    disabled
                  />
                  <label className="absolute text-sm text-slate-500/80 bg-white/90 px-3 py-1 rounded-xl -top-2 left-4 peer-focus:text-blue-600 transition-all duration-300">
                    Flight Name
                  </label>
                </div>
                <div className="relative group">
                  <input
                    type="text"
                    className="w-full px-5 py-4 text-lg border-2 border-slate-200/80 rounded-2xl bg-slate-50/50 focus:bg-white peer transition-all duration-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-200/50 group-hover:border-slate-300/80"
                    placeholder="AI-123"
                    value={flightId}
                    onChange={(e) => setFlightId(e.target.value)}
                    required
                  />
                  <label className="absolute text-sm text-slate-500/80 bg-white/90 px-3 py-1 rounded-xl -top-2 left-4 peer-focus:text-blue-600 transition-all duration-300">
                    Flight ID
                  </label>
                </div>
              </div>

              {/* Origin & Departure Time */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="relative group">
                  <select
                    className="w-full px-5 py-4 text-lg border-2 border-slate-200/80 rounded-2xl bg-slate-50/50 focus:bg-white peer appearance-none transition-all duration-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-200/50 group-hover:border-slate-300/80"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    required
                  >
                    <option value="" disabled>
                      Select Origin
                    </option>
                    <option>Chennai</option>
                    <option>Bangalore</option>
                    <option>Hyderabad</option>
                    <option>Mumbai</option>
                    <option>Delhi</option>
                    <option>Pune</option>
                    <option>Kolkata</option>
                    <option>Jaipur</option>
                  </select>
                  <label className="absolute text-sm text-slate-500/80 bg-white/90 px-3 py-1 rounded-xl -top-2 left-4 peer-focus:text-blue-600 transition-all duration-300">
                    Origin City
                  </label>
                </div>
                <div className="relative group">
                  <input
                    type="time"
                    className="w-full px-5 py-4 text-lg border-2 border-slate-200/80 rounded-2xl bg-slate-50/50 focus:bg-white peer transition-all duration-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-200/50 group-hover:border-slate-300/80"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    required
                  />
                  <label className="absolute text-sm text-slate-500/80 bg-white/90 px-3 py-1 rounded-xl -top-2 left-4 peer-focus:text-blue-600 transition-all duration-300">
                    Departure Time
                  </label>
                </div>
              </div>

              {/* Destination & Arrival Time */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="relative group">
                  <select
                    className="w-full px-5 py-4 text-lg border-2 border-slate-200/80 rounded-2xl bg-slate-50/50 focus:bg-white peer appearance-none transition-all duration-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-200/50 group-hover:border-slate-300/80"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    required
                  >
                    <option value="" disabled>
                      Select Destination
                    </option>
                    <option>Chennai</option>
                    <option>Bangalore</option>
                    <option>Hyderabad</option>
                    <option>Mumbai</option>
                    <option>Delhi</option>
                    <option>Pune</option>
                    <option>Kolkata</option>
                    <option>Jaipur</option>
                  </select>
                  <label className="absolute text-sm text-slate-500/80 bg-white/90 px-3 py-1 rounded-xl -top-2 left-4 peer-focus:text-blue-600 transition-all duration-300">
                    Destination City
                  </label>
                </div>
                <div className="relative group">
                  <input
                    type="time"
                    className="w-full px-5 py-4 text-lg border-2 border-slate-200/80 rounded-2xl bg-slate-50/50 focus:bg-white peer transition-all duration-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-200/50 group-hover:border-slate-300/80"
                    value={arrivalTime}
                    onChange={(e) => setArrivalTime(e.target.value)}
                    required
                  />
                  <label className="absolute text-sm text-slate-500/80 bg-white/90 px-3 py-1 rounded-xl -top-2 left-4 peer-focus:text-blue-600 transition-all duration-300">
                    Arrival Time
                  </label>
                </div>
              </div>

              {/* Seats & Price */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="relative group">
                  <input
                    type="number"
                    min="1"
                    className="w-full px-5 py-4 text-lg border-2 border-slate-200/80 rounded-2xl bg-slate-50/50 focus:bg-white peer transition-all duration-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-200/50 group-hover:border-slate-300/80"
                    value={totalSeats}
                    onChange={(e) => setTotalSeats(e.target.value)}
                    placeholder="150"
                    required
                  />
                  <label className="absolute text-sm text-slate-500/80 bg-white/90 px-3 py-1 rounded-xl -top-2 left-4 peer-focus:text-blue-600 transition-all duration-300">
                    Total Seats
                  </label>
                </div>
                <div className="relative group">
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    className="w-full px-5 py-4 text-lg border-2 border-slate-200/80 rounded-2xl bg-slate-50/50 focus:bg-white peer transition-all duration-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-200/50 group-hover:border-slate-300/80"
                    value={basePrice}
                    onChange={(e) => setBasePrice(e.target.value)}
                    placeholder="5000"
                    required
                  />
                  <label className="absolute text-sm text-slate-500/80 bg-white/90 px-3 py-1 rounded-xl -top-2 left-4 peer-focus:text-blue-600 transition-all duration-300">
                    Base Price (₹)
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 text-white font-black text-xl py-6 px-8 rounded-3xl shadow-2xl hover:from-indigo-700 hover:to-blue-700 hover:shadow-3xl hover:shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-all duration-300 mx-auto block"
              >
                Add Flight Now ✈️
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewFlight;
