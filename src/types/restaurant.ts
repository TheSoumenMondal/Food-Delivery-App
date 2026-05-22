export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  price: string;
  priceValue: number;
  image: string;
  description: string;
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};
