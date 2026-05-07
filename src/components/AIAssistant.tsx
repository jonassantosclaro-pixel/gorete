import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, X, Send, Instagram, Facebook, MessageCircle, ArrowRight } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'ai';
  content: string;
}

interface AIAssistantProps {
  instagramUrl: string;
  facebookUrl: string;
  whatsappNumber: string;
  logoUrl: string;
}

const SYSTEM_INSTRUCTION = `Você é a assistente virtual do Instituto Educacional Gorete Rezende. 
Seu objetivo é ser útil, educada e elegante. 
Sempre que possível, direcione o cliente para nossas redes sociais ou WhatsApp para um atendimento humano especializado.
Nossas redes:
- Instagram: @institutogoreterezendeoficial
- Facebook: Instituto Gorete Rezende
- WhatsApp: (86) 99948-6289

Responda em português de forma concisa e profissional. Se o usuário perguntar sobre cursos, mencione que temos mais de 100 opções e sugira falar com um consultor no WhatsApp ou ver novidades no Instagram.`;

export function AIAssistant({ instagramUrl, facebookUrl, whatsappNumber, logoUrl }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: 'Olá! Sou a assistente do Instituto Gorete Rezende. Como posso ajudar você hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
            ...messages.map(m => ({ role: m.role === 'ai' ? 'model' : 'user', parts: [{ text: m.content }] })),
            { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      const aiText = response.text || 'Desculpe, tive um problema ao processar sua solicitação. Por favor, tente novamente ou nos chame no WhatsApp.';
      setMessages(prev => [...prev, { role: 'ai', content: aiText }]);
    } catch (error) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, { role: 'ai', content: 'Ocorreu um erro. Que tal conversarmos diretamente pelo WhatsApp?' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-[350px] h-[500px] bg-white rounded-2xl shadow-2xl overflow-hidden border border-brand-border flex flex-col mb-4"
          >
            {/* Header */}
            <div className="bg-brand-navy p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center p-1.5 overflow-hidden border border-brand-gold">
                  <img src={logoUrl} alt="Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm">Assistente Gorete Rezende</h4>
                  <p className="text-[10px] text-brand-gold uppercase tracking-[0.1em] font-bold">Online agora</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-brand-gold transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-brand-bg/30">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    m.role === 'user' 
                      ? 'bg-brand-navy text-white rounded-tr-none' 
                      : 'bg-white border border-brand-border text-brand-navy rounded-tl-none shadow-sm'
                  }`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-brand-border p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                    <span className="w-1.5 h-1.5 bg-brand-taupe rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-brand-taupe rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-brand-taupe rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="p-2 border-t border-brand-border bg-white flex gap-2 overflow-x-auto no-scrollbar">
              <a href={instagramUrl} target="_blank" className="flex-shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-cream text-brand-taupe text-[10px] font-bold uppercase tracking-wider hover:bg-brand-taupe hover:text-white transition-all">
                <Instagram size={12} /> Instagram
              </a>
              <a href={facebookUrl} target="_blank" className="flex-shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-cream text-brand-taupe text-[10px] font-bold uppercase tracking-wider hover:bg-brand-taupe hover:text-white transition-all">
                <Facebook size={12} /> Facebook
              </a>
              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" className="flex-shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-wider hover:bg-green-600 hover:text-white transition-all">
                <MessageCircle size={12} /> WhatsApp
              </a>
            </div>

            {/* Input */}
            <div className="p-4 bg-white">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Digite sua dúvida..."
                  className="w-full pl-4 pr-12 py-3 bg-brand-bg rounded-xl text-sm border border-transparent focus:border-brand-taupe outline-none transition-all"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-brand-navy text-white flex items-center justify-center hover:bg-brand-taupe disabled:opacity-50 transition-all"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-3">
        {/* Instagram Floating Button below AI */}
        <motion.a
          href={instagramUrl}
          target="_blank"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white p-3 rounded-full shadow-xl flex items-center justify-center border-2 border-white"
          aria-label="Instagram"
        >
          <Instagram size={22} />
        </motion.a>

        {/* AI Assistant Button */}
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="bg-brand-navy p-1 rounded-full shadow-xl flex items-center justify-center border-4 border-white relative overflow-hidden w-16 h-16"
          aria-label="AI Assistant"
        >
          <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden p-1">
             <img src={logoUrl} alt="AI" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
          {!isOpen && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-brand-gold"></span>
            </span>
          )}
        </motion.button>
      </div>
    </div>
  );
}
