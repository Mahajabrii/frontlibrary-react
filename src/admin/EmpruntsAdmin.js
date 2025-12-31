import { useEffect, useState } from "react";
import api from "../api/axios";

function AdminEmprunts() {
  const [emprunts, setEmprunts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEmprunts();
  }, []);

  // ===============================
  // LOAD ALL EMPRUNTS (ADMIN)
  // ===============================
  const loadEmprunts = async () => {
    try {
      const res = await api.get("/Emprunt/GetEmprunts");
      setEmprunts(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load emprunts");
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // RETURN BOOK
  // ===============================
  const returnBook = async (id) => {
    if (!window.confirm("Are you sure you want to return this book?"))
      return;

    try {
      await api.put(`/Emprunt/Return/${id}`);
      alert("Book returned successfully");
      loadEmprunts();
    } catch (err) {
      console.error(err);
      alert("Return failed");
    }
  };

  if (loading) {
    return <p className="text-center mt-4">Loading...</p>;
  }

  const borrowedCount = emprunts.filter(e => !e.isReturned).length;
  const returnedCount = emprunts.filter(e => e.isReturned).length;

  return (
    <div>
      <h2 className="mb-4">📚 Borrowed Books Management</h2>

      {/* STATS */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card-soft">
            <h6>Total Emprunts</h6>
            <h2>{emprunts.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card-soft">
            <h6>Currently Borrowed</h6>
            <h2 className="text-warning">{borrowedCount}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card-soft">
            <h6>Returned</h6>
            <h2 className="text-success">{returnedCount}</h2>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Book</th>
              <th>Author</th>
              <th>Borrow Date</th>
              <th>Return Date</th>
              <th>Status</th>
              <th style={{ width: "140px" }}>Action</th>
            </tr>
          </thead>

          <tbody>
            {emprunts.length > 0 ? (
              emprunts.map(e => (
                <tr key={e.id}>
                  <td>{e.userName}</td>
                  <td>{e.bookTitle}</td>
                  <td>{e.bookAuthor}</td>
                  <td>{new Date(e.borrowDate).toLocaleDateString()}</td>
                  <td>
                    {e.returnDate
                      ? new Date(e.returnDate).toLocaleDateString()
                      : <span className="text-muted">Not returned</span>
                    }
                  </td>
                  <td>
                    {e.isReturned ? (
                      <span className="badge returned">Returned</span>
                    ) : (
                      <span className="badge borrowed">Borrowed</span>
                    )}
                  </td>
                  <td>
                    {!e.isReturned && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => returnBook(e.id)}
                      >
                        Return
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center text-muted">
                  No emprunts found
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
          Monitor all borrowing activities and manage book returns.
        </p>
      </div>
    </div>
  );
}

export default AdminEmprunts;
