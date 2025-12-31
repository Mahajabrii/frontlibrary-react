import UserSidebar from "./UserSidebar";

function UserLayout({ children }) {
  return (
    <div className="d-flex">
     
      <div className="flex-grow-1 p-4">
        {children}
      </div>
    </div>
  );
}

export default UserLayout;
