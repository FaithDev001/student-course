import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Students from "./components/Students";
import Courses from "./components/Courses";
import Registrations from "./components/Registrations";

function App() {
  return (
    <Router>
      <div style={{ textAlign: "center" }}>
        <h1>👩‍🎓Student Course Registration System📚</h1>
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/students" style={{ marginRight: "10px" }}>👩🏻‍🤝‍🧑🏻Students</Link>
          <Link to="/courses" style={{ marginRight: "10px" }}>📖Courses</Link>
          <Link to="/registrations">📝Registrations</Link>
        </nav>

        <Routes>
          <Route path="/students" element={<Students />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/registrations" element={<Registrations />} />
          <Route path="/" element={<h2>👋Welcome! Select a section above.</h2>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;