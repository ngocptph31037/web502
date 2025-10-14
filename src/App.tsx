import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AdminLayout from "./admin/AdminLayout";
import ProductsList from "./admin/pages/ProductsList";
import AddProduct from "./admin/pages/AddProduct";
import EditProduct from "./admin/pages/EditProduct";

const router = createBrowserRouter([
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <ProductsList /> },
      { path: "products", element: <ProductsList /> },
      { path: "products/new", element: <AddProduct /> },
      { path: "products/:id/edit", element: <EditProduct /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
