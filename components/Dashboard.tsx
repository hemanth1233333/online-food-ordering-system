
import React, { useState, useEffect } from 'react';
import { db } from '../services/db';
import { Restaurant, MenuItem } from '../types';
import { Search, MapPin, Star, Clock, UtensilsCrossed, ArrowLeft, ShoppingBag } from 'lucide-react';

export const Dashboard: React.FC = () => {
  // View State
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [restaurantMenu, setRestaurantMenu] = useState<MenuItem[]>([]);

  // Search/List State
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    // Initial load
    setRestaurants(db.getRestaurants());
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    setSearchQuery(q);
    setActiveCategory('All'); // Reset category when searching manually
    
    if (q.trim() === '') {
      setIsSearching(false);
      setRestaurants(db.getRestaurants());
    } else {
      setIsSearching(true);
      const results = db.searchRestaurantsByQuery(q);
      setRestaurants(results);
    }
  };

  const handleCategoryClick = (category: string) => {
    setSearchQuery(''); // Clear text search
    setIsSearching(false);
    setActiveCategory(category);
    
    if (category === 'All') {
      setRestaurants(db.getRestaurants());
    } else {
      const results = db.getRestaurantsByCategory(category);
      setRestaurants(results);
    }
  };

  const handleRestaurantClick = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
    const items = db.getMenuItemsByRestaurant(restaurant.restaurant_id);
    setRestaurantMenu(items);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setSelectedRestaurant(null);
    setRestaurantMenu([]);
  };

  // --- RENDER: RESTAURANT MENU VIEW ---
  if (selectedRestaurant) {
    return (
      <div className="space-y-6 animate-in fade-in duration-300">
        <button 
          onClick={handleBack}
          className="flex items-center gap-2 text-slate-600 hover:text-orange-600 font-medium mb-4 transition-colors group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
          Back to Restaurants
        </button>

        {/* Restaurant Header */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 relative group">
          <div className="h-64 md:h-80 relative overflow-hidden">
             <img 
               src={selectedRestaurant.image_url} 
               alt={selectedRestaurant.name} 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
             <div className="absolute bottom-0 left-0 p-8 text-white max-w-3xl">
                <h1 className="text-4xl font-bold mb-2 tracking-tight">{selectedRestaurant.name}</h1>
                <p className="text-lg opacity-90 mb-4 flex items-center gap-2">
                  {selectedRestaurant.cuisine} • {selectedRestaurant.location}
                </p>
                <div className="flex items-center gap-4">
                  <div className="bg-green-600 px-3 py-1 rounded-lg font-bold flex items-center gap-1 shadow-sm">
                    {selectedRestaurant.rating} <Star size={14} fill="currentColor" />
                  </div>
                  <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg border border-white/30">
                    <Clock size={16} /> {selectedRestaurant.delivery_time}
                  </div>
                </div>
             </div>
          </div>
        </div>

        {/* Menu Items Grid */}
        <div>
           <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
             <UtensilsCrossed className="text-orange-600" /> Menu Items
           </h2>
           
           {restaurantMenu.length === 0 ? (
             <div className="text-center py-16 bg-white rounded-xl border border-gray-200 border-dashed">
               <p className="text-gray-500 text-lg">No menu items found for this restaurant yet.</p>
               <p className="text-gray-400 text-sm mt-1">Check back later or add items via Admin Portal.</p>
             </div>
           ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {restaurantMenu.map(item => (
                 <div key={item.item_id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex justify-between items-start hover:border-orange-300 hover:shadow-md transition-all group">
                    <div className="flex-1 pr-4">
                      <h3 className="font-bold text-gray-800 text-lg group-hover:text-orange-600 transition-colors">{item.name}</h3>
                      <p className="text-gray-500 text-sm mb-3 leading-relaxed">{item.description || 'Delicious food item prepared fresh.'}</p>
                      <span className="font-bold text-gray-900 text-lg">${item.price.toFixed(2)}</span>
                    </div>
                    <div className="h-10 w-10 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center group-hover:bg-orange-100 group-hover:text-orange-600 transition-colors">
                      <ShoppingBag size={20} />
                    </div>
                 </div>
               ))}
             </div>
           )}
        </div>
      </div>
    );
  }

  // --- RENDER: RESTAURANT LIST VIEW ---
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-white shadow-lg relative overflow-hidden">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-orange-600 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-600 rounded-full opacity-10 blur-3xl"></div>

        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Order food delivery & takeout.
          </h1>
          <p className="text-slate-300 text-lg mb-8">
            Find the best local restaurants near you with one click.
          </p>
          
          <div className="bg-white rounded-lg p-2 flex items-center shadow-xl">
            <div className="px-4 text-gray-400 border-r border-gray-200 hidden md:flex items-center gap-2">
               <MapPin size={20} className="text-slate-800" />
               <span className="font-medium text-gray-700">Atlanta, GA</span>
            </div>
            <div className="flex-1 flex items-center px-4">
               <Search size={20} className="text-gray-400 mr-3" />
               <input 
                 type="text" 
                 placeholder="Search restaurants (e.g., 'Indian') or food (e.g., 'Biryani')..." 
                 className="w-full text-gray-800 placeholder-gray-400 outline-none text-lg py-2"
                 value={searchQuery}
                 onChange={handleSearch}
               />
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        {['All', 'Top Picks', 'Healthy', 'Italian', 'Burgers', 'Asian', 'Mexican', 'Indian', 'Dessert'].map((cat, i) => (
          <button 
            key={i} 
            onClick={() => handleCategoryClick(cat)}
            className={`px-6 py-2 border rounded-full whitespace-nowrap text-sm font-semibold transition-colors shadow-sm ${
              activeCategory === cat 
                ? 'bg-slate-900 text-white border-slate-900' 
                : 'bg-white border-gray-200 text-gray-700 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Restaurant Grid */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          {searchQuery ? `Search Results for "${searchQuery}"` : `${activeCategory === 'All' ? 'All' : activeCategory} Restaurants`}
          <span className="text-sm font-normal text-gray-500 ml-2">({restaurants.length} found)</span>
        </h2>

        {restaurants.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-xl border border-gray-200">
            <UtensilsCrossed size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-800">No restaurants found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your search terms or category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {restaurants.map((rest) => (
              <div 
                key={rest.restaurant_id} 
                onClick={() => handleRestaurantClick(rest)}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-200 group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img 
                    src={rest.image_url} 
                    alt={rest.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                  <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold shadow-sm flex items-center gap-1 text-gray-700">
                    <Clock size={12} className="text-green-600" />
                    {rest.delivery_time}
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-lg text-gray-900 group-hover:text-orange-600 transition-colors">{rest.name}</h3>
                    <div className="bg-green-600 text-white px-2 py-0.5 rounded text-xs font-bold flex items-center gap-1 shadow-sm">
                      {rest.rating} <Star size={10} fill="currentColor" />
                    </div>
                  </div>
                  
                  <p className="text-gray-500 text-sm mb-3">{rest.cuisine} • {rest.location}</p>
                  
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100">
                    {rest.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded flex items-center gap-1 border border-gray-200">
                         {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
