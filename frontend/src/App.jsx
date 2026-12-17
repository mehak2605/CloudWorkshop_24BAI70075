
import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Backend API URL
const API = 'http://localhost:5000/api/students';

function App() {

    // Student records
    const [students, setStudents] = useState([]);

    // Form data
    const [form, setForm] = useState({
        name: '',
        rollNo: '',
        email: '',
        course: '',
        year: ''
    });

    // ID of student being edited
    const [editId, setEditId] = useState(null);

    // Fetch all students
    const fetchStudents = async () => {
        try {
            const res = await axios.get(API);
            setStudents(res.data);
        }
        catch (err) {
            console.error("Error fetching students:", err);
        }
    };

    // Fetch students when component loads
    useEffect(() => {
        fetchStudents();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Clear form
    const clearForm = () => {
        setForm({
            name: '',
            rollNo: '',
            email: '',
            course: '',
            year: ''
        });

        setEditId(null);
    };

    // Add or Update student
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const studentData = {
                ...form,
                year: Number(form.year)
            };

            if (editId) {

                // Update student
                await axios.put(`${API}/${editId}`, studentData);

            } else {

                // Add student
                await axios.post(API, studentData);

            }

            clearForm();
            fetchStudents();

        }
        catch (err) {
            console.error("Error saving student:", err);
            alert(err.response?.data?.message || "Unable to save student");
        }
    };

    // Load student details into form
    const handleEdit = (student) => {
        setForm({
            name: student.name,
            rollNo: student.rollNo,
            email: student.email,
            course: student.course,
            year: student.year
        });

        setEditId(student._id);
    };

    // Delete student
    const handleDelete = async (id) => {

        if (window.confirm("Are you sure you want to delete this student?")) {

            try {
                await axios.delete(`${API}/${id}`);

                if (editId === id) {
                    clearForm();
                }

                fetchStudents();

            }
            catch (err) {
                console.error("Error deleting student:", err);
                alert("Unable to delete student");
            }
        }
    };

    return (
        <div className="container">

            <h1>Student Management System</h1>

            {/* Student Form */}
            <form onSubmit={handleSubmit}>

                <input
                    name="name"
                    placeholder="Student Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="rollNo"
                    placeholder="Roll Number"
                    value={form.rollNo}
                    onChange={handleChange}
                    required
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    name="course"
                    placeholder="Course"
                    value={form.course}
                    onChange={handleChange}
                    required
                />

                <input
                    name="year"
                    type="number"
                    min="1"
                    placeholder="Year"
                    value={form.year}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editId ? "Update Student" : "Add Student"}
                </button>

                {editId && (
                    <button
                        type="button"
                        onClick={clearForm}
                    >
                        Cancel Edit
                    </button>
                )}

            </form>

            {/* Student Records */}
            <h2>Student Records</h2>

            <table>

                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Roll No</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Year</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {students.map(student => (

                        <tr key={student._id}>

                            <td>{student.name}</td>
                            <td>{student.rollNo}</td>
                            <td>{student.email}</td>
                            <td>{student.course}</td>
                            <td>{student.year}</td>

                            <td>
                                <button
                                    type="button"
                                    onClick={() => handleEdit(student)}
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleDelete(student._id)}
                                >
                                    Delete
                                </button>
                            </td>

                        </tr>

                    ))}

                    {students.length === 0 && (
                        <tr>
                            <td colSpan="6">
                                No students found.
                            </td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
}

export default App;
