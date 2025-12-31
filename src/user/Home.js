import { useEffect, useState, useRef } from "react";
import api from "../api/axios";
import "../styles/dashboard.css";
import TopBar from "../components/TopBar";
import hnd from "../assets/hnd.png";
import booksImg from "../assets/books-laptop.png";

function Home() {
  const [categories, setCategories] = useState([]);
  const [books, setBooks] = useState([]);
  const [showCategories, setShowCategories] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  const booksRef = useRef(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const catRes = await api.get("/Category/GetAllCategories");
      const bookRes = await api.get("/Book/GetBooks");

      setCategories(catRes.data);
      setBooks(bookRes.data);
    } catch {
      alert("Failed to load data");
    }
  };

  const borrowBook = async (bookId) => {
    try {
      await api.post("/Emprunt/BorrowBook", { bookId });
      loadData();
    } catch {
      alert("Borrow failed");
    }
  };

  return (
    <>
      <TopBar />

      <div className="page fade-in">
        {/* HEADER */}
        <div className="page-header">
          <div>
            <h1>📚 Library</h1>
            <p className="subtitle">
              Discover, borrow and enjoy thousands of books
            </p>
          </div>

          <div className="header-actions">
            <input className="search" placeholder="Search books..." />

            <button
              className="btn-primary"
              onClick={() => setShowCategories(!showCategories)}
            >
              📂 Categories
            </button>
          </div>
        </div>

        {/* STATS */}
        <div className="stats-bar slide-up">
          <div className="stat-card">
            <h3>{books.length}</h3>
            <span>Books</span>
          </div>
          <div className="stat-card">
            <h3>{categories.length}</h3>
            <span>Categories</span>
          </div>
          <div className="stat-card">
            <h3>{books.filter(b => b.isAvailable).length}</h3>
            <span>Available</span>
          </div>
        </div>

        {/* CATEGORY BAR */}
        {showCategories && (
          <div className="category-bar slide-up">
            <span
              className={`category-chip ${
                selectedCategoryId === null ? "active" : ""
              }`}
              onClick={() => {
                setSelectedCategoryId(null);
                setShowCategories(false);
              }}
            >
              All
            </span>

            {categories.map((c) => (
              <span
                key={c.id}
                className={`category-chip ${
                  selectedCategoryId === c.id ? "active" : ""
                }`}
                onClick={() => {
                  setSelectedCategoryId(c.id);
                  setShowCategories(false);
                  setTimeout(() => {
                    booksRef.current?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }, 100);
                }}
              >
                {c.name}
              </span>
            ))}
          </div>
        )}

        {/* HERO */}
        <div className="hero hover-float">
          <div>
            <h2>Read. Borrow. Enjoy.</h2>
            <p>
              A modern digital library inspired by Amazon & Google design.
            </p>
            <button
              className="btn-primary"
              onClick={() =>
                booksRef.current?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Books
            </button>
          </div>
          <img src={hnd} alt="hero" />
        </div>

        {/* FEATURE STRIP */}
        <div className="features">
          <div className="feature-card">
            📖 Easy Borrow
            <span>Borrow books in one click</span>
          </div>
          <div className="feature-card">
            🔍 Smart Search
            <span>Find books instantly</span>
          </div>
          <div className="feature-card">
            ⚡ Fast Access
            <span>Always available</span>
          </div>
        </div>

        {/* BOOKS */}
        <div ref={booksRef}>
          {categories
            .filter((cat) =>
              selectedCategoryId ? cat.id === selectedCategoryId : true
            )
            .map((category) => {
              const categoryBooks = books.filter(
                (b) => b.categoryId === category.id
              );

              return (
                <section key={category.id} className="category-section fade-in">
                  <h3>{category.name}</h3>

                  <div className="books-grid">
                    {categoryBooks.length > 0 ? (
                      categoryBooks.map((book) => (
                        <div className="book-card hover-lift" key={book.id}>
                          {book.imageUrl ? (
                            <img
                              src={`http://localhost:2093${book.imageUrl}`}
                              alt={book.title}
                              className="book-cover"
                            />
                          ) : (
                            <div className="book-image">📘</div>
                          )}

                          <h4>{book.title}</h4>

                          {book.isAvailable ? (
                            <button
                              className="btn-primary"
                              onClick={() => borrowBook(book.id)}
                            >
                              Borrow
                            </button>
                          ) : (
                            <button className="btn-disabled" disabled>
                              Borrowed
                            </button>
                          )}
                        </div>
                      ))
                    ) : (
                      <p className="empty">No books in this category</p>
                    )}
                  </div>
                </section>
              );
            })}
        </div>
      </div>
    </>
  );
}

export default Home;
