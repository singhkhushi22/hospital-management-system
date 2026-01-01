// PatientDoctorsPage.jsx (Simplified, patient ID taken from JWT)

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext.jsx';
import './patient-doctors.css';

export default function PatientDoctorsPage() {
  const { user } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch doctors
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const res = await axios.get('http://localhost:5000/api/doctors/all');
        const arr = Array.isArray(res.data.data) ? res.data.data : [];
        setDoctors(arr);
        setError(null);
      } catch (err) {
        console.error(err);
        setError('Failed to load doctors.');
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const handleBookAppointment = (doctor) => {
    setSelectedDoctor(doctor);
    setAppointmentDate('');
    setAppointmentTime('');
    setSuccessMessage('');
  };

  const submitAppointment = async () => {
    if (!appointmentDate || !appointmentTime) return alert('Please select date and time');

    try {
      const res = await axios.post('http://localhost:5000/api/appointments/add', {
        doctorId: selectedDoctor._id,
        date: appointmentDate,
        time: appointmentTime,
      }, {
        headers: {
          Authorization: `Bearer ${user.token}` // JWT token used to identify patient
        }
      });

      if (res.data.success) {
        setSuccessMessage('Appointment booked successfully!');
        setSelectedDoctor(null);
      } else {
        alert('Failed to book appointment: ' + res.data.message);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to book appointment.');
    }
  };

  if (loading) return <p>Loading doctors...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div className="patient-doctors-page">
      <h2>Available Doctors</h2>
      <div className="doctor-list">
        {doctors.length === 0 ? (
          <p>No doctors available.</p>
        ) : (
          doctors.map((doc) => (
            <div key={doc._id} className="doctor-card">
              <h3>{doc.name || '-'}</h3>
              <p>Specialty: {doc.specialty || '-'}</p>
              <p>Phone: {doc.phone || '-'}</p>
              <p>Email: {doc.email || '-'}</p>
              <button onClick={() => handleBookAppointment(doc)}>Book Appointment</button>
            </div>
          ))
        )}
      </div>

      {selectedDoctor && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Book Appointment with Dr. {selectedDoctor.name}</h3>
            <label>
              Date:
              <input type="date" value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)} />
            </label>
            <label>
              Time:
              <input type="time" value={appointmentTime} onChange={(e) => setAppointmentTime(e.target.value)} />
            </label>
            <div className="modal-actions">
              <button onClick={() => setSelectedDoctor(null)}>Cancel</button>
              <button onClick={submitAppointment}>Confirm</button>
            </div>
          </div>
        </div>
      )}

      {successMessage && (
        <div className="success-message">
          <p>{successMessage}</p>
        </div>
      )}
    </div>
  );
}