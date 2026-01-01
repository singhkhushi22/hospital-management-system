// File: src/components/DoctorManagement/DoctorManagementPage.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DoctorTable from './DoctorTable';
import DoctorForm from './DoctorForm';
import './doctor-styles.css';

export default function DoctorManagementPage() {
    const [doctors, setDoctors] = useState([]);
    const [viewMode, setViewMode] = useState('list');
    const [editingDoctor, setEditingDoctor] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchDoctors = async () => {
        try {
            setIsLoading(true);
            const res = await axios.get('http://localhost:5000/api/doctors/all');
            console.log('Fetched doctors:', res.data);

            const doctorsArray = Array.isArray(res.data.data) ? res.data.data : [];
            setDoctors(doctorsArray);
            setError(null);
        } catch (err) {
            console.error('Error fetching doctors:', err);
            setError('Failed to load doctors. Check backend.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = (doctor) => {
        setEditingDoctor(doctor);
        setViewMode('form');
    };

    const handleDeleteDoctor = async (id) => {
        if (!window.confirm('Are you sure you want to delete this doctor?')) return;
        try {
            await axios.delete(`http://localhost:5000/api/doctors/delete/${id}`);
            fetchDoctors();
        } catch (err) {
            console.error('Failed to delete doctor:', err);
        }
    };

    const handleCreateNew = () => {
        setEditingDoctor(null);
        setViewMode('form');
    };

    const handleFormSuccess = () => {
        setViewMode('list');
        fetchDoctors();
    };

    useEffect(() => {
        fetchDoctors();
    }, []);

    const renderContent = () => {
        if (error) {
            return (
                <div className="error-message" style={{ color: 'red', padding: '20px', border: '1px solid red' }}>
                    <h3>Module Load Error</h3>
                    <p>{error}</p>
                    <p>Check your backend server and the network tab (F12).</p>
                </div>
            );
        }

        if (isLoading) return <p className="loading-text">Loading doctors...</p>;

        if (viewMode === 'form') {
            return (
                <DoctorForm
                    editingDoctor={editingDoctor}
                    onSuccess={handleFormSuccess}
                    onCancel={() => setViewMode('list')}
                />
            );
        }

        // viewMode === 'list'
        return (
            <>
                <button className="btn btn-primary" onClick={handleCreateNew} style={{ marginBottom: '12px' }}>
                    + Add New Doctor
                </button>
                <DoctorTable
                    doctors={doctors}
                    onEdit={handleEdit}
                    onDelete={handleDeleteDoctor}
                />
            </>
        );
    };

    return (
        <div className="dashboard-content-area">
            <h2 className="content-title">Doctor Management</h2>
            {renderContent()}
        </div>
    );
}