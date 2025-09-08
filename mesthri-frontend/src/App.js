import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Directory from "./pages/Directory";
import Services from "./pages/Services";
import WorkerProfile from "./pages/WorkerProfile";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/directory" element={<Directory />} />
        <Route path="/services" element={<Services />} />
        <Route path="/worker/:id" element={<WorkerProfile />} />
        {/* Add other routes as needed */}
      </Routes>
    </Router>
  );
}

export default App;
