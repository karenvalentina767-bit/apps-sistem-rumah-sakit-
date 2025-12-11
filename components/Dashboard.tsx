import React from 'react';
import { StatsCard } from './StatsCard';
import { Metric } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const dataEfficiency = [
  { name: 'Jan', billingTime: 14, efficiency: 65 },
  { name: 'Feb', billingTime: 12, efficiency: 70 },
  { name: 'Mar', billingTime: 8, efficiency: 78 },
  { name: 'Apr', billingTime: 5, efficiency: 85 },
  { name: 'May', billingTime: 3.5, efficiency: 92 },
  { name: 'Jun', billingTime: 3, efficiency: 95 },
];

const patientData = [
  { name: 'Mon', patients: 120 },
  { name: 'Tue', patients: 145 },
  { name: 'Wed', patients: 132 },
  { name: 'Thu', patients: 156 },
  { name: 'Fri', patients: 189 },
  { name: 'Sat', patients: 98 },
  { name: 'Sun', patients: 85 },
];

export const Dashboard: React.FC = () => {
  const metrics: Metric[] = [
    { label: 'Waktu Billing Rata-rata', value: '3 Menit', change: '-80% vs 2023', trend: 'down', iconName: 'Clock' },
    { label: 'Tingkat Akurasi Data', value: '99.5%', change: '+4.5%', trend: 'up', iconName: 'CheckCircle' },
    { label: 'Kunjungan Pasien Hari Ini', value: '1,245', change: '+12%', trend: 'up', iconName: 'Users' },
    { label: 'Pendapatan BLU (Bulan Ini)', value: 'Rp 4.2M', change: 'Sesuai Target', trend: 'neutral', iconName: 'TrendingUp' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, idx) => (
          <StatsCard key={idx} metric={metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Efficiency Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-800">Efisiensi SIMRS</h3>
            <p className="text-sm text-slate-500">Penurunan waktu pemrosesan billing (Menit)</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dataEfficiency}>
                <defs>
                  <linearGradient id="colorBilling" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#0f172a' }}
                />
                <Area type="monotone" dataKey="billingTime" stroke="#0d9488" strokeWidth={3} fillOpacity={1} fill="url(#colorBilling)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Patient Flow Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-800">Arus Pasien Mingguan</h3>
            <p className="text-sm text-slate-500">Total registrasi per hari</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={patientData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
                <Bar dataKey="patients" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-teal-900 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <h2 className="text-2xl font-bold mb-2">Integrasi Akuntansi BLU & AI</h2>
          <p className="text-teal-200 text-sm leading-relaxed mb-6">
            Sistem ini secara otomatis menyinkronkan data pendaftaran pasien dengan modul penagihan, memastikan kepatuhan terhadap standar akrual (KMK No. 1981/2010) dan meminimalkan kesalahan pencatatan aset.
          </p>
          <button className="bg-white text-teal-900 px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-teal-50 transition-colors">
            Lihat Laporan Keuangan
          </button>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute right-0 top-0 w-64 h-64 bg-teal-800/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-teal-500/20 rounded-full blur-2xl translate-y-1/4 -translate-x-1/4"></div>
      </div>
    </div>
  );
};