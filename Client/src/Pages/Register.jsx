import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { getAllUsers } from "../Data/Data";

export default function Register() {
  const [input, setInput] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = e => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleRegister = async e => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      // Check if user already exists
      const res = await axios.get(`${getAllUsers}`, {
        params: { email: input.email }
      });

      if (res.data.length > 0) {
        setError("User already exists with this email");
        return;
      }

      // Register the user
      await axios.post(`${getAllUsers}`, input);
      setSuccess("Account created successfully!");

      // Optional: Auto login or redirect
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError("Registration failed. Please try again.");
    }
  };

  return (
    <div className="max-w-sm mx-auto p-4 py-15">
      <h2 className="text-xl font-bold mb-4 text-center">Create Account</h2>
      <form onSubmit={handleRegister} className="space-y-3">
        <input
          type="email"
          name="email"
          value={input.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="password"
          name="password"
          value={input.password}
          onChange={handleChange}
          placeholder="Password"
          className="w-full p-2 border rounded"
          required
        />

        {error &&
          <p className="text-red-500">
            {error}
          </p>}
        {success &&
          <p className="text-green-600">
            {success}
          </p>}

        <button
          type="submit"
          className="bg-green-500 text-white w-full py-2 rounded"
        >
          Register
        </button>
      </form>
    </div>
  );
}
