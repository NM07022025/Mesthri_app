import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-blue-50 px-8 py-8 relative">
      <h2 className="text-4xl font-bold mb-8 text-blue-800 text-center">Home Page</h2>
      {/* List of services button placed randomly (absolute position) */}
      <button
        className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow text-lg hover:bg-blue-700 transition w-full max-w-md absolute top-24 left-16"
        style={{ zIndex: 10 }}
        onClick={() => navigate("/services")}
      >
        List of services
      </button>
      <div className="flex flex-col gap-6 w-full max-w-md items-center">
        <button
          className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow text-lg hover:bg-blue-700 transition w-full"
          onClick={() => navigate("/directory")}
        >
          View Directory
        </button>
        <button
          className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg shadow text-lg hover:bg-blue-700 transition w-full"
          onClick={() => navigate("/profile")}
        >
          View Profile
        </button>
        <button
          className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg shadow text-lg hover:bg-blue-700 transition w-full"
          onClick={() => navigate("/booking-history")}
        >
          Booking History
        </button>
        <button
          className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg shadow text-lg hover:bg-blue-700 transition w-full"
          onClick={() => navigate("/scheduled-bookings")}
        >
          Scheduled Bookings
        </button>
        <button
          className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg shadow text-lg hover:bg-blue-700 transition w-full"
          onClick={() => navigate("/register")}
        >
          Register
        </button>
      </div>
    </div>
  );
}