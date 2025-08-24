import React, { useEffect, useState } from "react";
import axios from "axios";

function NotificationList({ userId }) {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      const res = await axios.get(`http://localhost:5000/notifications/${userId}`);
      setNotifications(res.data);
    };

    fetchNotifications();
    const interval = setInterval(fetchNotifications, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, [userId]);

  return (
    <div>
      <h3>Notifications</h3>
      <ul>
        {notifications.map(n => (
          <li key={n.id}>{n.content} - {new Date(n.timestamp).toLocaleTimeString()}</li>
        ))}
      </ul>
    </div>
  );
}

export default NotificationList;
