import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const clearForm = () => {
    setName("");
    setRollNo("");
    setCourse("");
    setEditId(null);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !rollNo.trim() || !course.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (editId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editId
            ? { ...student, name, rollNo, course }
            : student
        )
      );
    } else {
      const newStudent = {
        id: Date.now(),
        name: name.trim(),
        rollNo: rollNo.trim(),
        course: course.trim()
      };

      setStudents([...students, newStudent]);
    }

    clearForm();
  };

  const handleEdit = (student) => {
    setName(student.name);
    setRollNo(student.rollNo);
    setCourse(student.course);
    setEditId(student.id);
    setError("");
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      setStudents(
        students.filter((student) => student.id !== id)
      );
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Student Dashboard</h1>
        <p>Manage Student Records Easily</p>
      </header>

      <section className="form-section">
        <h2>
          {editId !== null ? "Update Student" : "Add New Student"}
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Roll Number"
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">
            {editId !== null ? "Update Student" : "Add Student"}
          </button>

          {editId !== null && (
            <button type="button" onClick={clearForm}>
              Cancel
            </button>
          )}
        </form>
      </section>

      <section className="student-section">
        <h2>Student Records</h2>

        <p className="total">
          Total Students: {students.length}
        </p>

        {students.length === 0 ? (
          <p className="empty">
            No student records available.
          </p>
        ) : (
          <div className="student-list">
            {students.map((student) => (
              <div className="student-card" key={student.id}>
                <h3>{student.name}</h3>
                <p>Roll Number: {student.rollNo}</p>
                <p>Course: {student.course}</p>

                <button onClick={() => handleEdit(student)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(student.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;