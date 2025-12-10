import React from 'react';
import { LayoutDashboard, Users, ShoppingCart, BarChart3, Settings, HelpCircle, LogOut, Package } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'customers', label: 'Clientes', icon: Users },
    { id: 'sales', label: 'Vendas', icon: ShoppingCart },
    { id: 'products', label: 'Produtos', icon: Package },
    { id: 'analytics', label: 'Relatórios', icon: BarChart3 },
  ];

  const bottomItems = [
    { id: 'settings', label: 'Configurações', icon: Settings },
    { id: 'help', label: 'Ajuda', icon: HelpCircle },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-slate-900 text-slate-300 flex flex-col z-30 transition-all duration-300">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
          <span className="text-white font-bold text-lg">N</span>
        </div>
        <span className="text-white font-semibold text-xl tracking-tight">Nexus ERP</span>
      </div>

      {/* Main Menu */}
      <div className="flex-1 py-6 space-y-1 overflow-y-auto">
        <div className="px-6 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Menu Principal</div>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center px-6 py-3 transition-colors duration-200 border-l-4 ${
              activeTab === item.id 
                ? 'bg-slate-800 text-white border-blue-500' 
                : 'border-transparent hover:bg-slate-800/50 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5 mr-3" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}

        <div className="mt-8 px-6 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Sistema</div>
        {bottomItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center px-6 py-3 transition-colors duration-200 border-l-4 ${
              activeTab === item.id 
                ? 'bg-slate-800 text-white border-blue-500' 
                : 'border-transparent hover:bg-slate-800/50 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5 mr-3" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 cursor-pointer transition-colors">
            <img src="https://i.pravatar.cc/150?u=admin" alt="Admin" className="w-10 h-10 rounded-full bg-slate-700" />
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">Admin User</p>
                <p className="text-xs text-slate-500 truncate">admin@nexus.com</p>
            </div>
            <LogOut className="w-4 h-4 text-slate-500" />
        </div>
      </div>
    </aside>
  );
};