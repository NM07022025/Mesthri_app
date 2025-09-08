import React from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-blue-50 px-8 py-8">
      <h1 className="text-4xl font-bold mb-8 text-blue-800 text-center">
        Welcome to Mestri
      </h1>
      <div className="flex gap-6 justify-center">
        <button
          className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow text-lg hover:bg-blue-700 transition"
          onClick={() => navigate("/signup")}
        >
          Signup
        </button>
        <button
          className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow text-lg hover:bg-blue-700 transition"
          onClick={() => navigate("/login")}
        >
          Login
        </button>
      </div>
    </div>
  );
}