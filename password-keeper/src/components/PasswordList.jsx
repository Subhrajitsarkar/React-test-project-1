import React from "react";

export default function PasswordList({ list, onDelete, onEdit }) {
    if (!list || list.length === 0) {
        return <div style={{ marginTop: 8 }}>No entries found.</div>;
    }

    return (
        <ul className="pw-list">
            {list.map((item) => (
                <li key={item.id} className="pw-item">
                    <span className="pw-title">{item.title}</span>
                    <span className="pw-pass">{item.password}</span>
                    <button onClick={() => onDelete(item.id)} className="small-btn">Delete</button>
                    <button onClick={() => onEdit(item)} className="small-btn muted">Edit</button>
                </li>
            ))}
        </ul>
    );
}
