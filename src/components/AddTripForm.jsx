import React, { useState } from "react";

export default function AddTripForm({ onAdd }) {
  const [place, setPlace] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!place.trim()) return;

    const newTrip = {
      id: Date.now(),
      place,
      date,
      notes,
    };
    onAdd(newTrip);
    setPlace("");
    setDate("");
    setNotes("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Place you visited"
        value={place}
        onChange={(e) => setPlace(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <textarea
        placeholder="Notes about this trip"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <button type="submit">Add Trip</button>
    </form>
  );
}
