import React from 'react';
import { LayoutDashboard, Package, Users, ShoppingBag, UsersRound, Truck, ChevronRight } from 'lucide-react';
import { TabType, NavItem } from '@/types';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

const menuItems: NavItem[] = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Inventory', icon: Package },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'orders', label: 'Sales Orders', icon: ShoppingBag },
  { id: 'employees', label: 'HR Management', icon: UsersRound },
  { id: 'suppliers', label: 'Suppliers', icon: Truck },
];

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="w-72 bg-slate-900 hidden lg:flex flex-col h-screen fixed left-0 top-0 shadow-2xl z-50">
      <div className="p-10 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/50">
          <Package className="text-white" size={22} />
        </div>
        <h1 className="text-2xl font-black text-white tracking-tighter italic">ADMIN<span className="text-blue-400">HUB</span></h1>
      </div>

      <nav className="flex-1 px-6 space-y-2 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${
                activeTab === item.id 
                ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/30' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-4">
                <Icon size={20} />
                <span className="font-bold text-sm tracking-wide">{item.label}</span>
              </div>
              {activeTab === item.id && <ChevronRight size={16} />}
            </button>
          );
        })}
      </nav>
      
      <div className="p-8 border-t border-slate-800">
        <div className="bg-slate-800/50 p-4 rounded-2xl">
          <p className="text-[10px] text-slate-500 font-black uppercase mb-1">Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <p className="text-white text-xs font-bold">System Online</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;