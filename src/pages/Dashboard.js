import React, { useEffect, useState } from "react";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../services/studentService";
import { logoutUser } from "../services/authService";
import Modal from "../components/Modal";
import "./Dashboard.css";

function Dashboard({ onLogout }) {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    id: null,
    name: "",
    email: "",
    age: "",
    phone: "",
  });
  const [isUpdating, setIsUpdating] = useState(false);

  const [modal, setModal] = useState({
    show: false,
    message: "",
    type: "", // success | error | confirm
    onConfirm: null,
  });

  // Fetch Students
  const fetchStudents = async () => {
    try {
      const res = await getStudents();
      setStudents(res.data);
    } catch (err) {
      setModal({
        show: true,
        message: "Failed to fetch students",
        type: "error",
      });
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add / Update Student
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      email: form.email,
      age: parseInt(form.age),
      phone: form.phone,
    };

    try {
      if (isUpdating) {
        await updateStudent(form.id, payload);
        setModal({
          show: true,
          message: "Student updated successfully",
          type: "success",
        });
        setIsUpdating(false);
      } else {
        await createStudent(payload);
        setModal({
          show: true,
          message: "Student added successfully",
          type: "success",
        });
      }

      setForm({ id: null, name: "", email: "", age: "", phone: "" });
      fetchStudents();
    } catch (err) {
      setModal({
        show: true,
        message: "student data  already exists",
        type: "error",
      });
    }
  };

  // Delete with confirmation
  const handleDelete = (id) => {
    setModal({
      show: true,
      message: "Are you sure you want to delete this student?",
      type: "confirm",
      onConfirm: async () => {
        try {
          await deleteStudent(id);
          fetchStudents();
          setModal({
            show: true,
            message: "Student deleted successfully",
            type: "success",
          });
        } catch {
          setModal({
            show: true,
            message: "Delete failed",
            type: "error",
          });
        }
      },
    });
  };

  const handleEdit = (student) => {
    setForm(student);
    setIsUpdating(true);
  };

  // Logout
  const handleLogout = async () => {
    try {
      await logoutUser();
      localStorage.removeItem("token");

      setModal({
        show: true,
        message: "Logged out successfully",
        type: "success",
      });

      setTimeout(() => {
        onLogout();
      }, 1000);
    } catch {
      setModal({
        show: true,
        message: "Logout failed",
        type: "error",
      });
    }
  };

  const closeModal = () => {
    setModal({ show: false, message: "", type: "", onConfirm: null });
  };

  return (
    <div className="container">
      {/* Logout */}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button onClick={handleLogout} color="red">Logout</button>
      </div>

      <div
  style={{
    background: "linear-gradient(135deg, rgba(123,104,238,0.9), rgba(78,115,223,0.9))",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "25px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
  }}
>
  <h2
    style={{
      color: "white",
      margin: "0",
      textAlign: "center",
      letterSpacing: "1px"
    }}
  >
    Student Management System
  </h2>
</div>
      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <button type="submit">
          {isUpdating ? "Update Student" : "Add Student"}
        </button>
      </form>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.age}</td>
              <td>{s.phone}</td>
              <td>
                <button onClick={() => handleEdit(s)}>Edit</button>
                <button onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {modal.show && (
        <Modal
          show={modal.show}
          message={modal.message}
          type={modal.type}
          onClose={closeModal}
          onConfirm={() => {
            modal.onConfirm && modal.onConfirm();
            closeModal();
          }}
        />
      )}
    </div>
  );
}

export default Dashboard;