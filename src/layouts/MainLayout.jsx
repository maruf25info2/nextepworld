import { Outlet } from "react-router-dom";

import Topbar from "../components/layout/Topbar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function MainLayout() {
  return (
    <>
      <Topbar />
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}