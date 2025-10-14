import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./components/AdminSidebar";

export default function AdminLayout() {
  return (
    <div style={{ display: "flex" }}>
      <AdminSidebar />
      <div style={{ flex: 1, minHeight: "100vh", background: "#0f172a0f" }}>
        <Outlet />
      </div>
    </div>
  );
}
