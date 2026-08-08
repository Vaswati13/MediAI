import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Chatbot from "../components/Chatbot";

function DashboardLayout() {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#f8fbf5] via-[#e7f0df] to-[#bfd8a8] overflow-hidden">

      <Sidebar />

      <main className="flex-1 min-w-0 overflow-y-auto p-8">
        <div className="w-full max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>

      <Chatbot />

    </div>
  );
}

export default DashboardLayout;