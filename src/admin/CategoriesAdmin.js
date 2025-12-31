import { useEffect, useState } from "react";
import api from "../api/axios";

function CategoriesAdmin() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");

  const loadCategories = () => {
    api.get("/Category/GetAllCategories")
      .then(res => setCategories(res.data));
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // ➕ ADD CATEGORY
  const addCategory = async () => {
    if (!name) return alert("Enter category name");

    await api.post("/Category/AddCategory", { name });
    setName("");
    loadCategories();
  };

  // 🗑 DELETE CATEGORY
  const deleteCategory = async (id) => {
    if (!window.confirm("Delete this category?")) return;

    await api.delete(`/Category/DeleteCategory?id=${id}`);
    loadCategories();
  };

  return (
    <div>
      <h2 className="mb-4">🏷 Categories Management</h2>

      {/* STATS */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card-soft">
            <h6>Total Categories</h6>
            <h2>{categories.length}</h2>
          </div>
        </div>
      </div>

      {/* ADD CATEGORY */}
      <div className="card-soft mb-4">
        <h5 className="mb-3">➕ Add Category</h5>

        <div className="row g-2">
          <div className="col-md-9">
            <input
              className="form-control"
              placeholder="Category name"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <button className="btn btn-primary w-100" onClick={addCategory}>
              Add
            </button>
          </div>
        </div>
      </div>

      {/* CATEGORY TABLE */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th style={{ width: "140px" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {categories.map(c => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteCategory(c.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {categories.length === 0 && (
              <tr>
                <td colSpan="2" className="text-center text-muted">
                  No categories found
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
          Categories help organize books and improve search results.
        </p>
      </div>
    </div>
  );
}

export default CategoriesAdmin;
