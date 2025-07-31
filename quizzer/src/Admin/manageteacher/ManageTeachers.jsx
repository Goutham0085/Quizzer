
import React from 'react';
import Sidebar from '../components/Sidebar';

export default function ManageTeachers() {
  const teachers = [
    { name: 'Dr. Evelyn Reed', email: 'e.reed@university.edu', subjects: 'Physics, Calculus', date: '2025-07-15' },
    { name: 'Prof. John Doe', email: 'j.doe@uni.edu', subjects: 'Biology', date: '2025-07-16' }
  ];
  return (
    <div className="admin-container">
      <Sidebar />
      <div className="admin-content">
        <div className="header-row">
          <h2>Manage Teachers</h2>
          <button className="add-btn">+ Add New Teacher</button>
        </div>
        <table className="data-table">
          <thead>
            <tr><th>Name</th><th>Subject(s)</th><th>Date Registered</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {teachers.map((t, i) => (
              <tr key={i}>
                <td><strong>{t.name}</strong><br /><span className="subtext">{t.email}</span></td>
                <td>{t.subjects}</td>
                <td>{t.date}</td>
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
