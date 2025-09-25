import React from "react";

export default function TripList({ trips, onDelete }) {
  if (trips.length === 0) {
    return <p className="empty">No trips added yet. Start your diary!</p>;
  }

  return (
    <div className="trip-list">
      {trips.map((trip) => (
        <div className="trip-card" key={trip.id}>
          <h2>{trip.place}</h2>
          {trip.date && <p className="date">Visited on: {trip.date}</p>}
          {trip.notes && <p className="notes">{trip.notes}</p>}
          <button className="delete" onClick={() => onDelete(trip.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
