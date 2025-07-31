
import React from 'react';
import Sidebar from '../components/Sidebar';

export default function ManageStudents() {
  const students = [
    { name: 'Alice Smith', email: 'alice@uni.edu', class: 'BSc Physics', date: '2025-07-10' },
    { name: 'Bob Johnson', email: 'bob@uni.edu', class: 'BSc Math', date: '2025-07-12' }
  ];
  return (
    <div className="admin-container">
      <Sidebar />
      <div className="admin-content">
        <div className="header-row">
          <h2>Manage Students</h2>
          <button className="add-btn">+ Add New Student</button>
        </div>
        <table className="data-table">
          <thead>
            <tr><th>Name</th><th>Class</th><th>Date Registered</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={i}>
                <td><strong>{s.name}</strong><br /><span className="subtext">{s.email}</span></td>
                <td>{s.class}</td>
                <td>{s.date}</td>
                <td>
                  <button className="action-btn edit">Edit</button>
                  <button className="action-btn delete">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
