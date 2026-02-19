import { useAuth } from "../../hooks/useAuth";

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <div className="bg-white border-bottom px-4 py-3 d-flex justify-content-between">
      <h5 className="mb-0">Dashboard</h5>

      <div>
        <span className="me-3">Welcome, {user?.name}</span>
        <button className="btn btn-sm btn-danger" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Header;
