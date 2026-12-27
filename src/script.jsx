import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "../style.css";

const students = [
  {
    name: "Aarav Kumar",
    registerNumber: "CSE2026001",
    department: "Computer Science",
    cgpa: 8.7,
    status: "Active"
  },
  {
    name: "Diya Sharma",
    registerNumber: "ECE2026002",
    department: "Electronics",
    cgpa: 9.1,
    status: "Active"
  },
  {
    name: "Rohan Patel",
    registerNumber: "IT2026003",
    department: "Information Technology",
    cgpa: 7.9,
    status: "On Leave"
  },
  {
    name: "Meera Reddy",
    registerNumber: "ME2026004",
    department: "Mechanical Engineering",
    cgpa: 8.4,
    status: "Active"
  }
];

function Header() {
  return (
    <header className="header">
      <h1>Student Academic Management</h1>
      <p>View student details and academic performance</p>
    </header>
  );
}

function StudentCard({ student, onViewDetails }) {
  const statusClass =
    student.status === "On Leave" ? "status on-leave" : "status";

  return (
    <article className="student-card">
      <h3>{student.name}</h3>
      <p><strong>Register number:</strong> {student.registerNumber}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>CGPA:</strong> {student.cgpa}</p>
      <p>
        <strong>Status:</strong>{" "}
        <span className={statusClass}>{student.status}</span>
      </p>
      <button
        className="view-button"
        type="button"
        onClick={() => onViewDetails(student)}
        aria-label={`View academic details for ${student.name}`}
      >
        View Details
      </button>
    </article>
  );
}

function StudentList({ students, onSelectStudent }) {
  return (
    <section aria-labelledby="student-list-heading">
      <div className="section-heading">
        <h2 id="student-list-heading">Students</h2>
        <span>{students.length} records</span>
      </div>

      <div className="student-list">
        {students.map((student) => (
          <StudentCard
            key={student.registerNumber}
            student={student}
            onViewDetails={onSelectStudent}
          />
        ))}
      </div>
    </section>
  );
}

function StudentDetails({ student }) {
  return (
    <div>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Register number:</strong> {student.registerNumber}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>CGPA:</strong> {student.cgpa}</p>
      <p><strong>Academic status:</strong> {student.status}</p>
    </div>
  );
}

function Modal({ student, onClose }) {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }

      // The close button is the only focusable control in this dialog.
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [onClose]);

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={handleBackdropClick}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-dialog-title"
        aria-describedby="student-dialog-description"
      >
        <h2 id="student-dialog-title">Student Details</h2>
        <div id="student-dialog-description">
          <StudentDetails student={student} />
        </div>
        <button
          ref={closeButtonRef}
          className="close-button"
          type="button"
          onClick={onClose}
          aria-label="Close student details"
        >
          Close
        </button>
      </section>
    </div>
  );
}

function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function openStudentDetails(student) {
    setSelectedStudent(student);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setSelectedStudent(null);
  }

  return (
    <>
      <Header />
      <main>
        <StudentList
          students={students}
          onSelectStudent={openStudentDetails}
        />
      </main>

      {isModalOpen && selectedStudent && (
        <Modal student={selectedStudent} onClose={closeModal} />
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);