import React, { useState, useEffect } from "react";
import { API } from "../api";
import "./ItemForm.css"; 

export default function ItemForm({ selected, refresh, clearSelection }) {
  const [form, setForm] = useState({ name: "", description: "", status: "Active" });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (selected) {
      setForm({ name: selected.name || "", description: selected.description || "", status: selected.status || "Active" });
      setPreview(selected.image ? `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/${selected.image}` : "");
    } else {
      setForm({ name: "", description: "", status: "Active" });
      setImageFile(null);
      setPreview("");
    }
  }, [selected]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("Name is required");
    const data = new FormData();
    data.append("name", form.name);
    data.append("description", form.description);
    data.append("status", form.status);
    if (imageFile) data.append("image", imageFile);

    try {
      if (selected) {
        await API.put(`/items/${selected._id}`, data);
      } else {
        await API.post("/items", data);
      }
      refresh();
      clearSelection();
    } catch (err) {
      console.error(err);
      alert("Operation failed");
    }
  };

  return (
    
    <div className="glass-form-container"> 
      <form onSubmit={handleSubmit} className="glass-form">
        <label>Name</label>
        <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        
        <label>Description</label>
        <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows="3" />
        
        <label>Status</label>
        <select value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
          <option>Active</option>
          <option>Inactive</option>
        </select>
        
        <label>Image</label>
        <input type="file" accept="image/*" onChange={e => { setImageFile(e.target.files[0]); setPreview(URL.createObjectURL(e.target.files[0])); }} />
        
        {preview && <img src={preview} alt="preview" className="preview" />}
        
        {}
        <div className="form-actions"> 
          <button type="submit" className="btn btn-primary">{selected ? "Update" : "Create"}</button>
          {selected && <button type="button" onClick={clearSelection} className="btn btn-secondary">Cancel</button>}
        </div>
      </form>
    </div>
  );
}