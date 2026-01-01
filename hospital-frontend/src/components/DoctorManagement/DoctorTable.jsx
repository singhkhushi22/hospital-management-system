// File: src/components/DoctorManagement/DoctorTable.jsx
import React from 'react';


export default function DoctorTable({ doctors = [], onEdit, onDelete }) {
// SAFETY: Ensure doctors is always an array
if (!Array.isArray(doctors)) doctors = [];


return (
<div className="card table-card">
<table className="doctor-table">
<thead>
<tr>
<th>#</th>
<th>Name</th>
<th>Specialty</th>
<th>Phone</th>
<th>Email</th>
<th>Actions</th>
</tr>
</thead>
<tbody>
{doctors.length === 0 ? (
<tr>
<td colSpan="6" style={{ textAlign: 'center', padding: '18px' }}>
No doctors found.
</td>
</tr>
) : (
doctors.map((doc, i) => (
<tr key={doc._id || doc.id || i}>
<td>{i + 1}</td>
<td>{doc?.name || '-'}</td>
<td>{doc?.specialty || '-'}</td>
<td>{doc?.phone || '-'}</td>
<td>{doc?.email || '-'}</td>
<td className="actions-cell">
<button className="btn btn-secondary" onClick={() => onEdit(doc)}>
Edit
</button>
<button
className="btn btn-danger"
onClick={() => onDelete(doc._id || doc.id)}
>
Delete
</button>
</td>
</tr>
))
)}
</tbody>
</table>
</div>
);
}