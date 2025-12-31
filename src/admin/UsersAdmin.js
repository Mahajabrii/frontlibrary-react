import { useEffect, useState } from "react";
import api from "../api/axios";

function UsersAdmin() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleId, setRoleId] = useState(1);
  const [passwordHash, setPasswordHash] = useState("");

  const loadUsers = () => {
    api.get("/User/GetUsers").then(res => setUsers(res.data));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // ======================
  // ADD USER
  // ======================
  const addUser = async () => {
    await api.post("/User/AddUser", {
      name,
      email,
      passwordHash,
      roleId
    });

    resetForm();
    loadUsers();
  };

  const startEdit = (user) => {
    setEditingUser(user);
    setName(user.name);
    setEmail(user.email);
    setRoleId(user.roleId);
  };

  const updateUser = async () => {
    await api.put("/User/UpdateUser", {
      id: editingUser.id,
      name,
      email,
      roleId
    });
    setEditingUser(null);
    loadUsers();
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    await api.delete(`/User/DeleteUser?id=${id}`);
    loadUsers();
  };

  const resetForm = () => {
    setEditingUser(null);
    setName("");
    setEmail("");
    setPasswordHash("");
    setRoleId(1);
  };

  const adminCount = users.filter(u => u.roleId === 1).length;
  const userCount = users.filter(u => u.roleId === 2).length;

  return (
    <div>
      <h2 className="mb-4">👥 Users Management</h2>

      {/* STATS */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card-soft">
            <h6>Total Users</h6>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card-soft">
            <h6>Admins</h6>
            <h2 className="text-primary">{adminCount}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card-soft">
            <h6>Users</h6>
            <h2 className="text-success">{userCount}</h2>
          </div>
        </div>
      </div>

      {/* ADD / EDIT FORM */}
      <div className="card-soft mb-4">
        <h5 className="mb-3">
          {editingUser ? "✏️ Edit User" : "➕ Add User"}
        </h5>

        <div className="row g-2">
          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Name"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          {!editingUser && (
            <div className="col-md-3">
              <input
                className="form-control"
                type="password"
                placeholder="Password"
                value={passwordHash}
                onChange={e => setPasswordHash(e.target.value)}
              />
            </div>
          )}

          <div className="col-md-3">
            <select
              className="form-control"
              value={roleId}
              onChange={e => setRoleId(Number(e.target.value))}
            >
              <option value={1}>Admin</option>
              <option value={2}>User</option>
            </select>
          </div>
        </div>

        <div className="mt-3">
          {editingUser ? (
            <button className="btn btn-success me-2" onClick={updateUser}>
              Save
            </button>
          ) : (
            <button className="btn btn-primary me-2" onClick={addUser}>
              Add
            </button>
          )}

          {editingUser && (
            <button className="btn btn-secondary" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* USERS TABLE */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th style={{ width: "160px" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  {u.roleId === 1 ? (
                    <span className="badge admin">Admin</span>
                  ) : (
                    <span className="badge user">User</span>
                  )}
                </td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => startEdit(u)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteUser(u.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center text-muted">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* INFO */}
      <div className="card-soft mt-4">
        <h6>ℹ️ Admin Note</h6>
        <p className="mb-0 text-muted">
          Manage user accounts, roles and access permissions.
        </p>
      </div>
    </div>
  );
}

export default UsersAdmin;
