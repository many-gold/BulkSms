import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      
      {/* Sidebar */}
      <Sidebar />

      {/* Right Content Area */}
      <div className="flex-grow-1 d-flex flex-column">

        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="flex-grow-1 p-4 bg-light">
          <Outlet />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
