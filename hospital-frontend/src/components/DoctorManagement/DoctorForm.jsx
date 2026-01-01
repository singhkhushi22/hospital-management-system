// File: src/components/DoctorManagement/DoctorForm.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';


export default function DoctorForm({ editingDoctor = null, onSuccess, onCancel }) {
const [form, setForm] = useState({ name: '', specialty: '', phone: '', email: '' });
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);


const API = 'http://localhost:5000/api/doctors'; // base


useEffect(() => {
if (editingDoctor) {
setForm({
name: editingDoctor.name || '',
specialty: editingDoctor.specialty || '',
phone: editingDoctor.phone || '',
email: editingDoctor.email || '',
});
} else {
setForm({ name: '', specialty: '', phone: '', email: '' });
}
}, [editingDoctor]);


const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });


const createDoctor = async () => {
setLoading(true);
setError(null);
try {
await axios.post(`${API}/add`, form);
onSuccess();
} catch (err) {
console.error('Create doctor failed', err);
setError(err.response?.data?.message || 'Failed to create doctor');
} finally {
setLoading(false);
}
};


const updateDoctor = async () => {
if (!editingDoctor) return;
setLoading(true);
setError(null);
try {
await axios.put(`${API}/update/${editingDoctor._id || editingDoctor.id}`, form);
onSuccess();
} catch (err) {
console.error('Update doctor failed', err);
setError(err.response?.data?.message || 'Failed to update doctor');
} finally {
setLoading(false);
}
};


const handleSubmit = (e) => {
e.preventDefault();
if (editingDoctor) updateDoctor();
else createDoctor();
};


return (
<div className="card form-card">
<div className="form-header">
<h3>{editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}</h3>
</div>


<form className="doctor-form" onSubmit={handleSubmit}>
<label>
Name
<input
name="name"
value={form.name}
onChange={handleChange}
required
placeholder="Dr. John Doe"
/>
</label>


<label>
Specialty
<input
name="specialty"
value={form.specialty}
onChange={handleChange}
placeholder="Cardiologist, Pediatrician..."
/>
</label>


<label>
Phone
<input
name="phone"
value={form.phone}
onChange={handleChange}
placeholder="+91 98765 43210"
/>
</label>


<label>
Email
<input
name="email"
type="email"
value={form.email}
onChange={handleChange}
placeholder="doctor@example.com"
/>
</label>


{error && <div className="form-error">{error}</div>}


<div className="form-actions">
<button type="button" className="btn btn-muted" onClick={onCancel} disabled={loading}>
Cancel
</button>


<button type="submit" className="btn btn-primary" disabled={loading}>
{loading ? 'Saving...' : editingDoctor ? 'Update Doctor' : 'Create Doctor'}
</button>
</div>
</form>
</div>
);
}