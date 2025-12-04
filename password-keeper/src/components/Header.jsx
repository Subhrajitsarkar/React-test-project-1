import React from "react";

export default function Header({ total, query, onQuery }) {
    return (
        <header className="header">
            <h1>Password Keeper</h1>
            <div className="centered-sub">
                <div className="total">Total Passwords: <strong>{total}</strong></div>
                <div className="search-row">
                    <label style={{ marginRight: 8 }}>Search:</label>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => onQuery(e.target.value)}
                        placeholder="search by title"
                    />
                </div>
            </div>
        </header>
    );
}
