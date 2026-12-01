import { useState, useEffect } from "react";
import "./App.css";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService.js";
import {
  getCourses,
  addCourse,
  updateCourse,
  deleteCourse,
} from "./services/courseService.js";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const menu = [
    "Dashboard",
    "Students",
    "Courses",
    "Teachers",
    "Attendance",
  ];

  // Student records
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Course records
const [courses, setCourses] = useState([]);

const [courseForm, setCourseForm] = useState({
  courseId: "",
  courseName: "",
  description: "",
  duration: "",
  fees: "",
});

const [showCourseForm, setShowCourseForm] = useState(false);
const [editingCourseId, setEditingCourseId] = useState(null);
const [courseSearch, setCourseSearch] = useState("");

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
  studentId: "",
  name: "",
  email: "",
  course: "",
});

  const [search, setSearch] = useState("");
  // Fetch students from backend

  const loadStudents = async () => {
  try {
    setLoading(true);

    const response = await getStudents();

    console.log("Backend response:", response);

    const studentData = Array.isArray(response?.data)
  ? response.data
  : Array.isArray(response?.students)
  ? response.students
  : Array.isArray(response)
  ? response
  : [];

    setStudents(
      studentData.map((student) => ({
        ...student,
        id: student._id ,
         studentCode: student.studentId,
      }))
    );

  } catch (error) {
    console.error("Error fetching students:", error);
    alert("Unable to load students");
  } finally {
    setLoading(false);
  }
};
// Fetch courses from backend
const loadCourses = async () => {
  try {
    const response = await getCourses();

    console.log("Course response:", response);

    const courseData = Array.isArray(response?.data)
      ? response.data
      : Array.isArray(response)
      ? response
      : [];

    setCourses(courseData);
  } catch (error) {
    console.error("Error fetching courses:", error);
    alert("Unable to load courses");
  }
};
useEffect(() => {
  loadStudents();
  loadCourses();
}, []);

// Open Course form
const handleCourseAdd = () => {
  setEditingCourseId(null);

  setCourseForm({
    courseId: "",
    courseName: "",
    description: "",
    duration: "",
    fees: "",
  });

  setShowCourseForm(true);
};

// Handle Course input changes
const handleCourseChange = (e) => {
  setCourseForm({
    ...courseForm,
    [e.target.name]: e.target.value,
  });
};

// Save Course
const handleCourseSubmit = async (e) => {
  e.preventDefault();

  try {
    if (editingCourseId) {
      await updateCourse(editingCourseId, courseForm);
      alert("Course updated successfully!");
    } else {
      await addCourse(courseForm);
      alert("Course added successfully!");
    }

    await loadCourses();
    setShowCourseForm(false);
    setEditingCourseId(null);
  } catch (error) {
    console.error("Course save error:", error);
    alert("Unable to save course");
  }
};

// Delete Course
const handleCourseDelete = async (id) => {
  if (window.confirm("Are you sure you want to delete this course?")) {
    try {
      await deleteCourse(id);
      alert("Course deleted successfully!");
      await loadCourses();
    } catch (error) {
      console.error("Course delete error:", error);
      alert("Unable to delete course");
    }
  }
};

  // Open add form
  const handleAdd = () => {
    setEditingId(null);
    setFormData({
      studentId: "",
      name: "",
      email: "",
      course: "",
    });
    setShowForm(true);
  };

  // Open edit form
  const handleEdit = (student) => {
  setEditingId(student.id);

  setFormData({
    name: student.name || "",
    email: student.email || "",
    course: student.course || "",
    studentId: student.studentCode || 
    student.studentId || "",
  });

  setShowForm(true);
};

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  
  // Save student

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (editingId) {
      await updateStudent(editingId, formData);
      alert("Student updated successfully!");
    } else {
      await addStudent(formData);
      alert("Student added successfully!");
    }

    await loadStudents();
  

    setShowForm(false);
    setEditingId(null);

    setFormData({
      studentId: "",
      name: "",
      email: "",
      course: ""
    });

  } catch (error) {
    console.error("Student save error:", error);
    alert("Unable to save student");
  }
};

  // Delete student
  const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this student?"
  );

  if (confirmDelete) {
    try {
      await deleteStudent(id);

      alert("Student deleted successfully!");

      await loadStudents();

    } catch (error) {
      console.error("Delete error:", error);
      alert("Unable to delete student");
    }
  }
};

  // Search students
  const filteredStudents = students.filter((student) =>
    [
      student.id,
      student.name,
      student.email,
      student.course,
    ].some((value) =>
      String(value ?? "")
  .toLowerCase()
  .includes(search.toLowerCase())
    )
  );

  const filteredCourses = courses.filter((course) =>
  [
    course.courseId,
    course.courseName,
    course.description,
    course.duration,
  ].some((value) =>
    String(value ?? "")
      .toLowerCase()
      .includes(courseSearch.toLowerCase())
  )
);
  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Student Management System</h2>

        <p className="menu-title">MAIN MENU</p>

        {menu.map((item) => (
          <button
            key={item}
            className={activePage === item ? "active" : ""}
            onClick={() => setActivePage(item)}
          >
            {item}
          </button>
        ))}
      </aside>

      {/* Main content */}
      <main className="main-content">

        <header className="topbar">
          <h2>{activePage}</h2>
          <span>Student Management System</span>
        </header>

        {/* Dashboard */}
        {activePage === "Dashboard" && (
          <>
            <h1>Welcome to Student Management System</h1>
            <p>Manage students, courses, and attendance easily.</p>

            <div className="stats">
              <div className="stat-card">
                <h3>Total Students</h3>
                <h1>{students.length}</h1>
              </div>

              <div className="stat-card">
                <h3>Active Courses</h3>
                <h1>25</h1>
              </div>

              <div className="stat-card">
                <h3>Total Teachers</h3>
                <h1>8</h1>
              </div>

              <div className="stat-card">
                <h3>Attendance Rate</h3>
                <h1>95%</h1>
              </div>
            </div>
          </>
        )}

        {/* Students Module */}
        {activePage === "Students" && (
          <section className="content-card">

            <h2>Students Management</h2>

            <div className="student-header">
              <h3>Student List ({students.length})</h3>

              <button
                className="add-btn"
                onClick={handleAdd}
              >
                + Add New Student
              </button>
            </div>

            {/* Add / Edit Form */}
            {showForm && (
              <form
                className="student-form"
                onSubmit={handleSubmit}
              >
                <h3>
                  {editingId ? "Edit Student" : "Add New Student"}
                </h3>
              <label>Student ID</label>
            <input
                type="text"
                 name="studentId"
                  placeholder="Enter student ID"
                  value={formData.studentId}
                  onChange={handleChange}
                      required
                />
                <label>Student Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter student name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <label>Course</label>
                <input
                  type="text"
                  name="course"
                  placeholder="Enter course name"
                  value={formData.course}
                  onChange={handleChange}
                  required
                />

                <div className="form-actions">
                  <button type="submit" className="save-btn">
                    {editingId ? "Update Student" : "Save Student"}
                  </button>

                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Search */}
            <input
              className="search-input"
              type="text"
              placeholder="Search by ID, name, email or course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* Student Table */}
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Course</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.studentCode}</td>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.course}</td>
                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredStudents.length === 0 && (
                    <tr>
                      <td colSpan="5">
                        No students found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </section>
        )}

        {/* Other Modules */}
        {["Courses", "Teachers", "Attendance"].includes(activePage) && (
          <section className="content-card">
            <h2>{activePage} Management</h2>
            <p>
              Your {activePage.toLowerCase()} module will appear here.
            </p>
          </section>
        )}

      </main>
    </div>
  );
}

export default App;