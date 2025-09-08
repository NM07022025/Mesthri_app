import { useNavigate } from "react-router-dom";
import React, { useState } from "react";

export default function Signup() {
  const [form, setForm] = useState({ fullName: "", phone: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Attempting to sign up...');
    try {
      console.log('Sending request to:', 'http://localhost:8080/api/signup');
      const response = await fetch('http://localhost:8080/api/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: form.fullName,
          phone: form.phone,
          password: form.password
        }),
      });
      console.log('Response received:', response);
      const data = await response.json();
      console.log('Signup response data:', data);
      
      if (response.ok) {
        setMessage("Signup successful!");
        setTimeout(() => {
          setMessage("");
          navigate("/");
        }, 1000);
      } else {
        setMessage(data.error || "Signup failed. Please try again.");
      }
    } catch (error) {
      console.error('Error during signup:', error);
      setMessage("An error occurred. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-blue-50 px-8 py-8">
      <form
        className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md flex flex-col items-center"
        onSubmit={handleSubmit}
      >
        <h2 className="text-3xl font-bold mb-2 text-blue-800 text-center">
          Sign up form
        </h2>
        <div className="mb-4 text-blue-700 text-center">
          Please fill all the fields and submit
        </div>
        <label className="mb-2 font-semibold text-blue-700 w-full text-left">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="fullName"
          required
          value={form.fullName}
          onChange={handleChange}
          className="mb-4 px-4 py-2 rounded-lg border border-blue-300 w-full"
        />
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
        <button
          type="submit"
          className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow text-lg hover:bg-blue-700 transition w-full"
        >
          Submit
        </button>
        {message && (
          <div className="mt-4 text-green-600 font-bold text-center">{message}</div>
        )}
      </form>
    </div>
  );
}