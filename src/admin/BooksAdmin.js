import { useEffect, useState } from "react";
import api from "../api/axios";

function BooksAdmin() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const b = await api.get("/Book/GetBooks");
    const c = await api.get("/Category/GetAllCategories");
    setBooks(b.data);
    setCategories(c.data);
  };

  // ➕ ADD BOOK
  const addBook = async () => {
    if (!title || !author || !categoryId) {
      alert("Fill all fields");
      return;
    }

    const formData = new FormData();
    formData.append("Title", title);
    formData.append("Author", author);
    formData.append("CategoryId", categoryId);
    if (image) formData.append("Image", image);

    try {
      await api.post("/Book/AddBook", formData);
      alert("Book added");

      setTitle("");
      setAuthor("");
      setCategoryId("");
      setImage(null);

      loadData();
    } catch {
      alert("Add book failed");
    }
  };

  // 🗑 DELETE BOOK
  const deleteBook = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      await api.delete(`/Book/DeleteBook?id=${id}`);
      alert("Book deleted");
      loadData();
    } catch {
      alert("Delete failed");
    }
  };

  const availableBooks = books.filter(b => b.isAvailable).length;

  return (
    <div>
      <h2 className="mb-4">📚 Books Management</h2>

      {/* STATS */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card-soft">
            <h6>Total Books</h6>
            <h2>{books.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card-soft">
            <h6>Available Books</h6>
            <h2 className="text-success">{availableBooks}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card-soft">
            <h6>Categories</h6>
            <h2>{categories.length}</h2>
          </div>
        </div>
      </div>

      {/* ADD FORM */}
      <div className="card-soft mb-4">
        <h5 className="mb-3">➕ Add New Book</h5>

        <div className="row g-2">
          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Title"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Author"
              value={author}
              onChange={e => setAuthor(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <select
              className="form-control"
              value={categoryId}
              onChange={e => setCategoryId(e.target.value)}
            >
              <option value="">Select category</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <input
              type="file"
              className="form-control"
              onChange={e => setImage(e.target.files[0])}
            />
          </div>
        </div>

        <button className="btn btn-primary mt-3" onClick={addBook}>
          Add Book
        </button>
      </div>

      {/* TABLE */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th style={{ width: "140px" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {books.map(b => (
              <tr key={b.id}>
                <td>
                  {b.imageUrl ? (
                    <img
                      src={`http://localhost:2093${b.imageUrl}`}
                      alt={b.title}
                      width="60"
                      style={{ borderRadius: "6px" }}
                    />
                  ) : "—"}
                </td>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td>{b.category?.name}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteBook(b.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {books.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center text-muted">
                  No books found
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
          Manage books, upload covers and organize them by category.
        </p>
      </div>
    </div>
  );
}

export default BooksAdmin;
