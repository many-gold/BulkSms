import { useAuth } from "../../hooks/useAuth";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="container-fluid">

      {/* PAGE TITLE */}
      <div className="mb-4">
        <h3 className="fw-bold">Dashboard</h3>
        <p className="text-muted">
          Welcome back, <strong>{user?.name}</strong>
        </p>
      </div>

      {/* ================= STATS CARDS ================= */}
      <div className="row g-4 mb-4">

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="text-muted">Total Contacts</h6>
              <h3 className="fw-bold text-primary">12,540</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="text-muted">SMS Sent Today</h6>
              <h3 className="fw-bold text-success">3,240</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="text-muted">Delivered</h6>
              <h3 className="fw-bold text-info">3,010</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="text-muted">Failed</h6>
              <h3 className="fw-bold text-danger">230</h3>
            </div>
          </div>
        </div>

      </div>

      {/* ================= QUICK ACTIONS ================= */}
      <div className="row g-4 mb-4">

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Send SMS</h5>
              <p className="text-muted">
                Send message instantly to selected contacts.
              </p>
              <a href="/send-sms" className="btn btn-primary">
                Send Now
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Bulk Contacts Upload</h5>
              <p className="text-muted">
                Import contacts using CSV or Excel file.
              </p>
              <a href="/contacts" className="btn btn-success">
                Upload Contacts
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Create Campaign</h5>
              <p className="text-muted">
                Schedule and manage SMS campaigns.
              </p>
              <a href="/campaigns" className="btn btn-warning text-white">
                New Campaign
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* ================= RECENT SMS LOG ================= */}
      <div className="card shadow-sm">
        <div className="card-header bg-white fw-bold">
          Recent SMS Activity
        </div>

        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Phone</th>
                <th>Message</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>+251000000001</td>
                <td>Hello from SMS System</td>
                <td>
                  <span className="badge bg-success">Delivered</span>
                </td>
                <td>Today</td>
              </tr>

              <tr>
                <td>+251000000002</td>
                <td>Promo Campaign</td>
                <td>
                  <span className="badge bg-danger">Failed</span>
                </td>
                <td>Today</td>
              </tr>

              <tr>
                <td>+251000000003</td>
                <td>Verification Code</td>
                <td>
                  <span className="badge bg-warning text-dark">
                    Pending
                  </span>
                </td>
                <td>Yesterday</td>
              </tr>
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
