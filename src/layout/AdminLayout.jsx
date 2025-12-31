import AdminSidebar from "./AdminSidebar";

function AdminLayout({ children }) {
  return (
    <div className="d-flex">
      <AdminSidebar />
      <div className="flex-grow-1 p-4">
        {children}
      </div>
    </div>
  );
}

export default AdminLayout;
