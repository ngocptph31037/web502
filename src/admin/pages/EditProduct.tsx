import React, { useEffect, useState } from "react";
import { message } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import ProductForm from "./ProductForm";
import { ProductFormValues } from "./_productSchema";
import { ProductsAPI, Product } from "../api/products";

export default function EditProduct() {
  const nav = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<Product | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const raw = await ProductsAPI.detail(id!);
        // Nếu API trả {product: {...}} thì đổi thành: const d = raw.product;
        const d = raw as Product;
        setData({
          id: d.id,
          name: d.name,
          price: Number(d.price),
          sale: d.sale === null || d.sale === undefined ? null : Number(d.sale),
          description: d.description ?? "",
          image: d.image ?? "",
          categoryId: (d as any).categoryId,
        });
      } catch {
        message.error("Không tải được sản phẩm");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const onSubmit = async (v: ProductFormValues) => {
    await ProductsAPI.update(id!, {
      name: v.name,
      price: Number(v.price),
      sale: v.sale === null || v.sale === undefined ? null : Number(v.sale),
      description: v.description,
      categoryId: v.categoryId,
      image: v.image,
    });
    message.success("Cập nhật sản phẩm thành công");
    nav("/admin/products");
  };

  return (
    <ProductForm
      title="Sửa sản phẩm"
      submitText="Lưu thay đổi"
      loading={loading}
      defaultValues={data || undefined}
      onSubmit={onSubmit}
      onCancel={() => nav("/admin/products")}
    />
  );
}
