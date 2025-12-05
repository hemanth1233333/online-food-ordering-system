
import React from 'react';
import { Database, TrendingUp, UtensilsCrossed, Settings, Menu, Server, Shield } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const navItems = [
    { section: "Customer View", items: [
      { id: 'dashboard', label: 'Browse Food', icon: <UtensilsCrossed size={20} /> },
    ]},
    { section: "Admin Portal", items: [
      { id: 'basic', label: 'Database Operations', icon: <Database size={20} /> },
      { id: 'advanced', label: 'Advanced Features', icon: <TrendingUp size={20} /> },
      { id: 'queries', label: 'Analytics & Queries', icon: <Server size={20} /> },
    ]}
  ];

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-slate-800">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-white flex-shrink-0 flex flex-col shadow-lg">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-start gap-3 text-white font-bold text-lg leading-tight">
            <div className="bg-orange-600 p-2 rounded-lg mt-1">
              <UtensilsCrossed size={24} />
            </div>
            <span>Online Food Ordering System</span>
          </div>
          <p className="text-slate-400 text-xs mt-3 pl-1">Database & Frontend Project</p>
        </div>
        <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
          {navItems.map((group, idx) => (
            <div key={idx}>
              <h4 className="text-xs uppercase text-slate-500 font-bold mb-3 px-4">{group.section}</h4>
              <div className="space-y-1">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      activeTab === item.id
                        ? 'bg-orange-600 text-white shadow-md'
                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    {item.icon}
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-700 bg-slate-950">
          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <Shield size={16} />
            <span>Admin Access: Granted</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm sticky top-0 z-10 px-8 py-4 flex justify-between items-center border-b border-gray-200">
          <h1 className="text-2xl font-bold text-slate-800">
            {navItems.flatMap(g => g.items).find(n => n.id === activeTab)?.label}
          </h1>
          <div className="flex items-center gap-4">
             <div className="text-right hidden sm:block">
               <p className="text-sm font-bold text-gray-900">Hemanth Kumar</p>
               <p className="text-xs text-gray-500">Administrator</p>
             </div>
             <div className="h-10 w-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-bold border-2 border-white shadow-sm">
               HK
             </div>
          </div>
        </header>
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
