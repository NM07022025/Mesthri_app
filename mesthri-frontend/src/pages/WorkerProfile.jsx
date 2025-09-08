import React from "react";
import { useParams, useNavigate } from "react-router-dom";

// Dummy data for demonstration (replace with actual data source)
const workers = [
  {
    id: 1,
    name: "Ramesh Kumar",
    type: "Electrician",
    service: "Wiring",
    location: "Hyderabad",
    area: "Banjara Hills",
    active: true,
    phone: "9876543210",
    rating: 4.5,
    details: "Expert in residential wiring and repairs.",
  },
  // Add more worker objects here
];

export default function WorkerProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const worker = workers.find(w => w.id === Number(id));

  if (!worker) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-blue-50 px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md text-center">
          <div className="text-blue-800 font-bold text-xl mb-4">Worker not found</div>
          <button
            className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg shadow hover:bg-blue-700 transition"
            onClick={() => navigate("/directory")}
          >
            Go Back to Directory
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-blue-50 px-8 py-8">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <div className="text-2xl font-bold text-blue-800 mb-4">{worker.name}</div>
        <div className="mb-2 text-blue-700 font-semibold">Type: {worker.type}</div>
        <div className="mb-2 text-blue-700 font-semibold">Service: {worker.service}</div>
        <div className="mb-2 text-blue-700 font-semibold">Location: {worker.location}</div>
        <div className="mb-2 text-blue-700 font-semibold">Area: {worker.area}</div>
        <div className="mb-2 text-blue-700 font-semibold">Active: {worker.active ? "Yes" : "No"}</div>
        <div className="mb-2 text-blue-700 font-semibold">Rating: {worker.rating} ⭐</div>
        <div className="mb-4 text-blue-600">{worker.details}</div>
        <div className="flex gap-4 mt-6">
          <a
            href={`tel:${worker.phone}`}
            className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg shadow hover:bg-blue-700 transition flex-1 text-center"
          >
            Call
          </a>
          <button
            className="bg-blue-100 text-blue-800 font-bold py-2 px-6 rounded-lg shadow hover:bg-blue-200 transition flex-1 border border-blue-600"
            onClick={() => navigate("/directory")}
          >
            Go Back to Directory
          </button>
        </div>
      </div>
    </div>
  );
}