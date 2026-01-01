import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PharmacyTable from './PharmacyTable';
import PharmacyForm from './PharmacyForm';
import './pharmacy-styles.css';

export default function PharmacyManagementPage() {
  const [items, setItems] = useState([]);
  const [viewMode, setViewMode] = useState('list');
  const [editingItem, setEditingItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchItems = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get('http://localhost:5000/api/pharmacists/all');
      const arr = Array.isArray(res.data.data) ? res.data.data : [];
      setItems(arr);
      setError(null);
    } catch (err) {
      console.error('Error fetching items:', err);
      setError('Failed to load items');
    } finally { setIsLoading(false); }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleEdit = (item) => { setEditingItem(item); setViewMode('form'); };
  const handleDelete = async (id) => { if (!window.confirm('Delete?')) return; await axios.delete(`http://localhost:5000/api/pharmacists/delete/${id}`); fetchItems(); };
  const handleCreateNew = () => { setEditingItem(null); setViewMode('form'); };
  const handleFormSuccess = () => { setViewMode('list'); fetchItems(); };

  const renderContent = () => {
    if (error) return <div style={{ color: 'red' }}>{error}</div>;
    if (isLoading) return <p>Loading items...</p>;
    if (viewMode === 'form') return <PharmacyForm editingItem={editingItem} onSuccess={handleFormSuccess} onCancel={() => setViewMode('list')} />;
    return (
      <>
        <button className="btn btn-primary" onClick={handleCreateNew}>+ Add Item</button>
        <PharmacyTable items={items} onEdit={handleEdit} onDelete={handleDelete} />
      </>
    );
  };

  return (
    <div className="dashboard-content-area">
      <h2 className="content-title">Pharmacy Management</h2>
      {renderContent()}
    </div>
  );
}
