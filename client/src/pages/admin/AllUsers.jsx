import { useEffect, useState } from "react";
import api from "../../axiosHelper";

const AllUsers = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    await api
      .get("/admin/fetch-users")
      .then((response) => {
        // console.log(response.data)
        setUsers(response.data);
      })
      .catch((err) => {
        console.log("fetech users error: ", err);
      });
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <div className="page">
        {/* Customers */}
        <h2 className="text-2xl font-bold text-blue-600 mb-3">All Users</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-10 p-2">
          {users
            .filter((user) => user.userType === "customer")
            .map((user) => (
              <div
                key={user._id}
                className="bg-white border border-gray-200 rounded-xl p-4 shadow-md hover:shadow-lg transition"
              >
                <p className="text-gray-700 text-sm">
                  <b className="text-blue-700">User ID:</b> {user._id}
                </p>
                <p className="text-gray-700 text-sm mt-1">
                  <b className="text-blue-700">Username:</b> {user.username}
                </p>
                <p className="text-gray-700 text-sm mt-1">
                  <b className="text-blue-700">Email:</b> {user.email}
                </p>
              </div>
            ))}
        </div>

        {/* Operators */}
        <h2 className="text-2xl font-bold text-blue-600 mb-3">
          Flight Operators
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-2">
          {users
            .filter((user) => user.userType === "operator")
            .map((user) => (
              <div
                key={user._id}
                className="bg-white border border-gray-200 rounded-xl p-4 shadow-md hover:shadow-lg transition"
              >
                <p className="text-gray-700 text-sm">
                  <b className="text-blue-700">Operator ID:</b> {user._id}
                </p>
                <p className="text-gray-700 text-sm mt-1">
                  <b className="text-blue-700">Flight Name:</b> {user.username}
                </p>
                <p className="text-gray-700 text-sm mt-1">
                  <b className="text-blue-700">Email:</b> {user.email}
                </p>
              </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default AllUsers;
