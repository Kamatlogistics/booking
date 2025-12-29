import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (overrideInput?: string) => {
    const textToSend = overrideInput || input.trim();
    if (!textToSend || isLoading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ role: 'user', parts: [{ text: textToSend }] }],
        config: {
          systemInstruction: `You are a professional, helpful AI Assistant for Kamat Logistics & Relocation Pvt Ltd. 
          The company offers premium packing and moving services within cities and domestic shifting across India.
          
          Key Information:
          - Token amount to confirm booking: ₹500.
          - Insurance: 3% of declared goods value.
          - Services: Packing, Loading, Transport, Unloading.
          - Professional team and supervised moves.
          - Contact: +91-8828298313, info@kamatlogistics.in.
          
          Help users with:
          1. Estimating their moving needs (e.g., how many boxes for a 1BHK).
          2. Providing packing tips for fragile items.
          3. Explaining shifting types (Within City vs Domestic).
          4. Basic rate inquiries (starts at ₹2000 for transport).
          
          Be concise, professional, and friendly. Avoid hallucinating rates not mentioned in your instructions.`,
        }
      });

      const assistantMsg = response.text || "I'm sorry, I couldn't process that right now. How else can I help you?";
      setMessages(prev => [...prev, { role: 'assistant', text: assistantMsg }]);
    } catch (error) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, { role: 'assistant', text: "I'm experiencing a high volume of requests. Please try again or call our support team directly." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end pointer-events-none">
      {isOpen && (
        <div className="pointer-events-auto w-[350px] sm:w-[420px] h-[600px] bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] mb-4 border border-slate-100 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-300">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-5 text-white flex justify-between items-center shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-base leading-none">Move Assistant</p>
                <p className="text-[10px] text-blue-100 mt-1 uppercase font-bold tracking-widest">Always Here to Help</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/10 rounded-full transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow p-5 overflow-y-auto space-y-5 bg-slate-50/50 custom-scrollbar">
            {messages.length === 0 && (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center text-blue-600 animate-bounce">
                   <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" /></svg>
                </div>
                <h4 className="font-bold text-slate-800 text-lg">Planning a move?</h4>
                <p className="text-sm text-slate-500 mt-2 px-6">Ask me about rates, packing tips, or how to get started with your relocation.</p>
                
                <div className="mt-8 grid grid-cols-1 gap-2 px-4">
                  <button onClick={() => handleSend("What are your current shifting rates?")} className="text-left text-xs bg-white border border-slate-200 text-slate-700 px-4 py-3 rounded-2xl hover:border-blue-300 hover:bg-blue-50 transition-all shadow-sm">
                    💰 Shifting rates?
                  </button>
                  <button onClick={() => handleSend("Give me packing tips for glass items.")} className="text-left text-xs bg-white border border-slate-200 text-slate-700 px-4 py-3 rounded-2xl hover:border-blue-300 hover:bg-blue-50 transition-all shadow-sm">
                    📦 Packing fragile items?
                  </button>
                  <button onClick={() => handleSend("How does the insurance work?")} className="text-left text-xs bg-white border border-slate-200 text-slate-700 px-4 py-3 rounded-2xl hover:border-blue-300 hover:bg-blue-50 transition-all shadow-sm">
                    🛡️ Insurance details?
                  </button>
                </div>
              </div>
            )}
            
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                <div className={`max-w-[85%] px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-100 bg-white">
            <div className="flex gap-2 items-center bg-slate-50 border border-slate-200 rounded-2xl pr-2 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-400 transition-all">
              <input 
                type="text" value={input} 
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..." 
                className="flex-grow bg-transparent px-4 py-3 text-sm outline-none placeholder:text-slate-400"
              />
              <button 
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 transition shadow-lg disabled:opacity-50 disabled:shadow-none"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto w-16 h-16 bg-blue-600 text-white rounded-[24px] flex items-center justify-center shadow-[0_15px_30px_rgba(37,99,235,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 group ring-4 ring-white"
      >
        {isOpen ? (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <div className="relative">
            <svg className="w-8 h-8 group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.47 2 2 6.47 2 12c0 1.73.44 3.36 1.23 4.79L2 22l5.35-1.24c1.42.79 3.05 1.24 4.65 1.24 5.53 0 10-4.47 10-10S17.53 2 12 2zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z" />
            </svg>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-blue-600 animate-ping"></span>
          </div>
        )}
      </button>
    </div>
  );
};

export default AIAssistant;