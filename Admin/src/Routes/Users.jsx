import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { use } from "react";

export default function Users() {
  const [getUsers, setGetUsers] = useState([]);
  const [loading, setLoading] = useState(null);

  useEffect(() => {
    const fetchUsers = async e => {
      try {
        const response = await axios.get("http://localhost:3000/users");
        setGetUsers(response.data);
        console.log("User Data Fetch Successfully");
      } catch (err) {
        console.log("User Fetch Error: ", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  console.log("User Data Fetch Successfully >", getUsers);

  return <div className="">
      <div className="">
        <table className="w-full">
          <thead>
            <tr>
              <th className="p-2 border-1">Photo</th>
              <th className="p-2 border-1">User Name</th>
              <th className="p-2 border-1">User Phone</th>
              <th className="p-2 border-1">User Emain</th>
              <th className="p-2 border-1">Password</th>
            </tr>
          </thead>
          <tbody>
            {loading ? <div className="text-center">
                  Loading.......
                </div> : getUsers.map(user =>
                  <tr key={user.id} id={`count_user_${user.id}`} className="text-center">
                    <td className="p-2 border-1">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-12 h-12 object-cover mx-auto rounded-full"
                      />
                    </td>
                    <td className="p-2 border-1">
                      {user.name}
                    </td>
                    <td className="p-2 border-1">
                      {user.phone}
                    </td>
                    <td className="p-2 border-1">
                      {user.email}
                    </td>
                    <td className="p-2 border-1">
                      {user.password}
                    </td>
                  </tr>
                )}
          </tbody>
        </table>
      </div>
    </div>;
}
