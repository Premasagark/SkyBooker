import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="home-page">
        <div className="self-start ml-5 md:ml-20 text-wrap w-5/8 text-white text-shadow-2xs">
          <p className=" md:flex text-2xl md:text-6xl font-bold ">
            Begin your remarkable journey with our exceptional flight booking
            experience!
          </p>
          <p className=" font-semibold mt-2 ml-2 text-gray-500">
            Discover your passion for travel and reserve unforgettable flights
            that will take you to breathtaking destinations, sparking your
            adventurous spirit like never before.
          </p>
        </div>
        <div className="">
          <button
            className="items-center bg-blue-600 text-white text-xl font-semibold rounded-full px-4 py-2 shadow-2xl 
            transition duration-100 hover:scale-105 active:scale-95"
            onClick={() => {
              navigate("/search");
            }}
          >
            Search Your journey
          </button>
        </div>
      </div>
    </>
  );
};

export default HomePage;
