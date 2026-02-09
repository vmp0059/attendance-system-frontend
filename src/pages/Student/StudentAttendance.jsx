import axios from "axios";
import { useState } from "react";

function StudentAttendance() {
  const [loading, setLoading] = useState(false);

  const markAttendance = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await axios.post(
            "https://attendance-system-backend-7cek.onrender.com",
            {
              studentLat: pos.coords.latitude,
              studentLng: pos.coords.longitude,
              accuracy: pos.coords.accuracy
            }
          );

          alert(
            `✅ Attendance marked\nDistance: ${res.data.distance.toFixed(2)} meters`
          );
        } catch (err) {
          alert(err.response?.data?.msg || "Server error");
        }

        setLoading(false);
      },
      (error) => {
        alert("Location permission denied or GPS error");
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Student Page</h2>

      <button onClick={markAttendance} disabled={loading}>
        {loading ? "Fetching location..." : "Mark Attendance"}
      </button>
    </div>
  );
}

export default StudentAttendance;
