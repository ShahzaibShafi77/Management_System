"use client";
import React, { useState } from 'react';
import { TabType } from '@/types';
import Sidebar from './components/Sidebar';
import DataTable from './components/DataTable';
import { DollarSign, ShoppingCart, Package, Users, Bell, Search, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 lg:ml-72 p-6 md:p-10 space-y-10">
        
        {/* TOP BAR */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 pb-8">
          <div>
            <h2 className="text-xs font-black text-blue-600 uppercase tracking-[0.4em] mb-1 italic">University Project</h2>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight capitalize">{activeTab} Management</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex items-center px-5 w-64">
              <Search size={18} className="text-slate-300 mr-3" />
              <input type="text" placeholder="Search anything..." className="bg-transparent outline-none text-sm font-semibold" />
            </div>
            <button className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 text-slate-400 relative hover:text-blue-600 transition-colors">
              <Bell size={20} />
              <span className="absolute top-4 right-4 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>

        {/* DASHBOARD CONTENT */}
        {activeTab === 'dashboard' && (
          <div className="space-y-10 animate-in fade-in duration-1000">
            {/* STATS CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Revenue', val: '$24.5k', icon: DollarSign, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Orders', val: '1,280', icon: ShoppingCart, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                { label: 'Stock', val: '8,400', icon: Package, color: 'text-orange-600', bg: 'bg-orange-50' },
                { label: 'Clients', val: '3,100', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
              ].map((s, i) => (
                <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-50 shadow-sm hover:shadow-xl transition-all group">
                  <div className={`w-12 h-12 ${s.bg} ${s.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <s.icon size={24} />
                  </div>
                  <p className="text-slate-400 text-xs font-black uppercase tracking-widest">{s.label}</p>
                  <h3 className="text-3xl font-black text-slate-800 mt-1">{s.val}</h3>
                </div>
              ))}
            </div>

            {/* SYSTEM OVERVIEW (LONG UI FEATURE) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-slate-900 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                <div className="relative z-10">
                   <h3 className="text-2xl font-black text-white">Inventory Flow Analysis</h3>
                   <p className="text-slate-400 font-medium mt-1">Real-time data synchronization active.</p>
                   <div className="mt-12 flex items-end gap-2 h-32">
                      {[30, 60, 45, 90, 70, 85, 40, 95].map((h, i) => (
                        <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-blue-500/20 hover:bg-blue-500 rounded-t-lg transition-all"></div>
                      ))}
                   </div>
                </div>
                <TrendingUp className="absolute -bottom-10 -right-10 text-white/5 w-64 h-64" />
              </div>
              <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
                <h3 className="text-xl font-black text-slate-800 mb-6">Recent Activities</h3>
                <div className="space-y-6">
                  {[1, 2, 3, 4].map(id => (
                    <div key={id} className="flex gap-4 items-start">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-slate-400">#</div>
                      <div>
                        <p className="text-sm font-bold text-slate-700">Stock update for Item #{id}09</p>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">12 Mins Ago</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TABLES FOR OTHER TABS */}
        {activeTab === 'products' && (
          <DataTable 
            title="Product Inventory List"
            headers={['Prod_ID', 'Name', 'Stock_Qty', 'Price', 'Category']}
            data={[
              { id: 'P001', name: 'Laptop Pro', qty: 45, price: '$1200', cat: 'Tech' },
              { id: 'P002', name: 'Wireless Mouse', qty: 120, price: '$25', cat: 'Peripherals' },
              { id: 'P003', name: 'USB-C Cable', qty: 300, price: '$15', cat: 'Cables' },
            ]}
          />
        )}

        {activeTab === 'customers' && (
          <DataTable 
            title="Customer Database"
            headers={['Cust_ID', 'Name', 'Email', 'Phone', 'City']}
            data={[
              { id: 'C101', name: 'Ahmed Khan', mail: 'ahmed@mail.com', ph: '0300-12345', city: 'Karachi' },
              { id: 'C102', name: 'Sara Ali', mail: 'sara@mail.com', ph: '0311-98765', city: 'Lahore' },
            ]}
          />
        )}

        {/* ISI TARAH AAP ORDERS, EMPLOYEES AUR SUPPLIERS KE DATA BHI ADD KAR SAKTE HAIN */}

        <footer className="text-center pt-20 pb-10">
          <p className="text-slate-300 text-[10px] font-black uppercase tracking-[0.5em]">Inventory Management System • Final Year Project</p>
        </footer>
      </main>
    </div>
  );
}