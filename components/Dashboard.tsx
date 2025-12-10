import React from 'react';
import { METRICS, RECENT_TRANSACTIONS, REVENUE_DATA } from '../constants';
import { DollarSign, Users, ShoppingBag, Activity, TrendingUp, TrendingDown, MoreVertical, Search, Bell } from 'lucide-react';

const icons = {
  DollarSign,
  Users,
  ShoppingBag,
  Activity
};

export const Dashboard: React.FC = () => {
  // Simple CSS implementation of a bar chart
  const maxRevenue = Math.max(...REVENUE_DATA.map(d => d.value));

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Geral</h1>
          <p className="text-slate-500 text-sm mt-1">Bem-vindo de volta, aqui está o resumo de hoje.</p>
        </div>
        <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                    type="text" 
                    placeholder="Buscar..." 
                    className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                />
            </div>
            <button className="relative p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                + Novo Relatório
            </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {METRICS.map((metric, idx) => {
          const Icon = icons[metric.iconName];
          return (
            <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-lg ${metric.trend === 'up' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${
                  metric.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {metric.trend === 'up' ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {metric.change}
                </div>
              </div>
              <h3 className="text-slate-500 text-sm font-medium">{metric.label}</h3>
              <p className="text-2xl font-bold text-slate-900 mt-1">{metric.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-900">Receita Mensal</h2>
            <select className="text-sm border-none bg-slate-50 text-slate-600 rounded-lg px-3 py-1 cursor-pointer focus:ring-0">
                <option>Últimos 6 meses</option>
                <option>Este ano</option>
            </select>
          </div>
          
          <div className="h-64 flex items-end justify-between gap-4">
            {REVENUE_DATA.map((data, idx) => (
              <div key={idx} className="flex flex-col items-center flex-1 group">
                 <div className="w-full relative flex-1 flex items-end justify-center">
                    {/* Tooltip */}
                    <div className="absolute -top-10 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        R$ {data.value.toLocaleString()}
                    </div>
                    {/* Bar */}
                    <div 
                        style={{ height: `${(data.value / maxRevenue) * 100}%` }}
                        className="w-full max-w-[40px] bg-blue-500 rounded-t-lg group-hover:bg-blue-600 transition-all duration-300 relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                    </div>
                 </div>
                 <span className="text-xs text-slate-500 mt-3 font-medium">{data.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Activity/List */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-900">Transações Recentes</h2>
            <button className="text-blue-600 text-sm hover:underline">Ver todas</button>
          </div>
          
          <div className="space-y-4">
            {RECENT_TRANSACTIONS.slice(0, 4).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                    <img src={tx.avatar} alt={tx.customer} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                        <p className="text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors">{tx.customer}</p>
                        <p className="text-xs text-slate-500">{tx.date} • {tx.id}</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-sm font-semibold text-slate-900">R$ {tx.amount.toLocaleString()}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                        tx.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                        tx.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                    }`}>
                        {tx.status}
                    </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Another Table Section */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-900">Pedidos em Aberto</h2>
            <div className="flex gap-2">
                <button className="p-2 hover:bg-slate-200 rounded-md text-slate-500"><Search className="w-4 h-4" /></button>
                <button className="p-2 hover:bg-slate-200 rounded-md text-slate-500"><MoreVertical className="w-4 h-4" /></button>
            </div>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 font-medium">
                    <tr>
                        <th className="px-6 py-3">ID Pedido</th>
                        <th className="px-6 py-3">Cliente</th>
                        <th className="px-6 py-3">Data</th>
                        <th className="px-6 py-3">Valor</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3">Ações</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {RECENT_TRANSACTIONS.map((tx) => (
                        <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4 font-medium text-slate-900">{tx.id}</td>
                            <td className="px-6 py-4">
                                <div className="flex flex-col">
                                    <span className="text-slate-900 font-medium">{tx.customer}</span>
                                    <span className="text-slate-500 text-xs">{tx.email}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-slate-600">{tx.date}</td>
                            <td className="px-6 py-4 font-medium text-slate-900">R$ {tx.amount.toLocaleString()}</td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <span className={`w-2 h-2 rounded-full ${
                                        tx.status === 'Completed' ? 'bg-green-500' : 
                                        tx.status === 'Pending' ? 'bg-amber-500' : 'bg-red-500'
                                    }`}></span>
                                    <span className="text-slate-700">{tx.status}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <button className="text-blue-600 hover:text-blue-800 font-medium text-xs">Editar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};