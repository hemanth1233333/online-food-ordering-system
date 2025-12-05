
import { User, Restaurant, MenuItem, Order, OrderItem, Payment, OrderDetailView, ItemPopularity } from '../types';

/**
 * Mock Database Service simulating a robust Backend + DB
 * STRICTLY 3NF COMPLIANT
 */
class MockDatabase {
  private users: User[] = [];
  private restaurants: Restaurant[] = [];
  private menuItems: MenuItem[] = [];
  private orders: Order[] = [];
  private payments: Payment[] = []; // New Table
  private orderItems: OrderItem[] = [];

  constructor() {
    this.seedData();
  }

  private seedData() {
    // --- 1. SEED RESTAURANTS (Locations updated to Atlanta) ---
    this.restaurants = [
      { 
        restaurant_id: 2, name: 'Burger King', cuisine: 'Fast Food', location: 'Atlanta, Downtown',
        rating: 4.2, delivery_time: '20-30 min', tags: ['Burgers', 'Fries', 'American'],
        image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
      },
      { 
        restaurant_id: 3, name: 'Luigi\'s Trattoria', cuisine: 'Italian', location: 'Atlanta, Buckhead',
        rating: 4.9, delivery_time: '45-55 min', tags: ['Pizza', 'Pasta', 'Wine', 'Top Picks'],
        image_url: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
      },
      { 
        restaurant_id: 4, name: 'Taco Fiesta', cuisine: 'Mexican', location: 'Atlanta, West End',
        rating: 4.5, delivery_time: '25-35 min', tags: ['Tacos', 'Burritos', 'Salsa'],
        image_url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
      },
      { 
        restaurant_id: 5, name: 'Dragon Wok', cuisine: 'Chinese', location: 'Atlanta, Doraville',
        rating: 4.4, delivery_time: '30-45 min', tags: ['Dim Sum', 'Noodles', 'Rice', 'Asian'],
        image_url: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
      },
      { 
        restaurant_id: 6, name: 'Sushi Zen', cuisine: 'Japanese', location: 'Atlanta, Ponce City Market',
        rating: 4.9, delivery_time: '40-50 min', tags: ['Sushi', 'Sashimi', 'Fresh', 'Asian', 'Top Picks', 'Healthy'],
        image_url: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
      },
      { 
        restaurant_id: 7, name: 'The BBQ Pit', cuisine: 'American', location: 'Atlanta, Decatur',
        rating: 4.7, delivery_time: '35-45 min', tags: ['Ribs', 'Steak', 'Grill'],
        image_url: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
      },
      { 
        restaurant_id: 8, name: 'Curry House', cuisine: 'Thai', location: 'Atlanta, Virginia Highland',
        rating: 4.6, delivery_time: '30-40 min', tags: ['Pad Thai', 'Spicy', 'Soup', 'Asian'],
        image_url: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
      },
      { 
        restaurant_id: 10, name: 'Vegan Vibes', cuisine: 'Healthy', location: 'Atlanta, Inman Park',
        rating: 4.3, delivery_time: '20-30 min', tags: ['Salad', 'Organic', 'Vegan', 'Healthy'],
        image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
      }
    ];

    // --- 2. SEED USERS ---
    this.users = [
      { user_id: 1, name: 'Hemanth Kumar', email: 'hemanthhk719@gmail.com', phone: '9432380248' },
      { user_id: 2, name: 'Jane Doe', email: 'jane@example.com', phone: '555-0199' },
      { user_id: 3, name: 'Alice Smith', email: 'alice.smith@test.com', phone: '555-1234' },
      { user_id: 4, name: 'Bob Johnson', email: 'bobj@test.com', phone: '555-5678' },
      { user_id: 5, name: 'Charlie Brown', email: 'charlie@peanuts.com', phone: '555-9999' }
    ];

    // --- 3. SEED MENU ITEMS ---
    this.menuItems = [
      // Burger King (ID 2)
      { item_id: 5, restaurant_id: 2, name: 'Whopper', price: 6.99, description: 'Flame grilled beef burger' },
      { item_id: 6, restaurant_id: 2, name: 'French Fries', price: 2.99, description: 'Classic salted fries' }, // Common Name
      { item_id: 7, restaurant_id: 2, name: 'Coke', price: 1.99, description: 'Fountain drink' },

      // Luigi's (ID 3)
      { item_id: 9, restaurant_id: 3, name: 'Spaghetti Carbonara', price: 16.50, description: 'Pasta with egg, cheese, and bacon' },
      { item_id: 10, restaurant_id: 3, name: 'Margherita Pizza', price: 14.00, description: 'Classic tomato and mozzarella pizza' },
      
      // Taco Fiesta (ID 4)
      { item_id: 12, restaurant_id: 4, name: 'Street Tacos (3)', price: 9.99, description: 'Authentic mexican street tacos' },
      
      // Dragon Wok (ID 5)
      { item_id: 15, restaurant_id: 5, name: 'Kung Pao Chicken', price: 13.95, description: 'Spicy stir-fry chicken' },
      
      // Sushi Zen (ID 6)
      { item_id: 18, restaurant_id: 6, name: 'Spicy Tuna Roll', price: 8.99, description: 'Fresh tuna with spicy mayo' },
      
      // The BBQ Pit (ID 7)
      { item_id: 21, restaurant_id: 7, name: 'Brisket Sandwich', price: 15.99, description: 'Slow smoked brisket on bun' },
      { item_id: 22, restaurant_id: 7, name: 'French Fries', price: 4.50, description: 'Hand-cut seasoned fries' }, // Common Name, Different Rest, Different ID/Price
      { item_id: 23, restaurant_id: 7, name: 'Coke', price: 2.50, description: 'Glass bottle coke' },

      // Curry House (ID 8)
      { item_id: 24, restaurant_id: 8, name: 'Pad Thai', price: 11.99, description: 'Stir-fried rice noodles' },
      { item_id: 25, restaurant_id: 8, name: 'Lamb Biryani', price: 16.99, description: 'Spiced rice with tender lamb' },

      // Vegan Vibes (ID 10)
      { item_id: 30, restaurant_id: 10, name: 'Buddha Bowl', price: 14.50, description: 'Quinoa, avocado, and veggies' }
    ];

    // --- 4. SEED ORDERS (Split into Order + Payment for 3NF) ---
    this.orders = [
      { order_id: 1, user_id: 1, restaurant_id: 2, order_date: '2023-10-25', status: 'Delivered', total_amount: 8.98 },
      { order_id: 2, user_id: 2, restaurant_id: 3, order_date: '2023-10-26', status: 'Delivered', total_amount: 30.50 },
      { order_id: 3, user_id: 1, restaurant_id: 6, order_date: '2023-10-27', status: 'Delivered', total_amount: 17.98 },
      { order_id: 4, user_id: 3, restaurant_id: 7, order_date: '2023-10-28', status: 'Placed', total_amount: 20.49 },
    ];

    // --- 5. SEED PAYMENTS (New Table) ---
    this.payments = [
      { payment_id: 1, order_id: 1, amount: 8.98, payment_method: 'CARD', payment_status: 'SUCCESS', transaction_ref: 'TXN12345', payment_date: '2023-10-25' },
      { payment_id: 2, order_id: 2, amount: 30.50, payment_method: 'CARD', payment_status: 'SUCCESS', transaction_ref: 'TXN12346', payment_date: '2023-10-26' },
      { payment_id: 3, order_id: 3, amount: 17.98, payment_method: 'CASH', payment_status: 'SUCCESS', transaction_ref: 'TXN12347', payment_date: '2023-10-27' },
      { payment_id: 4, order_id: 4, amount: 20.49, payment_method: 'CARD', payment_status: 'PENDING', transaction_ref: 'TXN12348', payment_date: '2023-10-28' },
    ];

    // --- 6. SEED ORDER ITEMS ---
    this.orderItems = [
      { order_id: 1, item_id: 5, quantity: 1 }, { order_id: 1, item_id: 7, quantity: 1 },
      { order_id: 2, item_id: 9, quantity: 1 }, { order_id: 2, item_id: 10, quantity: 1 },
      { order_id: 3, item_id: 18, quantity: 2 },
      { order_id: 4, item_id: 21, quantity: 1 }, { order_id: 4, item_id: 22, quantity: 1 },
    ];
  }

  // --- INSERT ---
  addUser(user: Omit<User, 'user_id'>): User {
    const newUser = { ...user, user_id: this.users.length + 1 };
    this.users.push(newUser);
    return newUser;
  }

  addRestaurant(rest: Omit<Restaurant, 'restaurant_id'>): Restaurant {
    const newRest = { ...rest, restaurant_id: this.restaurants.length + 1 };
    this.restaurants.push(newRest);
    return newRest;
  }

  addMenuItem(item: Omit<MenuItem, 'item_id'>): MenuItem {
    const newItem = { ...item, item_id: this.menuItems.length + 1 };
    this.menuItems.push(newItem);
    return newItem;
  }

  // Transactional Insert: Adds to Order, OrderItem, AND Payment tables
  addOrder(order: Omit<Order, 'order_id'>, items: { item_id: number; quantity: number }[]): Order & { transaction_ref: string } {
    const newOrder: Order = { 
      ...order, 
      order_id: this.orders.length + 1,
    };
    this.orders.push(newOrder);

    // Add Items to Bridge Table
    items.forEach(item => {
      this.orderItems.push({ order_id: newOrder.order_id, ...item });
    });

    // Add Payment Record (3NF Separation)
    const txnRef = `TXN${Math.floor(Math.random() * 100000)}`;
    const newPayment: Payment = {
        payment_id: this.payments.length + 1,
        order_id: newOrder.order_id,
        amount: newOrder.total_amount,
        payment_method: 'CARD',
        payment_status: 'SUCCESS',
        transaction_ref: txnRef,
        payment_date: new Date().toISOString()
    };
    this.payments.push(newPayment);

    // Monkey-patching transaction_ref onto the returned order object just for immediate UI feedback
    // In a real app, you'd query the payment table.
    return { ...newOrder, transaction_ref: txnRef }; 
  }

  // --- SELECT / SEARCH ---
  getRestaurants(): Restaurant[] {
    return this.restaurants;
  }

  // Filter restaurants by category tag
  getRestaurantsByCategory(category: string): Restaurant[] {
    if (category === 'Top Picks') {
      return this.restaurants.filter(r => r.rating >= 4.6);
    }
    return this.restaurants.filter(r => 
      r.tags.includes(category) || 
      r.cuisine === category ||
      r.tags.includes(category === 'Healthy' ? 'Vegan' : category) // Simple mapping alias
    );
  }

  // **Smart Search Logic**: Searches both Restaurant Names AND Menu Items
  searchRestaurantsByQuery(query: string): Restaurant[] {
    if (!query) return this.restaurants;
    const lowerQ = query.toLowerCase().trim();
    
    // 1. Direct match on restaurant name or cuisine
    const directMatches = this.restaurants.filter(r => 
      r.name.toLowerCase().includes(lowerQ) || 
      r.cuisine.toLowerCase().includes(lowerQ) ||
      r.tags.some(t => t.toLowerCase().includes(lowerQ))
    );

    // 2. Match via Menu Items (if I type "Biryani", get Spice Hub)
    const menuMatches = this.menuItems
      .filter(m => m.name.toLowerCase().includes(lowerQ))
      .map(m => m.restaurant_id);
    
    const indirectMatches = this.restaurants.filter(r => menuMatches.includes(r.restaurant_id));

    // Combine and deduplicate
    const combined = [...directMatches, ...indirectMatches];
    // Simple deduplication by id
    const uniqueIds = new Set();
    return combined.filter(r => {
      if (uniqueIds.has(r.restaurant_id)) return false;
      uniqueIds.add(r.restaurant_id);
      return true;
    });
  }

  getMenuItemsByRestaurant(restaurantId: number): MenuItem[] {
    return this.menuItems.filter(m => m.restaurant_id === restaurantId);
  }

  searchMenuItems(query: string): MenuItem[] {
    const lowerQ = query.toLowerCase();
    return this.menuItems.filter(m => m.name.toLowerCase().includes(lowerQ));
  }

  updateOrderStatus(orderId: number, status: Order['status']): boolean {
    const order = this.orders.find(o => o.order_id === orderId);
    if (order) {
      order.status = status;
      return true;
    }
    return false;
  }

  deleteOrder(orderId: number): boolean {
    const initialLength = this.orders.length;
    this.orders = this.orders.filter(o => o.order_id !== orderId);
    
    if (this.orders.length < initialLength) {
        this.orderItems = this.orderItems.filter(oi => oi.order_id !== orderId);
        this.payments = this.payments.filter(p => p.order_id !== orderId); // Cascade delete
        return true;
    }
    return false;
  }

  getOrdersWithDetails(): OrderDetailView[] {
    return this.orders.map(order => {
      const user = this.users.find(u => u.user_id === order.user_id);
      const restaurant = this.restaurants.find(r => r.restaurant_id === order.restaurant_id);
      // JOIN Payment table
      const payment = this.payments.find(p => p.order_id === order.order_id);
      
      return {
        order_id: order.order_id,
        customer: user ? user.name : 'Unknown',
        restaurant: restaurant ? restaurant.name : 'Unknown',
        order_date: order.order_date,
        total_amount: order.total_amount,
        status: order.status,
        // Fields from joined Payment table
        transaction_ref: payment ? payment.transaction_ref : 'N/A',
        payment_status: payment ? payment.payment_status : 'PENDING',
        payment_method: payment ? payment.payment_method : 'CARD'
      };
    });
  }

  getItemPopularity(): ItemPopularity[] {
    const counts: Record<string, number> = {};
    this.orderItems.forEach(oi => {
      const item = this.menuItems.find(m => m.item_id === oi.item_id);
      if (item) {
        counts[item.name] = (counts[item.name] || 0) + 1;
      }
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, order_count: count }))
      .sort((a, b) => b.order_count - a.order_count);
  }

  getUsers(): User[] {
    return this.users;
  }

  getUserOrderHistory(userId: number): Order[] {
    return this.orders.filter(o => o.user_id === userId);
  }
}

export const db = new MockDatabase();
