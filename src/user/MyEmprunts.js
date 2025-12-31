import { useEffect, useState } from "react";
import api from "../api/axios";
import TopBar from "../components/TopBar";
import "../styles/myEmprunts.css";

function MyEmprunts() {
  const [emprunts, setEmprunts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("You are not logged in");
      setLoading(false);
      return;
    }

    loadMyEmprunts();
  }, []);

  const loadMyEmprunts = async () => {
    try {
      const res = await api.get("/Emprunt/MyEmprunts");
      setEmprunts(res.data);
    } catch (err) {
      alert("Unauthorized or session expired");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <TopBar />
        <div className="google-loader">
          <div className="dot blue"></div>
          <div className="dot red"></div>
          <div className="dot yellow"></div>
          <div className="dot green"></div>
        </div>
      </>
    );
  }

  return (
    <>
      <TopBar />

      <div className="container emprunts-container fade-in">
        {/* Header */}
        <div className="page-header">
          <h2>📚 My Borrowed Books</h2>
          <p>Manage and track your borrowed books easily</p>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card slide-up">
            <span>Total Books</span>
            <h3>{emprunts.length}</h3>
          </div>

          <div className="stat-card slide-up delay-1">
            <span>Borrowed</span>
            <h3 className="warning">
              {emprunts.filter(e => !e.isReturned).length}
            </h3>
          </div>

          <div className="stat-card slide-up delay-2">
            <span>Returned</span>
            <h3 className="success">
              {emprunts.filter(e => e.isReturned).length}
            </h3>
          </div>
        </div>

        {/* Table Card */}
        <div className="table-card slide-up delay-3">
          <div className="table-header">
            Borrowing History
          </div>

          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Borrow Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {emprunts.length > 0 ? (
                emprunts.map(e => (
                  <tr key={e.id}>
                    <td>{e.bookTitle}</td>
                    <td>{e.bookAuthor}</td>
                    <td>{new Date(e.borrowDate).toLocaleDateString()}</td>
                    <td>
                      {e.isReturned ? (
                        <span className="badge returned">Returned</span>
                      ) : (
                        <span className="badge borrowed">Borrowed</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="empty">
                    <h4>No borrowed books</h4>
                    <p>Your borrowing history will appear here.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default MyEmprunts;
