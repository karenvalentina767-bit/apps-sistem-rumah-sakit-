import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus, Activity, Clock, CheckCircle, Users, TrendingUp } from 'lucide-react';
import { Metric } from '../types';

interface StatsCardProps {
  metric: Metric;
}

// Explicit mapping to prevent runtime errors with dynamic imports
const iconMap: Record<string, React.ElementType> = {
  'Activity': Activity,
  'Clock': Clock,
  'CheckCircle': CheckCircle,
  'Users': Users,
  'TrendingUp': TrendingUp
};

export const StatsCard: React.FC<StatsCardProps> = ({ metric }) => {
  const IconComponent = iconMap[metric.iconName] || Activity;

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-teal-50 rounded-xl text-teal-600">
          <IconComponent className="w-6 h-6" />
        </div>
        {metric.change && (
          <div className={`flex items-center space-x-1 text-xs font-semibold px-2 py-1 rounded-full ${
            metric.trend === 'up' ? 'bg-green-100 text-green-700' : 
            metric.trend === 'down' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
          }`}>
            {metric.trend === 'up' && <ArrowUpRight className="w-3 h-3" />}
            {metric.trend === 'down' && <ArrowDownRight className="w-3 h-3" />}
            {metric.trend === 'neutral' && <Minus className="w-3 h-3" />}
            <span>{metric.change}</span>
          </div>
        )}
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium">{metric.label}</p>
        <h3 className="text-2xl font-bold text-slate-900 mt-1">{metric.value}</h3>
      </div>
    </div>
  );
};