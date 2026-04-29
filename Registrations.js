import React, { useEffect, useState } from "react";
import axios from "axios";

function Registrations() {
  const [registrations, setRegistrations] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");

  // Fetch data on load
  useEffect(() => {
    fetchRegistrations();
    fetchStudents();
    fetchCourses();
  }, []);

  const fetchRegistrations = () => {
    axios.get("http://localhost:8080/registrations")
      .then(res => setRegistrations(res.data))
      .catch(err => console.error(err));
  };

  const fetchStudents = () => {
    axios.get("http://localhost:8080/students")
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  };

  const fetchCourses = () => {
    axios.get("http://localhost:8080/courses")
      .then(res => setCourses(res.data))
      .catch(err => console.error(err));
  };

  const register = () => {
    if (!studentId || !courseId) return alert("Select a student and a course");
    axios.post(`http://localhost:8080/registrations?studentId=${studentId}&courseId=${courseId}`)
      .then(res => {
        fetchRegistrations();
        setStudentId("");
        setCourseId("");
      })
      .catch(err => console.error(err));
  };

  const deleteRegistration = (id) => {
    axios.delete(`http://localhost:8080/registrations/${id}`)
      .then(res => fetchRegistrations())
      .catch(err => console.error(err));
  };

  return (
    <div style={{ margin: "20px" }}>
      <h2>Registrations</h2>

      {/* Dropdown for Students */}
      <select value={studentId} onChange={e => setStudentId(e.target.value)}>
        <option value="">Select Student</option>
        {students.map(s => (
          <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
        ))}
      </select>

      {/* Dropdown for Courses */}
      <select value={courseId} onChange={e => setCourseId(e.target.value)}>
        <option value="">Select Course</option>
        {courses.map(c => (
          <option key={c.id} value={c.id}>{c.name} ({c.id})</option>
        ))}
      </select>

      <button onClick={register}>Register</button>

      <ul>
        {registrations.map(r => (
          <li key={r.id}>
            Student: {r.student.name} - Course: {r.course.name} &nbsp;
            <button onClick={() => deleteRegistration(r.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Registrations;