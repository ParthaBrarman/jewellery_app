import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { getAllUsers } from "../Data/Data";

export default function Login() {
  const navigate = useNavigate();
  const [input, setInput] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);

  const handleChange = e => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleLogin = async e => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.get(`${getAllUsers}`, {
        params: { email: input.email, password: input.password }
      });

      if (res.data.length > 0) {
        setUser(res.data[0]);
        alert("Login successful!");
        localStorage.setItem("user", JSON.stringify(res.data[0]));
        navigate('/');
      } else {
        setError("Invalid email or password");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
    }
  };

  return <div className="max-w-sm mx-auto px-4 py-15">
      <h2 className="text-xl font-bold mb-4 text-center">Login</h2>
      <form action='/' onSubmit={handleLogin} className="space-y-3">
        <input type="email" name="email" value={input.email} onChange={handleChange} placeholder="Email" className="w-full p-2 border rounded" required />
        <input type="password" name="password" value={input.password} onChange={handleChange} placeholder="Password" className="w-full p-2 border rounded" required />
        {error && <p className="text-red-500">
            {error}
          </p>}
        <button type="submit" className="bg-blue-500 text-white w-full py-2 rounded">
          Login
        </button>
      </form>

      {user && <div className="mt-4 p-2 border rounded bg-green-100">
          <p>
            Welcome, {user.email}!
          </p>
        </div>}
      <div className="mt-6 text-center">
        <Link to="/register">Create Account</Link>
      </div>
    </div>;
}
