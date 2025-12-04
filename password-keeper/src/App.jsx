import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import AddForm from "./components/AddForm";
import PasswordList from "./components/PasswordList";

const STORAGE_KEY = "password_keeper_passwords_v1";

export default function App() {
  const [passwords, setPasswords] = useState([]);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);

  // load once
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setPasswords(parsed);
      }
    } catch (err) {
      console.error("Failed reading localStorage:", err);
      setPasswords([]);
    }
  }, []);

  // helper to update state + persist immediately
  const persistSet = (updater) => {
    setPasswords((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (err) {
        console.error("Failed writing localStorage:", err);
      }
      return next;
    });
  };

  const addPassword = (title, password) => {
    const newEntry = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
      title: title.trim(),
      password,
    };
    persistSet((prev) => [newEntry, ...prev]);
  };

  const deletePassword = (id) => {
    persistSet((prev) => prev.filter((x) => x.id !== id));
    if (editing && editing.id === id) setEditing(null);
  };

  const startEdit = (entry) => {
    setEditing(entry);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const updatePassword = (id, title, password) => {
    persistSet((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, title: title.trim(), password } : item
      )
    );
    setEditing(null);
  };

  const cancelEdit = () => setEditing(null);

  const filtered = passwords.filter((p) =>
    p.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="app">
      <Header total={passwords.length} query={query} onQuery={setQuery} />
      <main className="main-grid">
        <section className="left-col">
          <AddForm
            onAdd={addPassword}
            editing={editing}
            onUpdate={updatePassword}
            onCancel={cancelEdit}
          />

          <div style={{ marginTop: 30 }}>
            <h3>All Passwords</h3>
            <PasswordList list={filtered} onDelete={deletePassword} onEdit={startEdit} />
          </div>
        </section>

        <section className="center-col">
          {/* intentionally empty to give the centered look */}
        </section>

        <section className="right-col">
          {/* intentionally empty */}
        </section>
      </main>
    </div>
  );
}
