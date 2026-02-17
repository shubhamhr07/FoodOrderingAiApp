import { FoodItem } from '../types/food';

export const FOOD_DATABASE: FoodItem[] = [
  // Pizza Corner
  {
    id: '1',
    name: 'Margherita Pizza',
    restaurant: 'Pizza Corner',
    platform: 'cafeteria',
    price: 120,
    rating: 4.5,
    deliveryTime: '15-20 min',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
    category: 'pizza',
    description: 'Classic pizza with fresh mozzarella and basil'
  },
  {
    id: '2',
    name: 'Pepperoni Pizza',
    restaurant: 'Pizza Corner',
    platform: 'cafeteria',
    price: 150,
    rating: 4.7,
    deliveryTime: '15-20 min',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',
    category: 'pizza',
    description: 'Loaded with pepperoni and cheese'
  },
  {
    id: '3',
    name: 'Farmhouse Pizza',
    restaurant: 'Pizza Corner',
    platform: 'cafeteria',
    price: 130,
    rating: 4.3,
    deliveryTime: '15-20 min',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
    category: 'pizza',
    description: 'Veggie loaded with fresh vegetables'
  },
  // Burger Hub
  {
    id: '4',
    name: 'Classic Veg Burger',
    restaurant: 'Burger Hub',
    platform: 'cafeteria',
    price: 80,
    rating: 4.4,
    deliveryTime: '10-15 min',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    category: 'burger',
    description: 'Crispy veg patty with fresh lettuce and tomato'
  },
  {
    id: '5',
    name: 'Cheese Burst Burger',
    restaurant: 'Burger Hub',
    platform: 'cafeteria',
    price: 100,
    rating: 4.6,
    deliveryTime: '10-15 min',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop',
    category: 'burger',
    description: 'Double cheese with crispy patty'
  },
  {
    id: '6',
    name: 'Paneer Tikka Burger',
    restaurant: 'Burger Hub',
    platform: 'cafeteria',
    price: 110,
    rating: 4.2,
    deliveryTime: '10-15 min',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop',
    category: 'burger',
    description: 'Grilled paneer patty with mint chutney'
  },
  // Indian Kitchen
  {
    id: '7',
    name: 'Veg Biryani',
    restaurant: 'Indian Kitchen',
    platform: 'cafeteria',
    price: 90,
    rating: 4.8,
    deliveryTime: '15-20 min',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop',
    category: 'biryani',
    description: 'Aromatic rice with mixed vegetables'
  },
  {
    id: '8',
    name: 'Paneer Biryani',
    restaurant: 'Indian Kitchen',
    platform: 'cafeteria',
    price: 110,
    rating: 4.7,
    deliveryTime: '15-20 min',
    image: 'https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=400&h=300&fit=crop',
    category: 'biryani',
    description: 'Soft paneer cubes with aromatic rice'
  },
  {
    id: '9',
    name: 'Dal Khichdi',
    restaurant: 'Indian Kitchen',
    platform: 'cafeteria',
    price: 70,
    rating: 4.5,
    deliveryTime: '10-15 min',
    image: 'https://images.unsplash.com/photo-1642821373181-696a54913e93?w=400&h=300&fit=crop',
    category: 'biryani',
    description: 'Comfort food - rice and lentils'
  },
  // Health Bowl
  {
    id: '10',
    name: 'Greek Salad Bowl',
    restaurant: 'Health Bowl',
    platform: 'cafeteria',
    price: 90,
    rating: 4.6,
    deliveryTime: '10-15 min',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
    category: 'sushi',
    description: 'Fresh greens with feta and olives'
  },
  {
    id: '11',
    name: 'Quinoa Power Bowl',
    restaurant: 'Health Bowl',
    platform: 'cafeteria',
    price: 120,
    rating: 4.8,
    deliveryTime: '10-15 min',
    image: 'https://images.unsplash.com/photo-1564489563601-c53cfc451e93?w=400&h=300&fit=crop',
    category: 'sushi',
    description: 'Protein-rich quinoa with roasted veggies'
  },
  // Pasta Paradise
  {
    id: '12',
    name: 'White Sauce Pasta',
    restaurant: 'Pasta Paradise',
    platform: 'cafeteria',
    price: 95,
    rating: 4.5,
    deliveryTime: '12-15 min',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',
    category: 'pasta',
    description: 'Creamy white sauce with penne'
  },
  {
    id: '13',
    name: 'Red Sauce Pasta',
    restaurant: 'Pasta Paradise',
    platform: 'cafeteria',
    price: 95,
    rating: 4.4,
    deliveryTime: '12-15 min',
    image: 'https://images.unsplash.com/photo-1621996346347-01be4a5bc167?w=400&h=300&fit=crop',
    category: 'pasta',
    description: 'Tangy tomato sauce with veggies'
  },
  // Wrap & Roll
  {
    id: '14',
    name: 'Paneer Tikka Wrap',
    restaurant: 'Wrap & Roll',
    platform: 'cafeteria',
    price: 85,
    rating: 4.3,
    deliveryTime: '10-12 min',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
    category: 'tacos',
    description: 'Grilled paneer in soft wrap'
  },
  {
    id: '15',
    name: 'Falafel Wrap',
    restaurant: 'Wrap & Roll',
    platform: 'cafeteria',
    price: 80,
    rating: 4.6,
    deliveryTime: '10-12 min',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&h=300&fit=crop',
    category: 'tacos',
    description: 'Crispy falafel with hummus'
  },
  // Sweet Treats
  {
    id: '16',
    name: 'Chocolate Brownie',
    restaurant: 'Sweet Treats',
    platform: 'cafeteria',
    price: 50,
    rating: 4.7,
    deliveryTime: '8-10 min',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop',
    category: 'dessert',
    description: 'Rich chocolate brownie'
  },
  {
    id: '17',
    name: 'Fresh Fruit Salad',
    restaurant: 'Sweet Treats',
    platform: 'cafeteria',
    price: 60,
    rating: 4.5,
    deliveryTime: '8-10 min',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',
    category: 'dessert',
    description: 'Seasonal fresh fruits'
  },
  // Wok & Noodles
  {
    id: '18',
    name: 'Hakka Noodles',
    restaurant: 'Wok & Noodles',
    platform: 'cafeteria',
    price: 85,
    rating: 4.4,
    deliveryTime: '12-15 min',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop',
    category: 'chinese',
    description: 'Stir-fried noodles with vegetables'
  },
  {
    id: '19',
    name: 'Veg Manchurian',
    restaurant: 'Wok & Noodles',
    platform: 'cafeteria',
    price: 80,
    rating: 4.3,
    deliveryTime: '12-15 min',
    image: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400&h=300&fit=crop',
    category: 'chinese',
    description: 'Fried veggie balls in spicy sauce'
  },
  // Sandwich Station
  {
    id: '20',
    name: 'Grilled Sandwich',
    restaurant: 'Sandwich Station',
    platform: 'cafeteria',
    price: 65,
    rating: 4.2,
    deliveryTime: '8-10 min',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop',
    category: 'sandwich',
    description: 'Grilled veggies with cheese'
  },
  // Beverage Bar
  {
    id: '21',
    name: 'Fresh Lime Soda',
    restaurant: 'Beverage Bar',
    platform: 'cafeteria',
    price: 30,
    rating: 4.6,
    deliveryTime: '5-8 min',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400&h=300&fit=crop',
    category: 'beverage',
    description: 'Refreshing lime with soda'
  },
  {
    id: '22',
    name: 'Cold Coffee',
    restaurant: 'Beverage Bar',
    platform: 'cafeteria',
    price: 50,
    rating: 4.7,
    deliveryTime: '5-8 min',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop',
    category: 'beverage',
    description: 'Chilled coffee with ice cream'
  }
];

export function searchFoodItems(query: string): FoodItem[] {
  const searchTerms = query.toLowerCase();
  
  // Extract food category keywords
  const keywords = [
    'pizza', 'burger', 'biryani', 'sushi', 'pasta', 
    'tacos', 'dessert', 'chinese', 'sandwich', 'noodles',
    'chicken', 'mutton', 'beef', 'veg', 'veggie',
    'ice cream', 'brownie', 'cake'
  ];
  
  const matchedCategories = keywords.filter(keyword => 
    searchTerms.includes(keyword)
  );
  
  if (matchedCategories.length === 0) {
    // Return random popular items if no specific match
    return FOOD_DATABASE.slice(0, 6);
  }
  
  // Find items matching the categories
  const results = FOOD_DATABASE.filter(item => {
    const itemText = `${item.name} ${item.category} ${item.description}`.toLowerCase();
    return matchedCategories.some(category => itemText.includes(category));
  });
  
  // Return up to 6 items
  return results.slice(0, 6);
}