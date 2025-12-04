import React, { useEffect, useState } from "react";

export default function AddForm({ onAdd, editing, onUpdate, onCancel }) {
    const [title, setTitle] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        if (editing) {
            setTitle(editing.title);
            setPassword(editing.password);
        } else {
            setTitle("");
            setPassword("");
        }
    }, [editing]);

    const handleAdd = (e) => {
        e.preventDefault();
        if (!title.trim()) {
            alert("Please enter a title.");
            return;
        }
        onAdd(title, password);
        setTitle("");
        setPassword("");
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        if (!title.trim()) {
            alert("Please enter a title.");
            return;
        }
        onUpdate(editing.id, title, password);
    };

    return (
        <form className="form" onSubmit={editing ? handleUpdate : handleAdd}>
            <div className="form-row">
                <label>Title:</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. gmail" />
            </div>

            <div className="form-row">
                <label>Password:</label>
                <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="your password" />
            </div>

            <div className="form-actions">
                {!editing ? (
                    <button type="submit">Add</button>
                ) : (
                    <>
                        <button type="submit">Update</button>
                        <button type="button" onClick={onCancel} className="muted">Cancel</button>
                    </>
                )}
            </div>
        </form>
    );
}
