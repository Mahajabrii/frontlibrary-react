import { BrowserRouter, Routes, Route } from "react-router-dom";

/* AUTH */
import Login from "./auth/login";
import Register from "./auth/register";
import RequireAdmin from "./auth/RequireAdmin";

/* USER */
import Home from "./user/Home";
import MyEmprunts from "./user/MyEmprunts";

/* ADMIN */
import AdminDashboard from "./admin/AdminDashboard";
import UsersAdmin from "./admin/UsersAdmin";
import BooksAdmin from "./admin/BooksAdmin";
import CategoriesAdmin from "./admin/CategoriesAdmin";
import EmpruntsAdmin from "./admin/EmpruntsAdmin";

/* LAYOUTS */
import UserLayout from "./layout/UserLayout";
import AdminLayout from "./layout/AdminLayout";

/* STYLES */
import "./styles/admin.css";
import "./styles/dashboard.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* AUTH */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* USER */}
        <Route
          path="/user/home"
          element={
            <UserLayout>
              <Home />
            </UserLayout>
          }
        />

        <Route
          path="/user/emprunts"
          element={
            <UserLayout>
              <MyEmprunts />
            </UserLayout>
          }
        />

        {/* ADMIN */}
        <Route
          path="/admin/dashboard"
          element={
            <RequireAdmin>
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            </RequireAdmin>
          }
        />

        <Route
          path="/admin/users"
          element={
            <RequireAdmin>
              <AdminLayout>
                <UsersAdmin />
              </AdminLayout>
            </RequireAdmin>
          }
        />

        <Route
          path="/admin/books"
          element={
            <RequireAdmin>
              <AdminLayout>
                <BooksAdmin />
              </AdminLayout>
            </RequireAdmin>
          }
        />

        <Route
          path="/admin/categories"
          element={
            <RequireAdmin>
              <AdminLayout>
                <CategoriesAdmin />
              </AdminLayout>
            </RequireAdmin>
          }
        />

        <Route
          path="/admin/emprunts"
          element={
            <RequireAdmin>
              <AdminLayout>
                <EmpruntsAdmin />
              </AdminLayout>
            </RequireAdmin>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
