import type { Restaurant } from "@/types/restaurant";

export const RESTAURANTS: Restaurant[] = [
  {
    id: "1",
    name: "Classic Cheeseburger",
    cuisine: "American",
    rating: 4.8,
    deliveryTime: "20-30 min",
    price: "$5.99",
    priceValue: 5.99,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
    description:
      "Juicy beef patty topped with melted cheese and fresh veggies",
  },
  {
    id: "2",
    name: "Pepperoni Pizza",
    cuisine: "Italian",
    rating: 4.6,
    deliveryTime: "25-35 min",
    price: "$8.49",
    priceValue: 8.49,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop",
    description:
      "Crispy crust loaded with pepperoni and mozzarella cheese",
  },
  {
    id: "3",
    name: "Spicy Chicken Bowl",
    cuisine: "Asian",
    rating: 4.7,
    deliveryTime: "18-28 min",
    price: "$9.99",
    priceValue: 9.99,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
    description: "Grilled chicken with rice, veggies and spicy sauce",
  },
  {
    id: "4",
    name: "BBQ Ribs Platter",
    cuisine: "BBQ",
    rating: 4.5,
    deliveryTime: "30-40 min",
    price: "$12.99",
    priceValue: 12.99,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop",
    description: "Slow-cooked ribs with smoky BBQ glaze and sides",
  },
  {
    id: "5",
    name: "Veggie Pasta",
    cuisine: "Italian",
    rating: 4.4,
    deliveryTime: "22-32 min",
    price: "$7.49",
    priceValue: 7.49,
    image:
      "https://images.unsplash.com/photo-1473093295048-9db8a3a0a0a0?w=600&h=400&fit=crop",
    description: "Fresh pasta with seasonal vegetables and herb sauce",
  },
  {
    id: "6",
    name: "Chocolate Lava Cake",
    cuisine: "Dessert",
    rating: 4.9,
    deliveryTime: "15-20 min",
    price: "$4.99",
    priceValue: 4.99,
    image:
      "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&h=400&fit=crop",
    description: "Warm chocolate cake with a gooey molten center",
  },
];

export function getRestaurantById(id: string): Restaurant | undefined {
  return RESTAURANTS.find((r) => r.id === id);
}
