
import React from 'react';
import Sidebar from '../components/Sidebar';

export default function SystemLogs() {
  const logs = [
    { time: '2025-07-20 12:30', action: 'Teacher Added', user: 'Admin' },
    { time: '2025-07-20 13:00', action: 'Student Deleted', user: 'Admin' }
  ];
  return (
    <div className="admin-container">
      <Sidebar />
      <div className="admin-content">
        <h2>System Logs</h2>
        <table className="data-table">
          <thead>
            <tr><th>Time</th><th>Action</th><th>User</th></tr>
          </thead>
          <tbody>
            {logs.map((l, i) => (
              <tr key={i}>
                <td>{l.time}</td>
                <td>{l.action}</td>
                <td>{l.user}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
