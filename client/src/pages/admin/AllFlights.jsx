import api from "../../axiosHelper";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AllFlights = () => {
  const [flights, setFlights] = useState([]);
  const navigate = useNavigate();

  const fetchFlights = async () => {
    await api.get("/flight/fetch-flights").then((response) => {
      setFlights(response.data);
      console.log(response.data);
    });
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  return (
    <div className="page">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">All Flights</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-3">
        {flights.map((Flight) => (
          <div
            key={Flight._id}
            className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transition p-5 text-gray-700"
          >
            {/* Flight ID */}
            <p className="text-sm text-gray-600 mb-2">
              <span className="font-semibold text-blue-700">ID:</span>{" "}
              {Flight._id}
            </p>

            {/* Main fields */}
            <div className="space-y-2 text-sm">
              <p>
                <b className="text-blue-700">Flight ID:</b> {Flight.flightId}
              </p>

              <p>
                <b className="text-blue-700">Flight Name:</b>{" "}
                {Flight.flightName}
              </p>

              <div className="grid grid-cols-2 gap-3">
                <p>
                  <b className="text-blue-700">Origin:</b> {Flight.origin}
                </p>
                <p>
                  <b className="text-blue-700">Departure:</b>{" "}
                  {Flight.departureTime}
                </p>

                <p>
                  <b className="text-blue-700">Destination:</b>{" "}
                  {Flight.destination}
                </p>
                <p>
                  <b className="text-blue-700">Arrival:</b> {Flight.arrivalTime}
                </p>
              </div>

              <p>
                <b className="text-blue-700">Base Price:</b> {Flight.basePrice}
              </p>

              <p>
                <b className="text-blue-700">Total Seats:</b>{" "}
                {Flight.totalSeats}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllFlights;
