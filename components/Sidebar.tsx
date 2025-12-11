import React from 'react';
import { LayoutDashboard, MessageSquare, Users, CreditCard, Activity, Settings, LogOut } from 'lucide-react';
import { Tab } from '../types';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: Tab.DASHBOARD, label: 'Dashboard Ops', icon: LayoutDashboard },
    { id: Tab.CHAT, label: 'Koordinator AI', icon: MessageSquare },
    { id: Tab.REGISTRATION, label: 'Data Pasien', icon: Users },
    { id: Tab.FINANCE, label: 'Keuangan & BLU', icon: CreditCard },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 z-10 border-r border-slate-700">
      <div className="p-6 flex items-center space-x-3">
        <div className="bg-teal-500 p-2 rounded-lg">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">Smart Hospital</h1>
          <p className="text-xs text-slate-400">Integrated SIMRS</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-teal-600 text-white shadow-lg shadow-teal-900/50' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="flex items-center space-x-3 text-slate-400 hover:text-white px-4 py-2 w-full transition-colors">
          <Settings className="w-5 h-5" />
          <span className="text-sm">Pengaturan Sistem</span>
        </button>
        <button className="flex items-center space-x-3 text-red-400 hover:text-red-300 px-4 py-2 w-full mt-2 transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="text-sm">Keluar</span>
        </button>
      </div>
    </aside>
  );
};