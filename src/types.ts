
export type Role = 'user' | 'admin';

export interface User {
  _id?: string;      // nếu backend dùng _id
  id?: number;       // nếu json-server dùng id
  name: string;
  email: string;
  role: Role;
  password?: string; // <-- thêm để json-server có thể lưu
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Category {
  _id: string;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Product {
  _id: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
  category?: Category | string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Comment {
  _id: string;
  productId: string;
  content: string;
  user: Pick<User, '_id' | 'name' | 'email'>;
  createdAt?: string;
  updatedAt?: string;
}

export interface Paginated<T> {
  items: T[];
  page: number;
  totalPages: number;
  totalItems: number;
}
