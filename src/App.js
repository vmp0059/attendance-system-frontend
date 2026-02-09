
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentAttendance from "./pages/Student/StudentAttendance";
import AdminDashboard from "./pages/Admin/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/student" element={<StudentAttendance />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
