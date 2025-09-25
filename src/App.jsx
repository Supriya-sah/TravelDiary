import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import AddTripForm from "./components/AddTripForm";
import TripList from "./components/TripList";

export default function App() {
  const [trips, setTrips] = useState(() => {
    const saved = localStorage.getItem("trips");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("trips", JSON.stringify(trips));
  }, [trips]);

  const addTrip = (newTrip) => {
    setTrips([newTrip, ...trips]);
  };

  const deleteTrip = (id) => {
    setTrips(trips.filter((trip) => trip.id !== id));
  };

  return (
    <div className="container">
      <Header />
      <AddTripForm onAdd={addTrip} />
      <TripList trips={trips} onDelete={deleteTrip} />
    </div>
  );
}
