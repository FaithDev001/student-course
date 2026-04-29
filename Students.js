import React, { useEffect, useState } from "react";
import axios from "axios";

function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => fetchStudents(), []);

  const fetchStudents = () => {
    axios.get("http://localhost:8080/students")
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  };

  const addStudent = () => {
    if (!name || !email) return alert("Enter name and email");
    if (editingId) {
      // Update student
      axios.put(`http://localhost:8080/students/${editingId}`, { name, email })
        .then(res => { fetchStudents(); resetForm(); })
        .catch(err => console.error(err));
    } else {
      // Create new student
      axios.post("http://localhost:8080/students", { name, email })
        .then(res => { setStudents([...students, res.data]); resetForm(); })
        .catch(err => console.error(err));
    }
  };

  const editStudent = (student) => {
    setEditingId(student.id);
    setName(student.name);
    setEmail(student.email);
  };

  const deleteStudent = (id) => {
    axios.delete(`http://localhost:8080/students/${id}`)
      .then(res => fetchStudents())
      .catch(err => console.error(err));
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setEmail("");
  };

  return (
    <div style={{ margin: "20px" }}>
      <h2>Students</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <button onClick={addStudent}>{editingId ? "Update" : "Add"} Student</button>
      <ul>
        {students.map(s => (
          <li key={s.id}>
            {s.name} - {s.email} &nbsp;
            <button onClick={() => editStudent(s)}>Edit</button>
            <button onClick={() => deleteStudent(s.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Students;



