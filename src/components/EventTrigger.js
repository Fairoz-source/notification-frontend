import React, { useState } from "react";
import axios from "axios";

function EventTrigger() {
  const [type, setType] = useState("like");
  const [sourceUserId, setSourceUserId] = useState("");
  const [targetUserId, setTargetUserId] = useState("");

  const handleTrigger = async () => {
    await axios.post("http://localhost:5000/events", { type, sourceUserId, targetUserId });
    alert("Event triggered!");
  };

  return (
    <div>
      <h3>Trigger Event</h3>
      <input placeholder="Source User ID" value={sourceUserId} onChange={e => setSourceUserId(e.target.value)} />
      <input placeholder="Target User ID" value={targetUserId} onChange={e => setTargetUserId(e.target.value)} />
      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="like">Like</option>
        <option value="comment">Comment</option>
        <option value="follow">Follow</option>
      </select>
      <button onClick={handleTrigger}>Trigger</button>
    </div>
  );
}

export default EventTrigger;
