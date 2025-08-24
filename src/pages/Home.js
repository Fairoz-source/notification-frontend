import React from "react";
import EventTrigger from "../components/EventTrigger";
import NotificationList from "../components/NotificationList";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <h1>🚀 Insyd Notification System</h1>
      <EventTrigger />
      <div className="notification-box">
        <NotificationList userId="1" /> {/* Example: Alice */}
      </div>
    </div>
  );
}

export default Home;
