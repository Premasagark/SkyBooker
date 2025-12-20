import api from "../../axiosHelper";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Flights = () => {
  const userData = useSelector((state) => state.auth.user);
  // const [userDetails, setUserDetails] = useState();

  // useEffect(()=>{
  //   fetchUserData();
  // }, [])

  // const fetchUserData = async () =>{
  //   try{
  //     const id = localStorage.getItem('userId');
  //     await axios.get(`http://localhost:6001/fetch-user/${id}`).then(
  //       (response)=>{
  //         setUserDetails(response.data);
  //         console.log(response.data);
  //       }
  //     )

  //   }catch(err){

  //   }
  // }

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
      {userData ? (
        <>
          {userData.approval === "not-approved" ? (
            <div className="p-6 bg-yellow-50 border border-yellow-300 rounded-xl shadow text-center max-w-2xl mx-auto mt-8">
              <h3 className="text-xl font-semibold text-yellow-700">
                Approval Required
              </h3>
              <p className="mt-2 text-gray-700">
                Your application is under review. Approval from the
                administrator is required. Please wait patiently.
              </p>
            </div>
          ) : userData.approval === "approved" ? (
            <>
              <h1 className="text-2xl font-bold text-blue-600 mb-4">
                All Flights
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-2">
                {flights
                  .filter((flight) => flight.flightName === userData?.username)
                  .map((Flight) => {
                    return (
                      <div
                        key={Flight._id}
                        className="bg-white border border-gray-200 rounded-2xl shadow-md p-5 transition hover:shadow-xl"
                      >
                        <p className="text-gray-600 text-sm mb-2">
                          <b>ID:</b> {Flight._id}
                        </p>

                        <div className="space-y-2 text-gray-800">
                          <p>
                            <b>Flight ID:</b> {Flight.flightId}
                          </p>
                          <p>
                            <b>Flight Name:</b> {Flight.flightName}
                          </p>

                          <p>
                            <b>Origin:</b> {Flight.origin}
                          </p>
                          <p>
                            <b>Departure:</b> {Flight.departureTime}
                          </p>

                          <p>
                            <b>Destination:</b> {Flight.destination}
                          </p>
                          <p>
                            <b>Arrival:</b> {Flight.arrivalTime}
                          </p>

                          <p>
                            <b>Base Price:</b> ₹{Flight.basePrice}
                          </p>
                          <p>
                            <b>Total Seats:</b> {Flight.totalSeats}
                          </p>
                        </div>

                        <div className="flex justify-end mt-4">
                          <button
                            onClick={() =>
                              navigate(`/edit-flight/${Flight._id}`)
                            }
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                          >
                            Edit Details
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </>
          ) : (
            ""
          )}
        </>
      ) : (
        ""
      )}
    </div>
  );
};

export default Flights;
