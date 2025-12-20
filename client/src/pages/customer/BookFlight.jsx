import { useEffect, useState } from "react";
import api from "../../axiosHelper";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const BookFlight = () => {
  const { id } = useParams();
  const userData = useSelector((state) => state.auth.user);
  const [flightName, setFlightName] = useState("");
  const [flightId, setFlightId] = useState("");
  const [basePrice, setBasePrice] = useState(0);
  const [StartCity, setStartCity] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [startTime, setStartTime] = useState();

  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [coachType, setCoachType] = useState("");
  const ticketBookingDate = useSelector(
    (state) => state.auth.ticketBookingDate
  );
  const [journeyDate, setJourneyDate] = useState(ticketBookingDate);

  const [numberOfPassengers, setNumberOfPassengers] = useState(0);
  const [passengerDetails, setPassengerDetails] = useState([]);

  const [totalPrice, setTotalPrice] = useState(0);
  const price = {
    economy: 1,
    "premium-economy": 2,
    business: 3,
    "first-class": 4,
  };

  const fetchFlightData = async () => {
    await api.get(`/flight/fetch-flight/${id}`).then((response) => {
      setFlightName(response.data.flightName);
      setFlightId(response.data.flightId);
      setBasePrice(Number(response.data.basePrice) || 0); // ensure numeric basePrice
      setStartCity(response.data.origin);
      setDestinationCity(response.data.destination);
      setStartTime(response.data.departureTime);
    });
  };
  // keep passenger details array in sync with numberOfPassengers
  useEffect(() => {
    const num = Number(numberOfPassengers) || 0;
    setPassengerDetails((prev) => {
      const next = prev.slice(0, num);
      while (next.length < num) next.push({ name: "", age: "" });
      return next;
    });
  }, [numberOfPassengers]);

  useEffect(() => {
    fetchFlightData();
  }, []);

  const handlePassengerChange = (event) => {
    const value = parseInt(event.target.value);
    setNumberOfPassengers(value);
  };

  const handlePassengerDetailsChange = (index, key, value) => {
    setPassengerDetails((prevDetails) => {
      const updatedDetails = [...prevDetails];
      updatedDetails[index] = { ...updatedDetails[index], [key]: value };
      return updatedDetails;
    });
  };

  useEffect(() => {
    // compute factor safely and avoid NaN
    const factor = price[coachType] ?? 0;
    const num = Number(numberOfPassengers) || 0;
    const total = factor * basePrice * num;
    setTotalPrice(total);
  }, [numberOfPassengers, coachType, basePrice]);
  const navigate = useNavigate();

  const bookFlight = async () => {
    const inputs = {
      user: userData?._id || userData?.id,
      flight: id,
      flightName,
      flightId,
      departure: StartCity,
      journeyTime: startTime,
      destination: destinationCity,
      email,
      mobile,
      passengers: passengerDetails,
      totalPrice,
      journeyDate,
      seatClass: coachType,
    };

    await api
      .post("/customer/book-ticket", inputs)
      .then((response) => {
        toast.success("booking successful");
        navigate("/bookings");
      })
      .catch((err) => {
        toast.error("Booking failed!!");
        console.log("Booking failed", err);
      });
  };

  return (
    <div className="page flex justify-center py-10">
      <div className="w-full max-w-4xl bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        {/* Header */}
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Book Flight Ticket
        </h2>

        {/* Flight info */}
        <div className="bg-blue-50 p-4 rounded-xl mb-6 border border-blue-100">
          <div className="flex justify-between text-lg font-semibold">
            <p>
              Flight: <span className="font-normal">{flightName}</span>
            </p>
            <p>
              Flight No: <span className="font-normal">{flightId}</span>
            </p>
          </div>
          <p className="mt-2 text-gray-700">
            Base Price: <b>{basePrice}</b>
          </p>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email */}
          <div className="relative">
            <input
              type="email"
              className="px-4 py-3 w-full border-2 border-gray-300 rounded-xl peer"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label
              htmlFor="email"
              className="absolute left-3 top-1 text-sm bg-white px-1 text-gray-600
            transition-all peer-focus:text-blue-600 peer-focus:-translate-y-2 peer-focus:scale-90"
            >
              Email
            </label>
          </div>

          {/* Mobile */}
          <div className="relative">
            <input
              type="number"
              className="px-4 py-3 w-full border-2 border-gray-300 rounded-xl peer"
              id="mobile"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
            <label
              htmlFor="mobile"
              className="absolute left-3 top-1 text-sm bg-white px-1 text-gray-600
            transition-all peer-focus:text-blue-600 peer-focus:-translate-y-2 peer-focus:scale-90"
            >
              Mobile
            </label>
          </div>

          {/* Passenger count */}
          <div className="relative">
            <input
              type="number"
              className="px-4 py-3 w-full border-2 border-gray-300 rounded-xl peer"
              id="passengers"
              value={numberOfPassengers}
              onChange={handlePassengerChange}
            />
            <label
              htmlFor="passengers"
              className="absolute left-3 top-1 text-sm bg-white px-1 text-gray-600
            transition-all peer-focus:text-blue-600 peer-focus:-translate-y-2 peer-focus:scale-90"
            >
              No. of Passengers
            </label>
          </div>

          {/* Journey date */}
          <div className="relative">
            <input
              type="date"
              className="px-4 py-3 w-full border-2 border-gray-300 rounded-xl"
              id="journeyDate"
              value={journeyDate}
              onChange={(e) => setJourneyDate(e.target.value)}
            />
            <label className="absolute left-3 -top-2 text-sm bg-white px-1 text-gray-600">
              Journey Date
            </label>
          </div>

          {/* Seat class */}
          <div className="relative">
            <select
              className="px-4 py-3 w-full border-2 border-gray-300 rounded-xl"
              value={coachType}
              onChange={(e) => setCoachType(e.target.value)}
            >
              <option value="" disabled>
                Select Seat Class
              </option>
              <option value="economy">Economy</option>
              <option value="premium-economy">Premium Economy</option>
              <option value="business">Business</option>
              <option value="first-class">First Class</option>
            </select>
            <label className="absolute left-3 -top-2 text-sm bg-white px-1 text-gray-600">
              Seat Class
            </label>
          </div>
        </div>

        {/* Passenger forms */}
        <div className="mt-8">
          {Array.from({ length: numberOfPassengers }).map((_, index) => (
            <div className="p-4 mb-4 border rounded-xl bg-gray-50" key={index}>
              <h4 className="text-lg font-semibold mb-3">
                Passenger {index + 1}
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Passenger Name */}
                <div className="relative">
                  <input
                    type="text"
                    className="px-4 py-3 w-full border-2 border-gray-300 rounded-xl peer"
                    value={passengerDetails[index]?.name || ""}
                    onChange={(e) =>
                      handlePassengerDetailsChange(
                        index,
                        "name",
                        e.target.value
                      )
                    }
                  />
                  <label
                    className="absolute left-3 top-1 text-sm bg-white px-1 text-gray-600
                  transition-all peer-focus:text-blue-600 peer-focus:-translate-y-2 peer-focus:scale-90"
                  >
                    Name
                  </label>
                </div>

                {/* Passenger Age */}
                <div className="relative">
                  <input
                    type="number"
                    className="px-4 py-3 w-full border-2 border-gray-300 rounded-xl peer"
                    value={passengerDetails[index]?.age || ""}
                    onChange={(e) =>
                      handlePassengerDetailsChange(index, "age", e.target.value)
                    }
                  />
                  <label
                    className="absolute left-3 top-1 text-sm bg-white px-1 text-gray-600
                  transition-all peer-focus:text-blue-600 peer-focus:-translate-y-2 peer-focus:scale-90"
                  >
                    Age
                  </label>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Total price */}
        <p className="text-2xl font-bold mt-6 text-center text-green-600">
          Total Price: ₹{totalPrice}
        </p>

        {/* Button */}
        <button
          className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-700 transition text-white rounded-xl text-lg font-semibold"
          onClick={bookFlight}
        >
          Book Now
        </button>
      </div>
    </div>
  );
};
export default BookFlight;
