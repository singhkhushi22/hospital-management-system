import React from 'react';

export default function PharmacyTable({ items = [], onEdit, onDelete }) {
  if (!Array.isArray(items)) items = [];

  return (
    <div className="card table-card">
      <table className="pharmacy-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center', padding: '18px' }}>No items found.</td>
            </tr>
          ) : (
            items.map((item, i) => (
              <tr key={item._id || i}>
                <td>{i + 1}</td>
                <td>{item?.name || '-'}</td>
                <td>{item?.category || '-'}</td>
                <td>{item?.quantity || '-'}</td>
                <td>{item?.price || '-'}</td>
                <td className="actions-cell">
                  <button className="btn btn-secondary" onClick={() => onEdit(item)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => onDelete(item._id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
