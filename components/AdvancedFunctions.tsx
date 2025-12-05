
import React, { useState, useEffect } from 'react';
import { db } from '../services/db';
import { MenuItem, User, Restaurant } from '../types';
import { Sparkles, ShoppingCart, Star, Zap, Terminal, MapPin } from 'lucide-react';

export const AdvancedFunctions: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [cart, setCart] = useState<MenuItem[]>([]);
  const [apiLog, setApiLog] = useState<string[]>([]); // To simulate API logs from Phase 4
  
  // Data for recommendations
  const [allMenu, setAllMenu] = useState<MenuItem[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [recommendations, setRecommendations] = useState<MenuItem[]>([]);

  useEffect(() => {
    const loadedUsers = db.getUsers();
    setUsers(loadedUsers);
    if (loadedUsers.length > 0) setCurrentUser(loadedUsers[0]);
    
    // Load Restaurants for Join lookups (3NF: Item has RestID -> Join Rest Table)
    const rests = db.getRestaurants();
    setRestaurants(rests);

    // Flatten menu from all restaurants for the demo
    let items: MenuItem[] = [];
    rests.forEach(rest => {
      items = [...items, ...db.getMenuItemsByRestaurant(rest.restaurant_id)];
    });
    setAllMenu(items);
  }, []);

  // Helper to "Join" Restaurant Name by ID (simulating SQL Join in frontend)
  const getRestaurantName = (id: number) => {
    return restaurants.find(r => r.restaurant_id === id)?.name || 'Unknown Restaurant';
  };

  // 1. Personalized Recommendation Logic
  useEffect(() => {
    if (!currentUser || allMenu.length === 0) return;

    const history = db.getUserOrderHistory(currentUser.user_id);
    let recs: MenuItem[] = [];
    if (history.length > 0) {
      // Logic: Recommend items from their most frequent restaurant
      const favRestId = history[0].restaurant_id;
      recs = allMenu.filter(m => m.restaurant_id === favRestId).slice(0, 3);
    } else {
      // Default: Top 3 items overall
      recs = allMenu.slice(0, 3);
    }
    setRecommendations(recs);

  }, [currentUser, allMenu]);

  // 2. Dynamic Combo Logic & API Simulation
  const addToCart = (item: MenuItem) => {
    setCart(prev => [...prev, item]);
    // Simulate API Log
    const logEntry = `POST /cart/${currentUser?.user_id || 1}/items  { item_id: ${item.item_id}, quantity: 1 }`;
    setApiLog(prev => [logEntry, ...prev].slice(0, 7));
  };
  
  const calculateTotal = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    let discount = 0;
    let message = "";

    // Dynamic Bundle Rule: 3+ items get 15% off
    if (cart.length >= 3) {
      discount = subtotal * 0.15;
      message = "Dynamic Bundle Applied: 15% Off!";
    }

    return { subtotal, discount, total: subtotal - discount, message };
  };

  const { subtotal, discount, total, message } = calculateTotal();

  const handleCheckout = () => {
    if (!currentUser || cart.length === 0) return;

    // SCHEMA CONSTRAINT: An Order belongs to ONE Restaurant.
    // If cart has items from multiple restaurants, we must split them into multiple Orders.
    
    // Group items by Restaurant ID
    const ordersByRestaurant: Record<number, MenuItem[]> = {};
    cart.forEach(item => {
      if (!ordersByRestaurant[item.restaurant_id]) {
        ordersByRestaurant[item.restaurant_id] = [];
      }
      ordersByRestaurant[item.restaurant_id].push(item);
    });

    // Create Order(s)
    const newTxnRefs: string[] = [];
    
    Object.keys(ordersByRestaurant).forEach(restIdStr => {
      const restId = Number(restIdStr);
      const items = ordersByRestaurant[restId];
      const orderTotal = items.reduce((sum, i) => sum + i.price, 0); // Simplified total for split
      
      const newOrder = db.addOrder({
        user_id: currentUser.user_id,
        restaurant_id: restId,
        order_date: new Date().toISOString(),
        status: 'Placed',
        total_amount: orderTotal
      }, items.map(i => ({ item_id: i.item_id, quantity: 1 })));
      
      newTxnRefs.push(newOrder.transaction_ref!);
      
      // Log for demo
      const logEntry = `POST /cart/checkout -> Order created for Rest #${restId}. Ref: ${newOrder.transaction_ref}`;
      setApiLog(prev => [logEntry, ...prev].slice(0, 7));
    });

    setCart([]);
    alert(`Checkout Complete! Created ${newTxnRefs.length} Order(s). Refs: ${newTxnRefs.join(', ')}`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left Col: User Context & Recommendations */}
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <Star className="text-yellow-500 fill-yellow-500" /> User Context
            </h3>
            <select 
              className="border rounded p-1 text-sm bg-gray-50"
              onChange={(e) => {
                const u = users.find(user => user.user_id === Number(e.target.value));
                if (u) setCurrentUser(u);
                setCart([]); // Clear cart on user switch
                setApiLog([]);
              }}
              value={currentUser?.user_id}
            >
              {users.map(u => <option key={u.user_id} value={u.user_id}>{u.name}</option>)}
            </select>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Simulate a logged-in user to see personalized content.
          </p>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-100">
          <h3 className="font-bold text-lg text-indigo-900 mb-2 flex items-center gap-2">
             <Sparkles size={20} /> Advanced Function 1: Recommendations
          </h3>
          <p className="text-xs text-indigo-700 mb-4">
            Algorithm: Analyzes {currentUser?.name}'s order history to suggest items from their favorite spots.
          </p>

          <div className="space-y-3">
            {recommendations.map(item => (
              <div key={item.item_id} className="bg-white p-3 rounded-lg shadow-sm flex justify-between items-center">
                <div>
                  <p className="font-medium text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <MapPin size={10} /> from {getRestaurantName(item.restaurant_id)}
                  </p>
                </div>
                <button 
                  onClick={() => addToCart(item)}
                  className="bg-indigo-600 text-white px-3 py-1 rounded text-xs hover:bg-indigo-700 font-bold"
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Regular Menu to populate cart */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-[500px] flex flex-col">
          <h4 className="font-bold mb-4">Browse Full Database Menu</h4>
          <p className="text-xs text-gray-500 mb-4">Note: Duplicates like "French Fries" are distinct entities belonging to specific restaurants (3NF).</p>
          <div className="grid grid-cols-1 gap-2 overflow-y-auto flex-1 pr-2">
             {allMenu.map(item => (
               <button 
                key={item.item_id} 
                onClick={() => addToCart(item)}
                className="text-left border p-3 rounded hover:bg-orange-50 hover:border-orange-200 flex justify-between items-center group transition-colors"
               >
                 <div>
                   <div className="text-sm font-medium group-hover:text-orange-700">{item.name}</div>
                   <div className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                     <MapPin size={10} /> 
                     {getRestaurantName(item.restaurant_id)}
                   </div>
                 </div>
                 <span className="text-sm font-bold text-gray-600">${item.price.toFixed(2)}</span>
               </button>
             ))}
          </div>
        </div>
      </div>

      {/* Right Col: Dynamic Cart & Offers */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-orange-100 flex flex-col h-full sticky top-4">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 border-b pb-4">
          <Zap className="text-orange-500 fill-orange-500" /> Advanced Function 2: Dynamic Cart
        </h3>
        
        <div className="flex-1 overflow-y-auto mb-6 min-h-[200px]">
          {cart.length === 0 ? (
            <div className="text-center text-gray-400 py-10">
              <ShoppingCart size={48} className="mx-auto mb-2 opacity-20" />
              <p>Cart is empty. Add items from multiple restaurants to test split-order logic.</p>
            </div>
          ) : (
            <ul className="space-y-2">
              {cart.map((item, idx) => (
                <li key={idx} className="flex justify-between items-center text-sm py-2 border-b border-gray-50">
                  <div>
                    <span className="font-medium text-gray-800">{item.name}</span>
                    <div className="text-xs text-gray-400">from {getRestaurantName(item.restaurant_id)}</div>
                  </div>
                  <span className="font-bold text-gray-600">${item.price}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-gray-50 p-4 rounded-lg space-y-2">
           <div className="flex justify-between text-sm">
             <span className="text-gray-500">Subtotal</span>
             <span>${subtotal.toFixed(2)}</span>
           </div>
           
           {discount > 0 && (
             <div className="flex justify-between text-sm text-green-600 font-bold bg-green-50 p-2 rounded border border-green-100 animate-pulse">
               <span className="flex items-center gap-1"><Zap size={14}/> {message}</span>
               <span>-${discount.toFixed(2)}</span>
             </div>
           )}

           <div className="flex justify-between text-xl font-bold pt-2 border-t border-gray-200 mt-2">
             <span>Total</span>
             <span>${total.toFixed(2)}</span>
           </div>
           
           <button 
            disabled={cart.length === 0}
            onClick={handleCheckout}
            className="w-full bg-orange-600 text-white py-3 rounded-lg font-bold mt-4 disabled:opacity-50 hover:bg-orange-700 transition-colors"
           >
             Checkout & Pay
           </button>
           <p className="text-[10px] text-center text-gray-400 mt-2">
             Checkout will automatically split orders by Restaurant ID to maintain database integrity (3NF).
           </p>
        </div>
        
        {/* API Simulation Log */}
        <div className="mt-6 bg-slate-900 rounded-lg p-4 font-mono text-xs text-green-400">
           <div className="flex items-center gap-2 text-gray-400 border-b border-gray-700 pb-2 mb-2">
             <Terminal size={14} /> 
             <span>API Simulation Log (Backend)</span>
           </div>
           <div className="space-y-1 h-32 overflow-y-auto">
             {apiLog.length === 0 && <span className="text-gray-600">Waiting for requests...</span>}
             {apiLog.map((log, i) => (
               <div key={i} className="opacity-90 border-l-2 border-green-600 pl-2 mb-1">{`> ${log}`}</div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};
