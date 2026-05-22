export type Category = {
  id: string;
  label: string;
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "burger",
    label: "Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop",
  },
  {
    id: "pizza",
    label: "Pizza",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&h=200&fit=crop",
  },
  {
    id: "spaghetti",
    label: "Spaghetti",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=200&h=200&fit=crop",
  },
  {
    id: "rice",
    label: "Fried Rice",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&h=200&fit=crop",
  },
  {
    id: "tacos",
    label: "Taccos",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200&h=200&fit=crop",
  },
];
