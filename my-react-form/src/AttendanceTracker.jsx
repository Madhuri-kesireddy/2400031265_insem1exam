import React, { useState, useMemo } from "react";

const initialStudents = [
  { id: 1, name: "Madhuri", isPresent: false },
  { id: 2, name: "Srinu", isPresent: false },
  { id: 3, name: "Laxmi", isPresent: false },
  { id: 4, name: "Kowshik", isPresent: false },
];

const AttendanceTracker = () => {
  const [students, setStudents] = useState(initialStudents);

  const presentCount = useMemo(
    () => students.filter((s) => s.isPresent).length,
    [students]
  );

  const handleTogglePresent = (id) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, isPresent: !s.isPresent } : s
      )
    );
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>  Attendance Tracker</h1>
      <div
        
      >
        <p>Total Students: {students.length}</p>
        <p>Students Present: {presentCount}</p>
      </div>

      <h2>Student List</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((student) => (
          <li
            key={student.id}
            
          >
            <input
              type="checkbox"
              checked={student.isPresent}
              onChange={() => handleTogglePresent(student.id)}
              style={{ marginRight: "10px", transform: "scale(1.2)" }}
            />
            <label
              style={{
                fontWeight: student.isPresent ? "bold" : "normal",
              }}
            >
              {student.name}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AttendanceTracker;
