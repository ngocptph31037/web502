import React, { useEffect, useState } from "react";
import { Button, Card, Input, Space, Table, message, Image, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useNavigate } from "react-router-dom";
import { ProductsAPI, Product } from "../api/products";
import DeleteProductButton from "./DeleteProductButton";

export default function ProductsList() {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await ProductsAPI.list(q ? { q } : undefined);
      setData(res);
    } catch {
      message.error("Không tải được danh sách");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const columns: ColumnsType<Product> = [
    { title: "#", dataIndex: "id", width: 70 },
    { title: "Ảnh", dataIndex: "image", width: 100, render: (src) => (src ? <Image src={src} width={60} /> : <Tag>no image</Tag>) },
    { title: "Tên", dataIndex: "name" },
    {
      title: "Giá",
      dataIndex: "price",
      render: (v, r) => (
        <Space size={4}>
          <strong>{Number(r.sale ?? v).toLocaleString()}₫</strong>
          {r.sale ? <del style={{ opacity: 0.6 }}>{Number(v).toLocaleString()}₫</del> : null}
        </Space>
      ),
    },
    {
      title: "Hành động",
      key: "action",
      width: 240,
      render: (_, r) => (
        <Space>
          <Button onClick={() => navigate(`/admin/products/${r.id}/edit`)}>Sửa</Button>
          <DeleteProductButton id={r.id} onDone={fetchData} />
        </Space>
      ),
    },
  ];

  return (
    <div className="p-6">
      <Card
        title="Quản lý sản phẩm"
        extra={
          <Space>
            <Input.Search placeholder="Tìm theo tên" allowClear value={q} onChange={(e) => setQ(e.target.value)} onSearch={fetchData} />
            <Button type="primary" onClick={() => navigate("/admin/products/new")}>+ Thêm</Button>
          </Space>
        }
      >
        <Table rowKey="id" columns={columns} dataSource={data} loading={loading} pagination={{ pageSize: 10 }} />
      </Card>
    </div>
  );
}
