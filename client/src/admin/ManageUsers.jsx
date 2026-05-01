import React, { useState, useEffect } from "react";
import "./ManageUsers.css";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";

function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const [editingUser, setEditingUser] = useState(null);
    const [editForm, setEditForm] = useState({
        name: "",  
        username: "",
        mobilenumber: "",
        password: "",
    });

    useEffect(() => {fetchUsers()}, []);

    const fetchUsers = async () => {
        setLoading(true);   
            setError("");
        try {
            const res = await axiosInstance.get("/api/user/all");
            if (!res.ok) throw new Error("Failed to fetch users");
            const data = res.data;
            setUsers(data.users || []);
        } catch (err) {
            setError("Unable to load users.");
        } finally {
            setLoading(false);
        }
    };
            


  return (
 <div className="container">
      <h2>Manage Users</h2>
      <button className="back-btn" onClick={() => navigate("/admin")}>
        Back
      </button>
      {loading && <p className="manage-user-loading">Loading users...</p>}
      {error && <p className="manage-user-error">{error}</p>}
      {!loading && !error && users.length > 0 && (
        <table className="simple-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                
                <td>
                  <button onClick={() => openEdit(u)}>Edit</button>
                  <button onClick={() => deleteUser(u._id)} className="btn-delete">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {!loading && !error && users.length === 0 && (
        <p className="manage-user-empty">No users yet. Sign up from the Signup page to add users.</p>
      )}
      {editingUser && (
        <div className="modal-overlay" onClick={closeEdit}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Edit User</h3>
            <form onSubmit={saveEdit}>
              <label>Name</label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
                required
              />
              <label>Email</label>
              <input
                type="text"
                value={editForm.username}
                onChange={(e) => setEditForm((f) => ({ ...f, username: e.target.value }))}
                required
              />
              <label>Mobile Number</label>
              <input
                type="text"
                value={editForm.mobilenumber}
                onChange={(e) => setEditForm((f) => ({ ...f, mobilenumber: e.target.value }))}
                required
              />
              <label>New Password (leave blank to keep current)</label>
              <input
                type="password"
                value={editForm.password}
                onChange={(e) => setEditForm((f) => ({ ...f, password: e.target.value }))}
                placeholder="Optional"
              />
              <div className="modal-actions">
                <button type="submit">Save</button>
                <button type="button" onClick={closeEdit}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageUsers;   