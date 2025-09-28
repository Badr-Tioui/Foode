export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  deliveryTime: string;
  image: string;
  category: string;
  deliveryFee: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  rating: number;
  category: string;
  restaurantId: string;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "Pizza",
    icon: "mdi:pizza",
    image: "https://images.unsplash.com/photo-1588685987601-d1a3edb2bea4"
  },
  {
    id: "2",
    name: "Burgers",
    icon: "mdi:burger",
    image: "https://images.unsplash.com/photo-1564509398619-622e40ad5a5e"
  },
  {
    id: "3",
    name: "Sushi",
    icon: "lucide-lab:sushi",
    image: "https://images.unsplash.com/photo-1557554042-88728808d67c"
  },
  {
    id: "4",
    name: "Desserts",
    icon: "lucide:dessert",
    image: "https://images.unsplash.com/photo-1578863949603-c0f16c60146a"
  },
  {
    id: "5",
    name: "Drinks",
    icon: "mdi:cup",
    image: "https://images.unsplash.com/photo-1586556923279-7e4e1081d368"
  },
  {
    id: "6",
    name: "Healthy",
    icon: "mdi:leaf",
    image: "https://images.unsplash.com/photo-1551940921-3e95a2e722b0"
  }
];

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Tony's Pizza Palace",
    rating: 4.8,
    deliveryTime: "25-35 min",
    image: "https://i.pravatar.cc/400?u=restaurant1",
    category: "Italian",
    deliveryFee: 2.99
  },
  {
    id: "2",
    name: "Burger Junction",
    rating: 4.6,
    deliveryTime: "20-30 min",
    image: "https://i.pravatar.cc/400?u=restaurant2",
    category: "American",
    deliveryFee: 1.99
  },
  {
    id: "3",
    name: "Sakura Sushi",
    rating: 4.9,
    deliveryTime: "30-40 min",
    image: "https://i.pravatar.cc/400?u=restaurant3",
    category: "Japanese",
    deliveryFee: 3.99
  },
  {
    id: "4",
    name: "Sweet Dreams Bakery",
    rating: 4.7,
    deliveryTime: "15-25 min",
    image: "https://i.pravatar.cc/400?u=restaurant4",
    category: "Desserts",
    deliveryFee: 2.49
  },
  {
    id: "5",
    name: "Green Garden",
    rating: 4.5,
    deliveryTime: "20-30 min",
    image: "https://i.pravatar.cc/400?u=restaurant5",
    category: "Healthy",
    deliveryFee: 2.99
  },
  {
    id: "6",
    name: "Fresh Juice Bar",
    rating: 4.4,
    deliveryTime: "10-20 min",
    image: "https://i.pravatar.cc/400?u=restaurant6",
    category: "Drinks",
    deliveryFee: 1.49
  }
];

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Margherita Pizza",
    description: "Fresh mozzarella, tomatoes, and basil",
    image: "https://images.unsplash.com/photo-1588685987601-d1a3edb2bea4",
    price: 14.99,
    rating: 4.8,
    category: "Pizza",
    restaurantId: "1"
  },
  {
    id: "2",
    name: "Classic Cheeseburger",
    description: "Beef patty with cheese, lettuce, and tomato",
    image: "https://images.unsplash.com/photo-1564509398619-622e40ad5a5e",
    price: 12.99,
    rating: 4.6,
    category: "Burgers",
    restaurantId: "2"
  },
  {
    id: "3",
    name: "Salmon Roll",
    description: "Fresh salmon with avocado and cucumber",
    image: "https://images.unsplash.com/photo-1557554042-88728808d67c",
    price: 18.99,
    rating: 4.9,
    category: "Sushi",
    restaurantId: "3"
  },
  {
    id: "4",
    name: "Chocolate Cake",
    description: "Rich chocolate cake with ganache",
    image: "https://images.unsplash.com/photo-1578863949603-c0f16c60146a",
    price: 8.99,
    rating: 4.7,
    category: "Desserts",
    restaurantId: "4"
  },
  {
    id: "5",
    name: "Green Smoothie",
    description: "Spinach, banana, and mango blend",
    image: "https://images.unsplash.com/photo-1586556923279-7e4e1081d368",
    price: 6.99,
    rating: 4.4,
    category: "Drinks",
    restaurantId: "6"
  },
  {
    id: "6",
    name: "Caesar Salad",
    description: "Fresh romaine with parmesan and croutons",
    image: "https://images.unsplash.com/photo-1551940921-3e95a2e722b0",
    price: 10.99,
    rating: 4.5,
    category: "Healthy",
    restaurantId: "5"
  }
];