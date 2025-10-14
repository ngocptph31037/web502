import React from "react";
import { message } from "antd";
import { useNavigate } from "react-router-dom";
import ProductForm from "./ProductForm";
import { ProductFormValues } from "./_productSchema";
import { ProductsAPI } from "../api/products";

export default function AddProduct() {
  const nav = useNavigate();

  const onSubmit = async (v: ProductFormValues) => {
    await ProductsAPI.create({
      name: v.name,
      price: Number(v.price),
      sale: v.sale ? Number(v.sale) : null,
      description: v.description,
      categoryId: v.categoryId,
      image: v.image,
    });
    message.success("Thêm sản phẩm thành công");
    nav("/admin/products");
  };

  return (
    <ProductForm
      title="Thêm sản phẩm"
      submitText="Thêm mới"
      onSubmit={onSubmit}
      onCancel={() => nav("/admin/products")}
    />
  );
}
