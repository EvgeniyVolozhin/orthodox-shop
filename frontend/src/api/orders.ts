import api from './index';

export interface OrderItem {
  productId: number;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  customer: string;
  email: string;
  phone: string;
  address: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered';
  createdAt: string;
}

// Создать заказ
export const createOrder = async (orderData: {
  customer: string;
  email: string;
  phone: string;
  address: string;
  items: OrderItem[];
}): Promise<Order> => {
  const response = await api.post('/orders', orderData);
  return response.data;
};

// Получить все заказы
export const getOrders = async (): Promise<Order[]> => {
  const response = await api.get('/orders');
  return response.data;
};