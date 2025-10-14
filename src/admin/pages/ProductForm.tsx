import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Card, Form, Input, InputNumber, Space } from "antd";
import { productSchema, ProductFormValues } from "./_productSchema";

export default function ProductForm(props: {
  defaultValues?: Partial<ProductFormValues>;
  loading?: boolean;
  title: string;
  submitText: string;
  onSubmit: (v: ProductFormValues) => void | Promise<void>;
  onCancel: () => void;
}) {
  const { defaultValues, loading, title, submitText, onSubmit, onCancel } = props;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      price: 0,
      sale: null,
      description: "",
      image: "",
      ...(defaultValues ?? {}),
    },
  });

  // 👉 Reset form khi defaultValues thay đổi (sau khi fetch xong)
  useEffect(() => {
    if (defaultValues) {
      reset({
        name: defaultValues.name ?? "",
        price: Number(defaultValues.price ?? 0),
        sale:
          defaultValues.sale === null || defaultValues.sale === undefined
            ? null
            : Number(defaultValues.sale),
        description: defaultValues.description ?? "",
        image: defaultValues.image ?? "",
        categoryId: defaultValues.categoryId,
      });
    }
  }, [defaultValues, reset]);

  return (
    <div className="p-6">
      <Card title={title} className="max-w-2xl mx-auto">
        <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
          <Form.Item label="Tên" validateStatus={errors.name ? "error" : undefined} help={errors.name?.message}>
            <Controller name="name" control={control} render={({ field }) => <Input {...field} />} />
          </Form.Item>

          <Form.Item label="Giá" validateStatus={errors.price ? "error" : undefined} help={errors.price?.message}>
            <Controller
              name="price"
              control={control}
              render={({ field }) => (
                <InputNumber
                  style={{ width: "100%" }}
                  min={0}
                  value={field.value as number | null}
                  onChange={(v) => field.onChange(v ?? 0)}
                />
              )}
            />
          </Form.Item>

          <Form.Item label="Giá sale (tuỳ chọn)" validateStatus={errors.sale ? "error" : undefined} help={errors.sale?.message as any}>
            <Controller
              name="sale"
              control={control}
              render={({ field }) => (
                <InputNumber
                  style={{ width: "100%" }}
                  min={0}
                  value={(field.value as number | null) ?? null}
                  onChange={(v) => field.onChange(v === null ? null : v)}
                />
              )}
            />
          </Form.Item>

          <Form.Item label="Mô tả">
            <Controller name="description" control={control} render={({ field }) => <Input.TextArea rows={4} {...field} />} />
          </Form.Item>

          <Form.Item label="Ảnh (URL)">
            <Controller name="image" control={control} render={({ field }) => <Input {...field} />} />
          </Form.Item>

          <Space>
            <Button type="primary" htmlType="submit" loading={loading || isSubmitting}>{submitText}</Button>
            <Button onClick={onCancel}>Huỷ</Button>
          </Space>
        </Form>
      </Card>
    </div>
  );
}
