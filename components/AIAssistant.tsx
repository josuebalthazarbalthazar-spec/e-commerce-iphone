import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { X, Send, Sparkles, Bot, Minimize2, Maximize2 } from 'lucide-react';
import { METRICS, REVENUE_DATA, RECENT_TRANSACTIONS } from '../constants';
import { ChatMessage } from '../types';

export const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Olá! Sou seu Analista de Inteligência de Negócios (BI). Posso ajudar a analisar seus dados de vendas, clientes ou receitas.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<Chat | null>(null);

  useEffect(() => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // Feed the dashboard data to the AI context
        const contextData = {
            metrics: METRICS,
            revenueHistory: REVENUE_DATA,
            recentTransactions: RECENT_TRANSACTIONS
        };

        const systemInstruction = `
        Você é um Analista de BI (Business Intelligence) experiente integrado ao software Nexus ERP.
        
        SEUS DADOS ATUAIS (Contexto):
        ${JSON.stringify(contextData)}
        
        OBJETIVO:
        Ajudar o gestor a entender os números, identificar tendências e responder perguntas sobre o faturamento e clientes.
        
        DIRETRIZES:
        - Responda em Português do Brasil de forma profissional e direta.
        - Use formatação markdown para destacar números (negrito).
        - Se perguntarem sobre "previsão", faça uma estimativa conservadora baseada na tendência dos dados fornecidos.
        - Se perguntarem algo fora do contexto dos dados, diga que não tem acesso a essa informação no momento.
        `;

        chatSessionRef.current = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: systemInstruction,
                temperature: 0.5,
            },
        });
    } catch (error) {
        console.error("Failed to initialize AI:", error);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const handleSendMessage = async () => {
    if (!input.trim() || !chatSessionRef.current) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const result = await chatSessionRef.current.sendMessageStream({ message: userMessage });
      
      let fullResponse = "";
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of result) {
          const text = chunk.text;
          if (text) {
              fullResponse += text;
              setMessages(prev => {
                  const newMessages = [...prev];
                  newMessages[newMessages.length - 1] = { role: 'model', text: fullResponse };
                  return newMessages;
              });
          }
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Erro ao processar sua solicitação. Tente novamente.", isError: true }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center group ${isOpen ? 'hidden' : 'flex'}`}
      >
        <Bot className="w-6 h-6 mr-2" />
        <span className="font-medium pr-1">Nexus AI</span>
      </button>

      {/* Chat Interface */}
      <div className={`fixed bottom-6 right-6 z-50 w-full max-w-[400px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-all duration-500 origin-bottom-right border border-slate-200 ${isOpen ? 'opacity-100 scale-100 h-[600px]' : 'opacity-0 scale-90 h-0 pointer-events-none'}`}>
        
        {/* Header */}
        <div className="bg-slate-900 p-4 flex items-center justify-between text-white border-b border-slate-800">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center mr-3">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm">Nexus AI Analyst</h3>
              <p className="text-xs text-slate-400">Online • Análise em tempo real</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/10 rounded-md transition-colors text-slate-400 hover:text-white">
                <Minimize2 className="w-4 h-4" />
            </button>
            <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-red-500/20 hover:text-red-400 rounded-md transition-colors text-slate-400"
            >
                <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-white text-slate-700 border border-slate-200 rounded-bl-none'
                } ${msg.isError ? 'bg-red-50 border-red-200 text-red-600' : ''}`}
              >
                {msg.text.split('\n').map((line, i) => (
                    <p key={i} className={i > 0 ? 'mt-2' : ''}>{line}</p>
                ))}
              </div>
            </div>
          ))}
          {isTyping && (
             <div className="flex justify-start">
               <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-sm border border-slate-200 flex items-center space-x-1.5">
                 <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                 <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-75"></div>
                 <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-150"></div>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-slate-100">
          <div className="flex items-center bg-slate-100 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 focus-within:bg-white transition-all border border-transparent focus-within:border-blue-200">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ex: Como está o faturamento de Março?"
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-1 outline-none text-slate-800 placeholder-slate-400"
            />
            <button 
              onClick={handleSendMessage}
              disabled={!input.trim() || isTyping}
              className={`p-2 rounded-lg transition-colors ml-2 ${input.trim() ? 'bg-blue-600 text-white hover:bg-blue-700' : 'text-slate-400 bg-slate-200'}`}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <div className="text-center mt-2">
            <p className="text-[10px] text-slate-400">Nexus AI pode cometer erros. Verifique informações importantes.</p>
          </div>
        </div>
      </div>
    </>
  );
};