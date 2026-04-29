import React, { useEffect, useState } from "react";
import axios from "axios";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => fetchCourses(), []);

  const fetchCourses = () => {
    axios.get("http://localhost:8080/courses")
      .then(res => setCourses(res.data))
      .catch(err => console.error(err));
  };

  const addCourse = () => {
    if (!name || !description) return alert("Enter name and description");
    if (editingId) {
      // Update course
      axios.put(`http://localhost:8080/courses/${editingId}`, { name, description })
        .then(res => { fetchCourses(); resetForm(); })
        .catch(err => console.error(err));
    } else {
      // Create new course
      axios.post("http://localhost:8080/courses", { name, description })
        .then(res => { setCourses([...courses, res.data]); resetForm(); })
        .catch(err => console.error(err));
    }
  };

  const editCourse = (course) => {
    setEditingId(course.id);
    setName(course.name);
    setDescription(course.description);
  };

  const deleteCourse = (id) => {
    axios.delete(`http://localhost:8080/courses/${id}`)
      .then(res => fetchCourses())
      .catch(err => console.error(err));
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setDescription("");
  };

  return (
    <div style={{ margin: "20px" }}>
      <h2>Courses</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <button onClick={addCourse}>{editingId ? "Update" : "Add"} Course</button>
      <ul>
        {courses.map(c => (
          <li key={c.id}>
            {c.name} - {c.description} &nbsp;
            <button onClick={() => editCourse(c)}>Edit</button>
            <button onClick={() => deleteCourse(c.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Courses;