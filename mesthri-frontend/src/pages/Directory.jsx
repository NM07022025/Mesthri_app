import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Dropdown options (replace with dynamic data if available)
const workerTypes = ["Electrician", "Plumber", "Carpenter"];
const services = ["Painting", "Wiring", "Repair", "Installation"];
const subServices = ["Wall Painter", "Ceiling Painter"];
const locations = ["Hyderabad", "Secunderabad"];
const areas = ["Banjara Hills", "Madhapur", "Ameerpet"];

export default function Directory() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    service: "",
    subService: "",
    type: "",
    location: "",
    area: "",
    dateFrom: "",
    dateTo: "",
  });
  const [workers, setWorkers] = useState([]);
  const [filteredWorkers, setFilteredWorkers] = useState([]);

  // Fetch workers from backend and filter active profiles
  useEffect(() => {
    fetch("http://localhost:8080/api/workers")
      .then((res) => res.json())
      .then((data) => {
        const activeWorkers = data.filter((w) => w.active);
        setWorkers(activeWorkers);
        setFilteredWorkers(activeWorkers);
      });
  }, []);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleFilter = () => {
    let result = workers;
    if (filters.service) result = result.filter((w) => w.service === filters.service);
    if (filters.subService) result = result.filter((w) => w.subService === filters.subService);
    if (filters.type) result = result.filter((w) => w.type === filters.type);
    if (filters.location) result = result.filter((w) => w.location === filters.location);
    if (filters.area) result = result.filter((w) => w.area === filters.area);
    setFilteredWorkers(result);
  };

  return (
    <div className="min-h-screen flex flex-col bg-blue-50 px-8 py-8">
      <div className="w-full">
        <div className="flex gap-4 mb-8 flex-wrap items-end">
          <select
            name="service"
            value={filters.service}
            onChange={handleChange}
            className="px-2 py-0.5 rounded-lg border border-blue-300 bg-white text-blue-800 font-medium text-sm h-8"
          >
            <option value="">Service</option>
            {services.map((service) => (
              <option key={service} value={service}>{service}</option>
            ))}
          </select>
          <select
            name="subService"
            value={filters.subService}
            onChange={handleChange}
            className="px-2 py-0.5 rounded-lg border border-blue-300 bg-white text-blue-800 font-medium text-sm h-8"
          >
            <option value="">Sub Service</option>
            {subServices.map((sub) => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
          <select
            name="type"
            value={filters.type}
            onChange={handleChange}
            className="px-2 py-0.5 rounded-lg border border-blue-300 bg-white text-blue-800 font-medium text-sm h-8"
          >
            <option value="">Worker Type</option>
            {workerTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <select
            name="location"
            value={filters.location}
            onChange={handleChange}
            className="px-2 py-0.5 rounded-lg border border-blue-300 bg-white text-blue-800 font-medium text-sm h-8"
          >
            <option value="">Location</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
          <select
            name="area"
            value={filters.area}
            onChange={handleChange}
            className="px-2 py-0.5 rounded-lg border border-blue-300 bg-white text-blue-800 font-medium text-sm h-8"
          >
            <option value="">Area</option>
            {areas.map((area) => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>
          <div className="flex flex-col justify-end">
            <label className="text-sm text-blue-700 mb-1">From Date</label>
            <input
              type="date"
              name="dateFrom"
              value={filters.dateFrom}
              onChange={handleChange}
              className="px-2 py-0.5 rounded-lg border border-blue-300 bg-white text-blue-800 font-medium text-sm h-8"
            />
          </div>
          <div className="flex flex-col justify-end">
            <label className="text-sm text-blue-700 mb-1">To Date</label>
            <input
              type="date"
              name="dateTo"
              value={filters.dateTo}
              onChange={handleChange}
              className="px-2 py-0.5 rounded-lg border border-blue-300 bg-white text-blue-800 font-medium text-sm h-8"
            />
          </div>
          <button
            className="bg-blue-600 text-white font-bold px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            onClick={handleFilter}
          >
            Filter
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
          {filteredWorkers.map((worker) => (
            <div key={worker.id} className="flex flex-col justify-between bg-white rounded-xl shadow-lg p-6 border-t-8 border-blue-600 h-64 w-full">
              <div>
                <div className="text-lg font-bold text-blue-800">{worker.name}</div>
                <div className="text-blue-700">{worker.type} - {worker.service}</div>
                <div className="text-blue-700">{worker.location}, {worker.area}</div>
                <div className="text-blue-600 mt-2">{worker.details}</div>
                <div className="mt-2 text-yellow-600 font-semibold">
                  Rating: {worker.rating} ⭐
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <a
                  href={`tel:${worker.phone}`}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold shadow hover:bg-blue-700 text-center transition flex-1"
                >
                  Call
                </a>
                <button
                  className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-bold shadow hover:bg-blue-200 text-center transition flex-1 border border-blue-600"
                  onClick={() => navigate(`/worker/${worker.id}`)}
                >
                  View Full Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}