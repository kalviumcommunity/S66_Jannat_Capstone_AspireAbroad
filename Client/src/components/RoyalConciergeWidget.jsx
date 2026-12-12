import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, X, Send, Sparkles, ArrowRight, Crown } from 'lucide-react';

const quickPrompts = [
  'Best pathway for Canada PR?',
  'IELTS score for Australia Study?',
  'How to track my visa status?',
  'Book a consultation call',
];

const getInstantAnswer = (query) => {
  const q = query.toLowerCase();
  if (q.includes('canada') || q.includes('crs') || q.includes('pr')) {
    return {
      text: 'Canada Express Entry (FSW) and PNP are top PR routes. Try our interactive CRS Calculator on the Home page to estimate your score, or explore Canada PR pathways!',
      ctaLabel: 'Explore Canada PR',
      ctaPath: '/Canada/PR-Canada',
    };
  }
  if (q.includes('ielts') || q.includes('pte') || q.includes('toefl') || q.includes('exam') || q.includes('study')) {
    return {
      text: 'Most top universities in Australia, Canada, UK & USA require IELTS 6.5 (or PTE 58+). Practice with our scored Mock Tests in the Exam Prep Studio!',
      ctaLabel: 'Open Exam Studio',
      ctaPath: '/preparation',
    };
  }
  if (q.includes('track') || q.includes('status') || q.includes('dashboard')) {
    return {
      text: 'Your 9-stage live Visa Tracker displays document verification, payments, interviews, and approvals in real time.',
      ctaLabel: 'Open Visa Tracker',
      ctaPath: '/dashboard',
    };
  }
  if (q.includes('book') || q.includes('appointment') || q.includes('consult')) {
    return {
      text: 'Book a 1-on-1 session via Google Meet, Microsoft Teams, or In-Person with our certified advisors in 4 simple steps.',
      ctaLabel: 'Book Consultation',
      ctaPath: '/appointment',
    };
  }
  return {
    text: 'Our Royal Concierge team is online! You can ask about Study, Work, Tourist, or PR visas across Australia, Canada, UK & USA, or start a live Socket.IO chat.',
    ctaLabel: 'Open Live Chat',
    ctaPath: '/chat',
  };
};

const RoyalConciergeWidget = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Welcome to AspireAbroad Royal Concierge. How can I assist your global visa journey today?',
    },
  ]);
  const navigate = useNavigate();

  const sendQuery = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = getInstantAnswer(clean);
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: clean },
      { sender: 'bot', text: reply.text, ctaLabel: reply.ctaLabel, ctaPath: reply.ctaPath },
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl overflow-hidden shadow-2xl border border-[#D4AF37]/50 bg-white flex flex-col">
          {/* Header */}
          <div className="royal-gradient px-4 py-3.5 flex items-center justify-between border-b border-[#D4AF37]/30">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full royal-gold-gradient flex items-center justify-center text-[#071327]">
                <Crown className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white leading-tight">Royal Visa Concierge</h4>
                <p className="text-[11px] text-[#F3D97D] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Instant Guidance
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-white p-1 cursor-pointer"
              aria-label="Close concierge"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="p-3.5 h-64 overflow-y-auto bg-[#FAF8F5] space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                    m.sender === 'user'
                      ? 'bg-[#0B1D3A] text-white rounded-br-sm'
                      : 'bg-white border border-[#D4AF37]/30 text-slate-800 rounded-bl-sm'
                  }`}
                >
                  <p>{m.text}</p>
                  {m.ctaLabel && (
                    <button
                      onClick={() => {
                        setOpen(false);
                        navigate(m.ctaPath);
                      }}
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#9E1B24] hover:text-[#0B1D3A] cursor-pointer"
                    >
                      {m.ctaLabel} <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick prompts */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto">
            {quickPrompts.map((qp, i) => (
              <button
                key={i}
                onClick={() => sendQuery(qp)}
                className="shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-amber-50 border border-[#D4AF37]/40 text-[#0B1D3A] hover:bg-[#D4AF37]/20 transition cursor-pointer"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendQuery(input)}
              placeholder="Ask about visas, IELTS, PR..."
              className="flex-1 text-xs px-3 py-2 rounded-xl bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
            <button
              onClick={() => sendQuery(input)}
              className="p-2 rounded-xl royal-gradient text-[#D4AF37] hover:brightness-110 transition cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2.5 px-4 py-3 rounded-full royal-gradient text-white shadow-2xl border border-[#D4AF37]/60 hover:scale-105 transition cursor-pointer"
      >
        <span className="w-7 h-7 rounded-full royal-gold-gradient flex items-center justify-center text-[#071327]">
          <Sparkles className="w-4 h-4" />
        </span>
        <span className="text-xs sm:text-sm font-bold tracking-wide text-[#F3D97D] hidden sm:inline">
          Visa Concierge
        </span>
        <MessageSquare className="w-4 h-4 text-[#D4AF37] sm:hidden" />
      </button>
    </div>
  );
};

export default RoyalConciergeWidget;
