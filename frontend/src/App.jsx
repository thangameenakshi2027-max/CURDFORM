import React, { useState, useEffect } from "react";
import { API } from "./api";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";
import './styles.css';

export default function App() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);

  const fetchItems = async () => {
    try {
      const res = await API.get("/items");
      setItems(res.data);
    } catch (err) {
      console.error(err);
      alert("Could not fetch items. Make sure backend is running.");
    }
  };

  useEffect(() => { fetchItems(); }, []);

  return (
    <div className="container">
      <h1>MERN CRUD</h1>
      <div className="card">
        <ItemForm selected={selected} refresh={fetchItems} clearSelection={() => setSelected(null)} />
      </div>
      <div className="card">
        <ItemList items={items} refresh={fetchItems} setSelected={setSelected} />
      </div>
    </div>
  );
}
