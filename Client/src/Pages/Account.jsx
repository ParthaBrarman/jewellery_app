import React from "react";
import { useNavigate } from "react-router-dom";

export default function Account() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="text-center mt-20 text-red-500">
        Please login to view your account.
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-4 border rounded bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">My Account</h2>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <button
        onClick={handleLogout}
        className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}
