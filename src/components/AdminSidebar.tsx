import React from "react";
import { Button, Menu } from "antd";
import { AppstoreOutlined, PlusOutlined } from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";

export default function AdminSidebar() {
  const nav = useNavigate();
  const { pathname } = useLocation();

  return (
    <div className="p-4" style={{ width: 260, background: "#1f2937", minHeight: "100vh", color: "white" }}>
      <div className="text-xl font-bold mb-4">WEB502 Admin</div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[pathname.startsWith("/admin/products") ? "products" : ""]}
        items={[
          {
            key: "products",
            icon: <AppstoreOutlined />,
            label: "Products",
            onClick: () => nav("/admin/products"),
          },
        ]}
      />

      <div className="mt-4">
        <Button type="primary" block icon={<PlusOutlined />} onClick={() => nav("/admin/products/new")}>
          Thêm sản phẩm
        </Button>
      </div>
    </div>
  );
}
