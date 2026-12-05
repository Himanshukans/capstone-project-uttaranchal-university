import Header from "../common/Header";
import Footer from "../common/Footer";
import { Outlet } from "react-router-dom";

function UserLayout() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Header />
      {/* Main Content */}
      <main className="flex-grow min-w-0">
        <Outlet />
      </main>
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default UserLayout;
