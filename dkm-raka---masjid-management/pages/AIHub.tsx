
import React, { useState, useRef } from 'react';
import { Send, Image as ImageIcon, Sparkles, BrainCircuit, Loader2 } from 'lucide-react';
import { askGemini, analyzeImage } from '../geminiService';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  isThinking?: boolean;
}

const AIHub: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [useThinking, setUseThinking] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = async () => {
    if (!input.trim() && !selectedImage) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      let response = '';
      if (selectedImage) {
        response = await analyzeImage(selectedImage, input || "Apa yang ada di gambar ini dalam konteks manajemen masjid?");
        setSelectedImage(null);
      } else {
        response = await askGemini(input, useThinking);
      }
      
      setMessages(prev => [...prev, { role: 'assistant', content: response, isThinking: useThinking }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Maaf, terjadi kesalahan teknis." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b bg-emerald-600 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-xl">
            <Sparkles size={24} />
          </div>
          <div>
            <h2 className="font-bold text-lg">Asisten RAKA</h2>
            <p className="text-emerald-100 text-xs">AI-Powered Mosque Management Assistant</p>
          </div>
        </div>
        <button 
          onClick={() => setUseThinking(!useThinking)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
            useThinking ? 'bg-white text-emerald-600' : 'bg-emerald-700 text-emerald-100'
          }`}
        >
          <BrainCircuit size={16} />
          {useThinking ? 'Thinking Mode Active' : 'Normal Mode'}
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
            <Sparkles size={48} className="text-emerald-600" />
            <div>
              <p className="font-bold text-slate-800">Bagaimana saya bisa membantu hari ini?</p>
              <p className="text-sm text-slate-500">Tanyakan tentang keuangan, jadwal, atau analisis aset.</p>
            </div>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-emerald-600 text-white rounded-tr-none' 
                : 'bg-slate-100 text-slate-800 rounded-tl-none'
            }`}>
              {msg.isThinking && (
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold opacity-60 mb-2">
                  <BrainCircuit size={12} />
                  Thought Processed
                </div>
              )}
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
              <Loader2 className="animate-spin text-emerald-600" size={16} />
              <span className="text-xs font-medium text-slate-500">RAKA sedang {useThinking ? 'berpikir keras' : 'mengetik'}...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 border-t bg-slate-50 space-y-4">
        {selectedImage && (
          <div className="relative inline-block">
            <img src={selectedImage} alt="Preview" className="h-20 w-20 object-cover rounded-xl border-2 border-emerald-500" />
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
            >
              <X size={12} />
            </button>
          </div>
        )}
        <div className="flex items-center gap-3">
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            onChange={handleImageUpload} 
            accept="image/*"
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="p-3 text-slate-400 hover:text-emerald-600 transition-colors bg-white border border-slate-200 rounded-xl shadow-sm"
          >
            <ImageIcon size={20} />
          </button>
          <div className="flex-1 relative">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ketik pertanyaan atau tugas..."
              className="w-full pl-4 pr-12 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || (!input.trim() && !selectedImage)}
              className="absolute right-2 top-1.5 p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIHub;

const X = ({ size, className }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);
