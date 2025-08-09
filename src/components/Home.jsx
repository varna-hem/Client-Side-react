import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Home({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [isLoggedIn, setLoggedIn] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    { name: "Haircut", img: "/haircut.jpeg" },
    { name: "Bridal Makeup", img: "/makeup.jpeg" },
    { name: "Spa", img: "/spa.jpeg" },
    { name: "Pedicure", img:"/padicure.jpeg"},
    { name: "Facial Steamer", img:"/facial steamer.jpeg"}
  ];

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setLoggedIn(loggedIn);
    if (!loggedIn) {
      toast.error("Please log in first");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    setLoggedIn(false);
    toast.info("Logged out successfully");
    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  // If not logged in, show centered logout button (or could redirect)
  if (!isLoggedIn) {
    return (
      <div className="logout-page">
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    );
  }

  // Otherwise show full Home page content
  return (
    <div className="home-background">
      <div className="container">
        <div className="home-container">
          <h1>Glam Services</h1>
          <p>Pamper! Refresh! Shine!</p>

          <div className="services-scroll">
            {services.map((service) => (
              <div
                key={service.name}
                className={`service-item ${
                  selectedService === service.name ? "selected" : ""
                }`}
                onClick={() => setSelectedService(service.name)}
              >
                <img src={service.img} alt={service.name} />
                <p>{service.name}</p>
              </div>
            ))}
          </div>

          {selectedService && (
            <div className="service-detail">
              <h2>{selectedService}</h2>
              <img
                src={services.find((s) => s.name === selectedService).img}
                alt={selectedService}
                className="service-detail-image"
              />
            </div>
          )}

          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
