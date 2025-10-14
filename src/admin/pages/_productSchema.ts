import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "Tên phải từ 2 ký tự"),
  price: z.coerce.number().min(0, "Giá phải >= 0"),
  sale: z
    .union([z.coerce.number().min(0), z.literal("")])
    .optional()
    .transform((v) => (v === "" || v === undefined ? null : Number(v))),
  description: z.string().optional(),
  categoryId: z.union([z.string(), z.number()]).optional(),
  image: z.string().optional(),
});
export type ProductFormValues = z.infer<typeof productSchema>;
