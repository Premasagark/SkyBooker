import { useSelector } from "react-redux";
import api from "../../axiosHelper";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const AllBookings = () => {
  const [bookings, setBookings] = useState([]);

  const user = useSelector((state) => state.auth.user);
  const userId = user?._id || user?.id;

  const fetchBookings = async () => {
    await api.get("/flight/fetch-bookings").then((response) => {
      setBookings(response.data.reverse());
    });
  };
  useEffect(() => {
    fetchBookings();
  }, []);

  const cancelTicket = async (id) => {
    await api.put(`/customer/cancel-ticket/${id}`).then((response) => {
      toast.success("Ticket cancelled!!");
      fetchBookings();
    });
  };

  return (
    <div className="page">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">All Bookings</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-2">
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transition p-5 text-gray-700"
          >
            {/* Booking ID */}
            <p className="text-sm text-gray-600 mb-2">
              <span className="font-semibold text-blue-700">Booking ID:</span>{" "}
              {booking._id}
            </p>

            {/* Two-column layout */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <p>
                <b className="text-blue-700">Mobile:</b> {booking.mobile}
              </p>
              <p>
                <b className="text-blue-700">Email:</b> {booking.email}
              </p>

              <p>
                <b className="text-blue-700">Flight Id:</b> {booking.flightId}
              </p>
              <p>
                <b className="text-blue-700">Flight Name:</b>{" "}
                {booking.flightName}
              </p>

              <p>
                <b className="text-blue-700">From:</b> {booking.departure}
              </p>
              <p>
                <b className="text-blue-700">To:</b> {booking.destination}
              </p>

              {/* Passengers */}
              <div className="col-span-2 mt-2">
                <p className="font-semibold text-blue-700">Passengers:</p>
                <ul className="list-disc ml-6 mt-1 text-gray-600">
                  {booking.passengers.map((p, i) => (
                    <li key={i}>
                      <b>Name:</b> {p.name}, <b>Age:</b> {p.age}
                    </li>
                  ))}
                </ul>
              </div>

              {booking.bookingStatus === "confirmed" && (
                <p className="col-span-2">
                  <b className="text-blue-700">Seats:</b> {booking.seats}
                </p>
              )}

              <p>
                <b className="text-blue-700">Booking Date:</b>{" "}
                {booking.bookingDate.slice(0, 10)}
              </p>
              <p>
                <b className="text-blue-700">Journey Date:</b>{" "}
                {booking.journeyDate.slice(0, 10)}
              </p>

              <p>
                <b className="text-blue-700">Journey Time:</b>{" "}
                {booking.journeyTime}
              </p>
              <p>
                <b className="text-blue-700">Total Price:</b>{" "}
                {booking.totalPrice}
              </p>

              {/* Status */}
              <p
                className={`col-span-2 font-semibold ${
                  booking.bookingStatus === "cancelled"
                    ? "text-red-500"
                    : "text-green-600"
                }`}
              >
                <b>Status:</b> {booking.bookingStatus}
              </p>

              {/* Cancel Button */}
              {booking.bookingStatus === "confirmed" && (
                <div className="col-span-2 flex justify-end mt-3">
                  <button
                    className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
                    onClick={() => cancelTicket(booking._id)}
                  >
                    Cancel Ticket
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllBookings;
