import { useEffect, useState } from "react";
import api from "../../axiosHelper";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const userData = useSelector((state) => state.auth.user);
  const userId = userData?._id || userData?.id;

  const fetchBookings = async () => {
    await api
      .get("/flight/fetch-bookings")
      .then((response) => {
        setBookings(response.data.reverse());
      })
      .catch((err) => console.log("fetchbooking error : ", err));
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const cancelTicket = async (id) => {
    await api.put(`/customer/cancel-ticket/${id}`).then(() => {
      toast.success("Ticket cancelled!!");
      fetchBookings();
    });
  };

  return (
    <div className="page">
      <h1 className="text-3xl text-blue-700 font-bold mb-4">My Bookings</h1>

      <div className="p-2 grid grid-cols-1 md:grid-cols-2 gap-6">
        {bookings
          .filter((booking) => booking.user === userId)
          .map((booking) => {
            return (
              <div
                key={booking._id}
                className="rounded-2xl bg-white border border-gray-200 shadow-xl p-5 text-blue-900 transition hover:shadow-2xl"
              >
                {/* Booking ID */}
                <p className="mb-3 text-sm text-gray-500 font-medium">
                  Booking ID:{" "}
                  <span className="font-semibold text-blue-700">
                    {booking._id}
                  </span>
                </p>

                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-gray-700 text-sm">
                  <p>
                    <b>Mobile:</b> {booking.mobile}
                  </p>
                  <p>
                    <b>Email:</b> {booking.email}
                  </p>

                  <p>
                    <b>Flight ID:</b> {booking.flightId}
                  </p>
                  <p>
                    <b>Flight Name:</b> {booking.flightName}
                  </p>

                  <p>
                    <b>From:</b> {booking.departure}
                  </p>
                  <p>
                    <b>To:</b> {booking.destination}
                  </p>

                  {/* Passengers */}
                  <div className="col-span-2 mt-2 bg-blue-50 p-3 rounded-xl">
                    <p className="font-semibold mb-1 text-blue-800">
                      Passengers:
                    </p>
                    <ol className="list-decimal pl-6 space-y-1">
                      {booking.passengers.map((passenger, i) => (
                        <li key={i}>
                          <b>{passenger.name}</b> (Age: {passenger.age})
                        </li>
                      ))}
                    </ol>

                    {booking.bookingStatus === "confirmed" && (
                      <p className="mt-2">
                        <b>Seats:</b> {booking.seats}
                      </p>
                    )}
                  </div>

                  <p>
                    <b>Booking Date:</b> {booking.bookingDate.slice(0, 10)}
                  </p>
                  <p>
                    <b>Journey Date:</b> {booking.journeyDate.slice(0, 10)}
                  </p>

                  <p>
                    <b>Journey Time:</b> {booking.journeyTime}
                  </p>
                  <p>
                    <b>Total Price:</b> ₹{booking.totalPrice}
                  </p>

                  {/* Status */}
                  <p
                    className={`col-span-2 font-semibold mt-1 ${
                      booking.bookingStatus === "cancelled"
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    Booking Status: {booking.bookingStatus}
                  </p>

                  {/* Cancel Button */}
                  {booking.bookingStatus === "confirmed" && (
                    <div className="col-span-2 flex justify-end mt-2">
                      <button
                        onClick={() => cancelTicket(booking._id)}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                      >
                        Cancel Ticket
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Bookings;
