import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../axiosHelper";
import { useDispatch, useSelector } from "react-redux";
import { setTicketBookingDate } from "../slicers/AuthSlice";

const SearchPage = () => {
  const [error, setError] = useState("");
  const [checkBox, setCheckBox] = useState(false);
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState();
  const [returnDate, setReturnDate] = useState();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userDate = useSelector((state) => state.auth.user);

  const [Flights, setFlights] = useState([]);
  const fetchFlights = async () => {
    if (checkBox) {
      if (
        departure !== "" &&
        destination !== "" &&
        departureDate &&
        returnDate
      ) {
        const date = new Date();
        const date1 = new Date(departureDate);
        const date2 = new Date(returnDate);
        if (date1 > date && date2 > date1) {
          setError("");
          await api.get("/flight/fetch-flights").then((response) => {
            setFlights(response.data);
            console.log(response.data);
          });
        } else {
          setError("Please check the dates");
        }
      } else {
        setError("Please fill all the inputs");
      }
    } else {
      if (departure !== "" && destination !== "" && departureDate) {
        const date = new Date();
        const date1 = new Date(departureDate);
        if (date1 >= date) {
          setError("");
          await api.get("/flight/fetch-flights").then((response) => {
            setFlights(response.data);
            console.log(response.data);
          });
        } else {
          setError("Please check the dates");
        }
      } else {
        setError("Please fill all the inputs");
      }
    }
  };

  const userId = userDate?._id || userDate?.id;

  const handleTicketBooking = async (id, origin, destination) => {
    if (userId) {
      if (origin === departure) {
        dispatch(setTicketBookingDate(departureDate));
        navigate(`/book-flight/${id}`);
      } else if (destination === departure) {
        dispatch(setTicketBookingDate(returnDate));
        navigate(`/book-flight/${id}`);
      }
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="home-page min-h-screen p-4">
      {/* Header */}
      <div className="mt-10 px-10 max-w-4xl">
        <h1 className="text-4xl font-bold mb-3 text-white">
          Find your flight and explore the world with us!
        </h1>
        <p className="text-lg text-center text-gray-500">
          Discover amazing destinations and book your perfect journey
          effortlessly.
        </p>
      </div>

      {/* Search Box */}
      <div className="mx-2 mt-8 p-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-xl">
        {/* Return checkbox */}
        <div className="mb-4 flex items-center text-gray-800 gap-2">
          <input
            type="checkbox"
            className="accent-blue-500 w-5 h-5"
            onChange={(e) => setCheckBox(e.target.checked)}
          />
          <label className="text-md">Return Journey</label>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Departure */}
          <div className="relative">
            <label className="text-sm text-gray-800 font-bold mb-1 block">
              Departure City
            </label>
            <select
              className="w-full bg-white rounded-lg p-3 text-black"
              value={departure}
              onChange={(e) => setDeparture(e.target.value)}
            >
              <option value="" disabled>
                Select
              </option>
              <option value="Chennai">Chennai</option>
              <option value="Banglore">Banglore</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Indore">Indore</option>
              <option value="Delhi">Delhi</option>
              <option value="Pune">Pune</option>
              <option value="Trivendrum">Trivendrum</option>
              <option value="Bhopal">Bhopal</option>
              <option value="Kolkata">Kolkata</option>
              <option value="varanasi">Varanasi</option>
              <option value="Jaipur">Jaipur</option>
            </select>
          </div>

          {/* Destination */}
          <div className="relative">
            <label className="text-sm text-gray-800 font-bold mb-1 block">
              Destination City
            </label>
            <select
              className="w-full bg-white rounded-lg p-3 text-black"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            >
              <option value="" disabled>
                Select
              </option>
              <option value="Chennai">Chennai</option>
              <option value="Banglore">Banglore</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Indore">Indore</option>
              <option value="Delhi">Delhi</option>
              <option value="Pune">Pune</option>
              <option value="Trivendrum">Trivendrum</option>
              <option value="Bhopal">Bhopal</option>
              <option value="Kolkata">Kolkata</option>
              <option value="varanasi">Varanasi</option>
              <option value="Jaipur">Jaipur</option>
            </select>
          </div>

          {/* Journey date */}
          <div className="relative">
            <label className="text-sm ttext-gray-800 font-bold mb-1 block">
              Journey Date
            </label>
            <input
              type="date"
              className="w-full bg-white rounded-lg p-3 text-black"
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
            />
          </div>

          {/* Return date */}
          {checkBox && (
            <div className="relative">
              <label className="text-sm text-gray-800 font-bold mb-1 block">
                Return Date
              </label>
              <input
                type="date"
                className="w-full bg-white rounded-lg p-3 text-black"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </div>
          )}

          {/* Search Button */}
          <div className="flex items-end">
            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl px-5 py-3 transition-all shadow-md"
              onClick={fetchFlights}
            >
              Search
            </button>
          </div>
        </div>

        {/* Error */}
        <p className="text-red-400 mt-3">{error}</p>
      </div>

      {/* Flights List */}
      {Flights.length > 0 && (
        <>
          <h2 className="mt-10 text-2xl font-semibold text-white px-4">
            Available Flights
          </h2>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
            {Flights.filter(
              (Flight) =>
                (Flight.origin === departure &&
                  Flight.destination === destination) ||
                (checkBox &&
                  Flight.origin === destination &&
                  Flight.destination === departure)
            ).map((Flight) => (
              <div
                key={Flight._id}
                className="bg-white p-5! rounded-2xl shadow-lg border border-gray-100 flex justify-between items-center"
              >
                <div>
                  <p className="font-bold text-lg">{Flight.flightName}</p>
                  <p className="text-sm text-gray-600">
                    Flight No: {Flight.flightId}
                  </p>
                </div>

                <div>
                  <p>
                    <b>From:</b> {Flight.origin}
                  </p>
                  <p>
                    <b>Dep:</b> {Flight.departureTime}
                  </p>
                </div>

                <div>
                  <p>
                    <b>To:</b> {Flight.destination}
                  </p>
                  <p>
                    <b>Arr:</b> {Flight.arrivalTime}
                  </p>
                </div>

                <div>
                  <p>
                    <b>Price:</b> ₹{Flight.basePrice}
                  </p>
                  <p>
                    <b>Seats:</b> {Flight.totalSeats}
                  </p>
                </div>

                <button
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl"
                  onClick={() =>
                    handleTicketBooking(
                      Flight._id,
                      Flight.origin,
                      Flight.destination
                    )
                  }
                >
                  Book
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );

};

export default SearchPage;
