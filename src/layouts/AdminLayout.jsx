import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaChartPie,
  FaNewspaper,
  FaFolder,
  FaCog,
  FaSignOutAlt,
  FaUserCircle,
} from "react-icons/fa";

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem(
      "adminLoggedIn"
    );

    navigate("/admin/login");
  };

  const menuClass = (path) =>
    `flex items-center gap-3 p-3 rounded-xl transition ${
      location.pathname.startsWith(path)
        ? "bg-blue-600 text-white"
        : "hover:bg-slate-800"
    }`;

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="flex">

        {/* Sidebar */}
        <aside className="w-72 bg-slate-950 text-white min-h-screen p-6">

          <h2 className="text-3xl font-bold mb-10">
            Nextep Admin
          </h2>

          <nav className="space-y-3">

            <Link
              to="/admin/dashboard"
              className={menuClass(
                "/admin/dashboard"
              )}
            >
              <FaChartPie />
              Dashboard
            </Link>

            <Link
              to="/admin/articles"
              className={menuClass(
                "/admin/articles"
              )}
            >
              <FaNewspaper />
              Articles
            </Link>

            <Link
              to="/admin/categories"
              className={menuClass(
                "/admin/categories"
              )}
            >
              <FaFolder />
              Categories
            </Link>

            <Link
              to="/admin/settings"
              className={menuClass(
                "/admin/settings"
              )}
            >
              <FaCog />
              Settings
            </Link>

          </nav>

        </aside>

        {/* Main Content */}
        <div className="flex-1">

          {/* Topbar */}
          <header className="bg-white border-b px-8 py-5 flex items-center justify-between">

            <div>
              <h1 className="text-2xl font-bold">
                Admin Dashboard
              </h1>

              <p className="text-sm text-gray-500">
                Welcome back, Admin
              </p>
            </div>

            <div className="flex items-center gap-5">

              <div className="flex items-center gap-3">

                <FaUserCircle
                  size={38}
                  className="text-slate-600"
                />

                <div>
                  <h4 className="font-semibold">
                    Admin User
                  </h4>

                  <p className="text-sm text-gray-500">
                    admin@nextep.com
                  </p>
                </div>

              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700 transition"
              >
                <FaSignOutAlt />
                Logout
              </button>

            </div>

          </header>

          {/* Page Content */}
          <main className="p-8">
            <Outlet />
          </main>

        </div>

      </div>

    </div>
  );
}