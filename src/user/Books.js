import { useEffect, useState } from "react";
import api from "../api/axios";
import { jwtDecode } from "jwt-decode";

function Books() {
  const [categories, setCategories] = useState([]);
  const [books, setBooks] = useState([]);

  const token = localStorage.getItem("token");
  const userId = jwtDecode(token).nameid;

  useEffect(() => {
    api.get("/Category/GetAllCategories")
      .then(res => setCategories(res.data));

    api.get("/Book/GetBooks")
      .then(res => setBooks(res.data));
  }, []);

  // 📚 Borrow book
 const borrowBook = async (bookId) => {
  try {
    await api.post("/Emprunt/BorrowBook", {
      bookId,
      userId
    });

    alert("Book borrowed successfully");

    // refresh books list
    const res = await api.get("/Book/GetBooks");
    setBooks(res.data);

  } catch (err) {
    console.error(err);
    alert("Borrow failed");
  }
};


  return (
     <> 
          <TopBar />
    <div>
      <h2>Books by Category</h2>

      {categories.map(category => {
        const categoryBooks = books.filter(
          b => b.categoryId === category.id
        );

        return (
          <div key={category.id} className="mb-4">
            <h4 className="text-primary">{category.name}</h4>

            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {categoryBooks.length > 0 ? (
                  categoryBooks.map(book => (
                    <tr key={book.id}>
                      <td>{book.title}</td>
                      <td>{book.author}</td>
                      <td>
                        {book.isAvailable ? (
                          <span className="badge bg-success">Available</span>
                        ) : (
                          <span className="badge bg-danger">Borrowed</span>
                        )}
                      </td>
                      <td>
                        {book.isAvailable && (
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => borrowBook(book.id)}
                          >
                            Borrow
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center text-muted">
                      No books in this category
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
    </> 
  );
}

export default Books;
