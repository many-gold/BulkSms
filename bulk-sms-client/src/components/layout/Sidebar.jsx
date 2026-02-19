import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div
      className="bg-dark text-white p-3"
      style={{ width: "240px" }}
    >
      <h4 className="mb-4">SMS System</h4>

      <ul className="nav flex-column gap-2">
        <li><Link className="nav-link text-white" to="/dashboard">Dashboard</Link></li>
        <li><Link className="nav-link text-white" to="/BulkContacts">Bulk Contacts</Link></li>
        <li><Link className="nav-link text-white" to="/contacts">Contacts</Link></li>
        <li><Link className="nav-link text-white" to="/campaigns">Campaigns</Link></li>
        <li><Link className="nav-link text-white" to="/send-sms">Send SMS</Link></li>
        <li><Link className="nav-link text-white" to="/sms-logs">SMS Logs</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;
