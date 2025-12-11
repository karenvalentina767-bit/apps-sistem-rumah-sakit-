import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatInterface } from './components/ChatInterface';
import { Dashboard } from './components/Dashboard';
import { Tab } from './types';
import { Menu, X, Bell } from 'lucide-react';
import { initializeChat } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    // Pre-load chat service on mount
    initializeChat();
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.DASHBOARD:
        return <Dashboard />;
      case Tab.CHAT:
        return <ChatInterface />;
      case Tab.REGISTRATION:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center p-8 bg-white rounded-2xl border border-dashed border-slate-300">
            <div className="bg-teal-50 p-4 rounded-full mb-4">
               <svg className="w-10 h-10 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Modul Registrasi EMR</h2>
            <p className="text-slate-500 max-w-md">
              Gunakan "Koordinator AI" untuk melakukan pra-registrasi cepat, atau akses formulir manual lengkap di sini untuk staf administrasi.
            </p>
          </div>
        );
      case Tab.FINANCE:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center p-8 bg-white rounded-2xl border border-dashed border-slate-300">
             <div className="bg-blue-50 p-4 rounded-full mb-4">
               <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 36v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Laporan Keuangan BLU</h2>
            <p className="text-slate-500 max-w-md">
              Modul ini menampilkan Neraca, Laporan Aktivitas, dan Arus Kas sesuai standar KMK No. 1981/2010. Data terintegrasi langsung dengan aktivitas klinis.
            </p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar Container */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 transform transition-transform duration-300 md:relative md:transform-none ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
         <Sidebar activeTab={activeTab} setActiveTab={(tab) => {
           setActiveTab(tab);
           setIsSidebarOpen(false);
         }} />
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10">
          <button 
            className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center space-x-2 md:hidden">
             <span className="font-bold text-slate-800">Smart Hospital</span>
          </div>

          <div className="flex-1 hidden md:flex items-center ml-6">
            <h2 className="text-lg font-semibold text-slate-800">
              {activeTab === Tab.DASHBOARD && 'Dashboard Operasional'}
              {activeTab === Tab.CHAT && 'Koordinator AI Virtual'}
              {activeTab === Tab.REGISTRATION && 'Registrasi Pasien'}
              {activeTab === Tab.FINANCE && 'Sistem Keuangan BLU'}
            </h2>
          </div>

          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="h-8 w-8 rounded-full bg-teal-100 border border-teal-200 flex items-center justify-center text-teal-700 font-bold text-sm">
              AD
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50 relative">
           <div className="max-w-7xl mx-auto h-full">
              {renderContent()}
           </div>
        </main>
      </div>
    </div>
  );
};

export default App;