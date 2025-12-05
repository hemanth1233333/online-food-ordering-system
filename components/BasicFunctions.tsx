
import React, { useState, useEffect } from 'react';
import { db } from '../services/db';
import { User, Restaurant, MenuItem, Order, OrderDetailView } from '../types';
import { Plus, Search, Trash2, Edit2, Check, Database, AlertCircle } from 'lucide-react';

export const BasicFunctions: React.FC = () => {
  const [subTab, setSubTab] = useState<'insert' | 'search' | 'update' | 'delete'>('insert');
  const [refreshTrigger, setRefreshTrigger] = useState(0); // Force re-render on DB change

  const refresh = () => setRefreshTrigger(p => p + 1);

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 text-white p-4 rounded-lg flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-700 rounded-lg">
                <Database size={24} className="text-orange-400" />
            </div>
            <div>
                <h2 className="font-bold text-lg">Admin Portal: Database Operations</h2>
                <p className="text-slate-400 text-xs">Direct SQL-style manipulation of the database records.</p>
            </div>
        </div>
      </div>

      <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-200 inline-flex flex-wrap gap-2">
        {[
          { id: 'insert', label: '1. Insert Records' },
          { id: 'search', label: '2. Search DB' },
          { id: 'update', label: '3. Update Records' },
          { id: 'delete', label: '4. Delete Records' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSubTab(tab.id as any)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              subTab === tab.id
                ? 'bg-orange-100 text-orange-700 shadow-sm'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 min-h-[400px]">
        {subTab === 'insert' && <InsertSection onInsert={refresh} />}
        {subTab === 'search' && <SearchSection key={refreshTrigger} />}
        {subTab === 'update' && <UpdateSection key={refreshTrigger} onUpdate={refresh} />}
        {subTab === 'delete' && <DeleteSection key={refreshTrigger} onDelete={refresh} />}
      </div>
    </div>
  );
};

// --- HELPER COMPONENT: Live Order Table ---
const LiveOrderTable: React.FC = () => {
    const [orders, setOrders] = useState<OrderDetailView[]>([]);

    useEffect(() => {
        setOrders(db.getOrdersWithDetails());
    }, []);

    return (
        <div className="mb-6">
            <h4 className="text-sm font-bold text-gray-700 mb-2">Current Active Orders (Reference Table)</h4>
            <div className="max-h-48 overflow-y-auto border rounded-lg bg-gray-50 text-xs">
                <table className="w-full text-left">
                    <thead className="bg-gray-100 border-b sticky top-0">
                        <tr>
                            <th className="px-3 py-2 font-medium text-gray-600">ID</th>
                            <th className="px-3 py-2 font-medium text-gray-600">Customer</th>
                            <th className="px-3 py-2 font-medium text-gray-600">Status</th>
                            <th className="px-3 py-2 font-medium text-gray-600">Total</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {orders.length === 0 ? (
                            <tr><td colSpan={4} className="px-3 py-4 text-center text-gray-500">No orders found.</td></tr>
                        ) : (
                            orders.map(o => (
                                <tr key={o.order_id}>
                                    <td className="px-3 py-1.5 font-mono text-gray-500">{o.order_id}</td>
                                    <td className="px-3 py-1.5 font-medium text-gray-900">{o.customer}</td>
                                    <td className="px-3 py-1.5">
                                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                            o.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                            o.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                                        }`}>
                                            {o.status}
                                        </span>
                                    </td>
                                    <td className="px-3 py-1.5 text-gray-600">${o.total_amount.toFixed(2)}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}


// --- SUB COMPONENTS ---

const InsertSection: React.FC<{ onInsert: () => void }> = ({ onInsert }) => {
  const [type, setType] = useState<'user' | 'restaurant' | 'item'>('restaurant');
  const [formData, setFormData] = useState<any>({});
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (type === 'restaurant') {
        db.addRestaurant({ 
            name: formData.name, 
            cuisine: formData.cuisine, 
            location: formData.location,
            rating: 4.5,
            delivery_time: '30-45 min',
            tags: ['New'],
            image_url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
        });
        setMessage(`Inserted Restaurant: ${formData.name}`);
      } else if (type === 'user') {
        db.addUser({ name: formData.name, email: formData.email, phone: formData.phone });
        setMessage(`Inserted User: ${formData.name}`);
      } else if (type === 'item') {
        db.addMenuItem({
          restaurant_id: Number(formData.restaurant_id),
          name: formData.name,
          price: Number(formData.price)
        });
        setMessage(`Inserted Item: ${formData.name}`);
      }
      setFormData({});
      onInsert();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
        console.error(error);
      setMessage("Error inserting record");
    }
  };

  const handleInput = (key: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [key]: value }));
  };

  // SQL Strings from PDF Page 2
  const getSqlPreview = () => {
    if (type === 'restaurant') {
      return `INSERT INTO Restaurant (name, cuisine, location)\nVALUES ('${formData.name || 'Spice Hub'}', '${formData.cuisine || 'Indian'}', '${formData.location || 'Atlanta'}');`;
    }
    if (type === 'user') {
      return `INSERT INTO Users (name, email, phone)\nVALUES ('${formData.name || 'Hemanth Kumar'}', '${formData.email || 'hemanthhk719@gmail.com'}', '${formData.phone || '9432380248'}');`;
    }
    if (type === 'item') {
      return `INSERT INTO MenuItem (restaurant_id, name, price)\nVALUES (${formData.restaurant_id || '1'}, '${formData.name || 'Paneer Tikka'}', ${formData.price || '12.99'});`;
    }
    return '';
  };

  return (
    <div className="max-w-md">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
        <Plus className="text-green-600" /> Insert Record
      </h3>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Record Type</label>
        <select 
          className="w-full border-gray-300 border rounded-md p-2 focus:ring-2 focus:ring-orange-500 outline-none"
          value={type}
          onChange={(e) => { setType(e.target.value as any); setFormData({}); }}
        >
          <option value="restaurant">Restaurant</option>
          <option value="user">User</option>
          <option value="item">Menu Item</option>
        </select>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {type === 'restaurant' && (
          <>
            <input required placeholder="Name (e.g., Spice Hub)" className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" onChange={e => handleInput('name', e.target.value)} value={formData.name || ''}/>
            <input required placeholder="Cuisine (e.g., Indian)" className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" onChange={e => handleInput('cuisine', e.target.value)} value={formData.cuisine || ''}/>
            <input required placeholder="Location (e.g., Atlanta)" className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" onChange={e => handleInput('location', e.target.value)} value={formData.location || ''}/>
          </>
        )}
        {type === 'user' && (
          <>
            <input required placeholder="Name (e.g., Hemanth Kumar)" className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" onChange={e => handleInput('name', e.target.value)} value={formData.name || ''}/>
            <input required placeholder="Email" type="email" className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" onChange={e => handleInput('email', e.target.value)} value={formData.email || ''}/>
            <input required placeholder="Phone" className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" onChange={e => handleInput('phone', e.target.value)} value={formData.phone || ''}/>
          </>
        )}
        {type === 'item' && (
          <>
            <input required placeholder="Restaurant ID (e.g., 1)" type="number" className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" onChange={e => handleInput('restaurant_id', e.target.value)} value={formData.restaurant_id || ''}/>
            <input required placeholder="Item Name (e.g., Paneer Tikka)" className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" onChange={e => handleInput('name', e.target.value)} value={formData.name || ''}/>
            <input required placeholder="Price (e.g., 12.99)" type="number" step="0.01" className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" onChange={e => handleInput('price', e.target.value)} value={formData.price || ''}/>
          </>
        )}
        
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full transition-colors font-medium">
          Run INSERT Query
        </button>
      </form>

      {message && (
        <div className="mt-4 p-3 bg-green-50 text-green-700 rounded border border-green-200 flex items-center gap-2 animate-in fade-in">
          <Check size={16} /> {message}
        </div>
      )}

      <div className="mt-6 bg-slate-900 text-slate-300 p-4 rounded text-xs font-mono whitespace-pre-wrap">
        {getSqlPreview()}
      </div>
    </div>
  );
};

const SearchSection: React.FC = () => {
  const [query, setQuery] = useState('');
  const [restaurantId, setRestaurantId] = useState('3'); // Default to 3 (Luigi's) for demo since SpiceHub removed
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [results, setResults] = useState<MenuItem[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    setRestaurants(db.getRestaurants());
    // Auto search on mount for demo effect
    const items = db.getMenuItemsByRestaurant(3);
    setResults(items);
    setHasSearched(true);
  }, []);

  const handleSearch = () => {
    let items = [];
    if (restaurantId) {
      items = db.getMenuItemsByRestaurant(Number(restaurantId));
      if (query) {
        items = items.filter(m => m.name.toLowerCase().includes(query.toLowerCase()));
      }
    } else {
      items = db.searchMenuItems(query);
    }
    setResults(items);
    setHasSearched(true);
  };

  const sqlPreview = restaurantId 
    ? `SELECT name, price \nFROM MenuItem \nWHERE restaurant_id = ${restaurantId}${query ? ` AND name LIKE '%${query}%'` : ''};`
    : `SELECT * FROM MenuItem WHERE name LIKE '%${query}%';`;

  return (
    <div>
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
        <Search className="text-blue-600" /> Search Menu Items
      </h3>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6 max-w-2xl">
        <div className="w-full md:w-64">
           <label className="block text-xs text-gray-500 mb-1">Filter by Restaurant</label>
           <select 
             className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
             value={restaurantId}
             onChange={(e) => setRestaurantId(e.target.value)}
           >
             <option value="">All Restaurants</option>
             {restaurants.map(r => (
               <option key={r.restaurant_id} value={r.restaurant_id}>{r.name}</option>
             ))}
           </select>
        </div>

        <div className="flex-1">
          <label className="block text-xs text-gray-500 mb-1">Search Keyword (Optional)</label>
          <input 
            type="text" 
            placeholder="e.g., Pizza" 
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>

        <div className="flex items-end">
           <button onClick={handleSearch} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 h-10 w-full md:w-auto transition-colors font-medium">
            Search
          </button>
        </div>
      </div>

      {hasSearched && (
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 font-medium text-gray-500">Item Name</th>
                <th className="px-6 py-3 font-medium text-gray-500">Price</th>
                <th className="px-6 py-3 font-medium text-gray-500">Rest. ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {results.length > 0 ? (
                results.map((item) => (
                  <tr key={item.item_id} className="hover:bg-gray-50">
                    <td className="px-6 py-3 font-medium text-gray-900">{item.name}</td>
                    <td className="px-6 py-3 text-green-600">${item.price}</td>
                    <td className="px-6 py-3 text-gray-500">{item.restaurant_id}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-center text-gray-500">
                    No results found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      
      <div className="mt-6 bg-slate-900 text-slate-300 p-4 rounded text-xs font-mono whitespace-pre-wrap">
        {sqlPreview}
      </div>
    </div>
  );
};

const UpdateSection: React.FC<{ onUpdate: () => void }> = ({ onUpdate }) => {
  const [orderId, setOrderId] = useState('');
  const [status, setStatus] = useState<Order['status']>('Placed');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    const success = db.updateOrderStatus(Number(orderId), status);
    
    if (success) {
        setIsError(false);
        setMessage(`Order #${orderId} status updated to ${status}`);
        onUpdate();
        setOrderId('');
    } else {
        setIsError(true);
        setMessage(`Error: Order ID ${orderId} not found.`);
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const sqlPreview = `UPDATE Orders \nSET status = '${status}' \nWHERE order_id = ${orderId || '?'};`;

  return (
    <div className="max-w-md">
       <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
        <Edit2 className="text-orange-600" /> Update Order Status
      </h3>

      <LiveOrderTable />

      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
            <label className="block text-sm text-gray-600 mb-1">Order ID</label>
            <input 
              required 
              type="number"
              placeholder="Select ID from table above" 
              className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" 
              value={orderId}
              onChange={e => setOrderId(e.target.value)}
            />
        </div>
        <div>
            <label className="block text-sm text-gray-600 mb-1">New Status</label>
            <select 
              className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none"
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
            >
                <option value="Placed">Placed</option>
                <option value="Preparing">Preparing</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
            </select>
        </div>
        <button type="submit" className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 w-full transition-colors font-medium">
          Run UPDATE Query
        </button>
      </form>
       {message && (
        <div className={`mt-4 p-3 rounded border flex items-center gap-2 animate-in fade-in ${isError ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
          {isError ? <AlertCircle size={16} /> : <Check size={16} />} {message}
        </div>
      )}
      <div className="mt-6 bg-slate-900 text-slate-300 p-4 rounded text-xs font-mono whitespace-pre-wrap">
        {sqlPreview}
      </div>
    </div>
  );
};

const DeleteSection: React.FC<{ onDelete: () => void }> = ({ onDelete }) => {
  const [orderId, setOrderId] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleDelete = (e: React.FormEvent) => {
    e.preventDefault();
    const success = db.deleteOrder(Number(orderId));
    
    if (success) {
        setIsError(false);
        setMessage(`Order #${orderId} deleted successfully`);
        onDelete();
        setOrderId('');
    } else {
        setIsError(true);
        setMessage(`Error: Order ID ${orderId} not found.`);
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const sqlPreview = `DELETE FROM Orders \nWHERE order_id = ${orderId || '?'};`;

  return (
    <div className="max-w-md">
       <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
        <Trash2 className="text-red-600" /> Delete Order
      </h3>
      
      <LiveOrderTable />
      
      <form onSubmit={handleDelete} className="space-y-4">
        <div>
            <label className="block text-sm text-gray-600 mb-1">Order ID to Delete</label>
            <input 
              required 
              type="number"
              placeholder="Select ID from table above" 
              className="w-full border p-2 rounded focus:ring-2 focus:ring-red-500 outline-none" 
              value={orderId}
              onChange={e => setOrderId(e.target.value)}
            />
        </div>
        <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 w-full transition-colors font-medium">
          Run DELETE Query
        </button>
      </form>
       {message && (
        <div className={`mt-4 p-3 rounded border flex items-center gap-2 animate-in fade-in ${isError ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
           {isError ? <AlertCircle size={16} /> : <Check size={16} />} {message}
        </div>
      )}
      <div className="mt-6 bg-slate-900 text-slate-300 p-4 rounded text-xs font-mono whitespace-pre-wrap">
        {sqlPreview}
      </div>
    </div>
  );
};
