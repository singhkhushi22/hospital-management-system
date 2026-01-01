import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function PharmacyForm({ editingItem = null, onSuccess, onCancel }) {
  const [form, setForm] = useState({ name: '', category: '', quantity: '', price: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API = 'http://localhost:5000/api/pharmacists';

  useEffect(() => {
    if (editingItem) {
      setForm({
        name: editingItem.name || '',
        category: editingItem.category || '',
        quantity: editingItem.quantity || '',
        price: editingItem.price || '',
      });
    } else {
      setForm({ name: '', category: '', quantity: '', price: '' });
    }
  }, [editingItem]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const createItem = async () => {
    setLoading(true); setError(null);
    try {
      await axios.post(`${API}/add`, form);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create item');
    } finally { setLoading(false); }
  };

  const updateItem = async () => {
    if (!editingItem) return;
    setLoading(true); setError(null);
    try {
      await axios.put(`${API}/update/${editingItem._id}`, form);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update item');
    } finally { setLoading(false); }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    editingItem ? updateItem() : createItem();
  };

  return (
    <div className="card form-card">
      <div className="form-header"><h3>{editingItem ? 'Edit Item' : 'Add New Item'}</h3></div>
      <form className="pharmacy-form" onSubmit={handleSubmit}>
        <label>Name<input name="name" value={form.name} onChange={handleChange} required /></label>
        <label>Category<input name="category" value={form.category} onChange={handleChange} /></label>
        <label>Quantity<input name="quantity" value={form.quantity} onChange={handleChange} /></label>
        <label>Price<input name="price" value={form.price} onChange={handleChange} /></label>
        {error && <div className="form-error">{error}</div>}
        <div className="form-actions">
          <button type="button" className="btn btn-muted" onClick={onCancel} disabled={loading}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : editingItem ? 'Update Item' : 'Add Item'}</button>
        </div>
      </form>
    </div>
  );
}
