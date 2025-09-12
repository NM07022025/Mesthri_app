import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ phone: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.phone || !form.password) {
      setError("Please provide the login credentials");
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        // You might want to store the user info in a global state or local storage here
        navigate("/home");
      } else {
        setError(data.error || "Login failed. Please try again.");
      }
    } catch (error) {
      console.error('Error during login:', error);
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-blue-50 px-8 py-8">
      <form
        className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md flex flex-col items-center"
        onSubmit={handleSubmit}
      >
        <h2 className="text-3xl font-bold mb-2 text-blue-800 text-center">
          Login
        </h2>
        <label className="mb-2 font-semibold text-blue-700 w-full text-left">
          Phone Number <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          name="phone"
          required
          value={form.phone}
          onChange={handleChange}
          className="mb-4 px-4 py-2 rounded-lg border border-blue-300 w-full"
        />
        <label className="mb-2 font-semibold text-blue-700 w-full text-left">
          Password <span className="text-red-500">*</span>
        </label>
        <input
          type="password"
          name="password"
          required
          value={form.password}
          onChange={handleChange}
          className="mb-4 px-4 py-2 rounded-lg border border-blue-300 w-full"
        />
        <div className="flex gap-4 w-full">
          <button
            type="submit"
            className="bg-blue-600 text-white font-bold py-2 px-8 rounded-lg hover:bg-blue-700 transition w-full"
          >
            Submit
          </button>
          <button
            type="button"
            className="bg-blue-400 text-white font-bold py-2 px-8 rounded-lg hover:bg-blue-500 transition w-full"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
        </div>
        {error && (
          <div className="mt-4 text-red-600 font-bold text-center">{error}</div>
        )}
      </form>
    </div>
  );
}