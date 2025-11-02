import React from "react";
import { API } from "../api";
import "./ItemList.css"; 

export default function ItemList({ items, refresh, setSelected }) {
  const handleDelete = async (id) => {
    if (!confirm("Delete this item?")) return;
    await API.delete(`/items/${id}`);
    refresh();
  };

  const apiBase = import.meta.env.VITE_API_URL || "http://localhost:5000";

  return (
  
    <div className="item-list-container">
      {items.length === 0 && <p className="no-items-message">No items yet.</p>}
      
      {items.map(item => (
       
        <div key={item._id} className="item-card">
          
          {}
          <div className="item-content">
            <h3>{item.name}</h3>
            {item.description && <p>{item.description}</p>}
            <p><strong>Status:</strong> {item.status}</p>
            <small>Created {new Date(item.createdAt).toLocaleString()}</small>
            
            {item.image && (
              <div className="item-image-container">
                <img src={`${apiBase}/${item.image}`} alt={item.name} className="preview" />
              </div>
            )}
          </div>
          
          {}
          <div className="item-actions">
            <button onClick={() => setSelected(item)} className="btn btn-primary">Edit</button>
            <button onClick={() => handleDelete(item._id)} className="btn btn-danger">Delete</button>
          </div>
          
        </div>
      ))}
    </div>
  );
}