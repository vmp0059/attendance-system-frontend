import axios from "axios";
import { useState } from "react";

function AdminDashboard() {
  const [radius, setRadius] = useState("");
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState("");
   
  const startAttendance = () => {
  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      const accuracy = position.coords.accuracy;

      // 1️⃣ Fetch address from latitude & longitude
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
      );
      const geoData = await geoRes.json();

      const address = geoData.display_name;
      const placeName =
        geoData.address?.college ||
        geoData.address?.school ||
        geoData.address?.road ||
        "Unknown place";

      // 2️⃣ SEND EVERYTHING TO BACKEND
      await axios.post("https://attendance-system-backend-7cek.onrender.com", {
        latitude,
        longitude,
        radius: Number(radius),
        address,
        placeName,
        accuracy
      });

      alert("Attendance started successfully");
    },
    () => {
      alert("Location permission denied");
    },
    {
      enableHighAccuracy: true
    }
  );
};

  const stopAttendance = async () => {
  try {
    const res = await axios.post("https://attendance-system-backend-7cek.onrender.com");
    alert(res.data.msg);
  } catch (err) {
    alert("Error stopping attendance");
  }
};


  return (
    <div style={{ padding: 40 }}>
      <h2>Admin Panel</h2>

      <input
        placeholder="Radius (meters)"
        value={radius}
        onChange={e => setRadius(e.target.value)}
      />
      <br /><br />

      <button onClick={startAttendance} disabled={loading}>
        {loading ? "Fetching location..." : "Start Attendance"}
      </button>

      <button onClick={stopAttendance}
        style={{ backgroundColor: "red", color: "white", marginTop: 10 }}
      > Stop Attendance
      </button>


      {address && (
        <p style={{ marginTop: 20 }}>
          📍 <b>Location:</b> {address}
        </p>
      )}
    </div>
  );
}

export default AdminDashboard;
