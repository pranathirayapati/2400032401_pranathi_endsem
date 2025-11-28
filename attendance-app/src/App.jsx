import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useReducer } from 'react'

const initialStudents = [
  { id: 1, name: "Ram", status: "Not Marked" },
  { id: 2, name: "Sita", status: "Not Marked" },
  { id: 3, name: "Asha", status: "Not Marked" }
];

function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map(s => (s.id === action.id ? { ...s, status: "Present" } : s));
    case "MARK_ABSENT":
      return state.map(s => (s.id === action.id ? { ...s, status: "Absent" } : s));
    case "RESET":
      return state.map(s => ({ ...s, status: "Not Marked" }));
    default:
      return state;
  }
}

export default function App() {
  const [students, dispatch] = useReducer(reducer, initialStudents);

  return (
    <div style={{ maxWidth: 700, margin: "30px auto", fontFamily: "Arial, sans-serif" }}>
      <h2>Student Attendance Tracker</h2>

      <div style={{ marginBottom: 14 }}>
        <button onClick={() => dispatch({ type: "RESET" })} style={{ padding: "8px 12px", cursor: "pointer" }}>
          RESET
        </button>
      </div>

      <div style={{ marginBottom: 20 }}>
        {students.map(s => (
          <div key={s.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                                   padding: "8px 10px", border: "1px solid #e0e0e0", borderRadius: 4, marginBottom: 8 }}>
            <div>
              <strong>{s.name}</strong> <span style={{ color: "#666" }}>— {s.status}</span>
            </div>

            <div>
              <button onClick={() => dispatch({ type: "MARK_PRESENT", id: s.id })} style={{ marginRight: 8, padding: "6px 10px", cursor: "pointer" }}>
                Mark Present
              </button>
              <button onClick={() => dispatch({ type: "MARK_ABSENT", id: s.id })} style={{ padding: "6px 10px", cursor: "pointer" }}>
                Mark Absent
              </button>
            </div>
          </div>
        ))}
      </div>

      <h3>Final Attendance</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }} border="1">
        <thead style={{ background: "#f7f7f7" }}>
          <tr>
            <th style={{ padding: 8 }}>ID</th>
            <th style={{ padding: 8 }}>Name</th>
            <th style={{ padding: 8 }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td style={{ padding: 8, textAlign: "center" }}>{s.id}</td>
              <td style={{ padding: 8 }}>{s.name}</td>
              <td style={{ padding: 8, textAlign: "center" }}>{s.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}