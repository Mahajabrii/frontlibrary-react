import { useEffect, useState } from "react";
import api from "../api/axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function AdminDashboard() {
  const [categories, setCategories] = useState([]);
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api.get("/Category/GetAllCategories").then(res => setCategories(res.data));
    api.get("/Book/GetBooks").then(res => setBooks(res.data));
  }, []);

  const totalBooks = books.length;
  const totalCategories = categories.length;
  const availableBooks = books.filter(b => b.isAvailable).length;
  const borrowedBooks = totalBooks - availableBooks;

  const booksPerCategory = categories.map(c => ({
    name: c.name,
    count: books.filter(b => b.categoryId === c.id).length
  }));

  const topCategory = booksPerCategory.reduce(
    (max, c) => (c.count > max.count ? c : max),
    { name: "-", count: 0 }
  );

  const emptyCategories = booksPerCategory.filter(c => c.count === 0).length;

  const chartData = {
    labels: booksPerCategory.map(c => c.name),
    datasets: [
      {
        label: "Books per Category",
        data: booksPerCategory.map(c => c.count),
        backgroundColor: "rgba(79, 140, 255, 0.8)",
        borderRadius: 8
      }
    ]
  };

  return (
    <div>
      <h2 className="mb-4">📊 Admin Dashboard</h2>

      {/* MAIN STATS */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card-soft">
            <h6>Total Categories</h6>
            <h2>{totalCategories}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card-soft">
            <h6>Total Books</h6>
            <h2>{totalBooks}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card-soft">
            <h6>Avg Books / Category</h6>
            <h2>
              {totalCategories === 0
                ? 0
                : Math.round(totalBooks / totalCategories)}
            </h2>
          </div>
        </div>
      </div>

      {/* SECONDARY STATS */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card-soft">
            <h6>Available Books</h6>
            <h2 className="text-success">{availableBooks}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card-soft">
            <h6>Borrowed Books</h6>
            <h2 className="text-warning">{borrowedBooks}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card-soft">
            <h6>Empty Categories</h6>
            <h2>{emptyCategories}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card-soft">
            <h6>Top Category</h6>
            <h2 style={{ fontSize: "18px" }}>
              {topCategory.name}
            </h2>
            <small className="text-muted">
              {topCategory.count} books
            </small>
          </div>
        </div>
      </div>

      {/* CHART */}
      <div className="card-soft mb-4">
        <h5 className="mb-3">📚 Books per Category</h5>
        <Bar data={chartData} />
      </div>

      {/* ADMIN INSIGHTS */}
      <div className="card-soft">
        <h5 className="mb-2">🧠 Admin Insights</h5>
        <ul className="mb-0">
          <li>
            {borrowedBooks} book(s) are currently borrowed.
          </li>
          <li>
            {emptyCategories} category(ies) have no books.
          </li>
          <li>
            The most populated category is{" "}
            <strong>{topCategory.name}</strong>.
          </li>
        </ul>
      </div>
    </div>
  );
}

export default AdminDashboard;
