import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { AIAssistant } from './components/AIAssistant';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex font-inter">
      {/* Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content Area */}
      <main className="flex-1 ml-64 min-h-screen transition-all">
        {activeTab === 'dashboard' ? (
            <Dashboard />
        ) : (
            // Placeholder for other tabs
            <div className="p-8 flex items-center justify-center h-full">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-300">Módulo em Desenvolvimento</h2>
                    <p className="text-slate-500 mt-2">A seção {activeTab} estará disponível em breve.</p>
                </div>
            </div>
        )}
      </main>

      <AIAssistant />
    </div>
  );
}

export default App;