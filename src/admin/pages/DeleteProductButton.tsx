import React, { useState } from "react";
import { Button, Popconfirm, message } from "antd";
import { ProductsAPI } from "../api/products";

export default function DeleteProductButton({ id, onDone }: { id: string | number; onDone?: () => void }) {
  const [loading, setLoading] = useState(false);

  const onDelete = async () => {
    setLoading(true);
    try {
      await ProductsAPI.remove(id);
      message.success("Đã xoá sản phẩm");
      onDone?.();
    } catch {
      message.error("Xoá thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Popconfirm title="Xoá sản phẩm?" onConfirm={onDelete} okButtonProps={{ loading }}>
      <Button danger>Xoá</Button>
    </Popconfirm>
  );
}
