import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, X, Send, Sparkles, ArrowRight, Crown, Phone } from 'lucide-react';
import { apiUrl } from '../config/api';
import { CONCIERGE_CONTACT, offTopicText } from '../config/concierge';

const quickPrompts = [
  'Best pathway for Canada PR?',
  'IELTS score for Australia Study?',
  'Student accommodation in Canada?',
  'Flights for students to the UK?',
  'How to track my visa status?',
  'Book a consultation call',
];

const FALLBACK_TOPIC_WORDS = [
  'visa', 'immigrat', 'study', 'student', 'ielts', 'pte', 'toefl', 'exam', 'track', 'status',
  'dashboard', 'book', 'appointment', 'consult', 'document', 'passport', 'upload', 'fee', 'cost',
  'canada', 'australia', 'flight', 'airport', 'accommodation', 'housing', 'hostel',
  'rent', 'travel', 'universit', 'college', 'settle', 'live abroad', 'move abroad',
];

const getFallbackAnswer = (query) => {
  const q = query.toLowerCase();
  const onTopic =
    FALLBACK_TOPIC_WORDS.some((w) => q.includes(w)) || /\b(pr|uk|usa)\b/.test(q);
  if (!onTopic) return { text: offTopicText(), onTopic: false };
  if (q.includes('flight') || q.includes('airport')) {
    return {
      text: 'For flights, book refundable tickets only after your visa is approved, keep baggage room for study essentials, and carry your passport, visa letter and accommodation proof in hand luggage. Need help planning your route? Call our team at ' + CONCIERGE_CONTACT.phone + '.',
      onTopic: true,
    };
  }
  if (q.includes('accommodation') || q.includes('housing') || q.includes('hostel') || q.includes('rent')) {
    return {
      text: 'For accommodation abroad, arrange university dorms or verified student housing before you fly and keep 1–2 months of rent/deposit ready. Visit the Accommodation Concierge on /assistance or call ' + CONCIERGE_CONTACT.phone + '.',
      ctaLabel: 'Accommodation Concierge',
      ctaPath: '/assistance',
      onTopic: true,
    };
  }
  if (q.includes('canada') || q.includes('crs') || q.includes('pr')) {
    return {
      text: 'Canada Express Entry (FSW) and PNP are top PR routes. Try our interactive CRS Calculator on the Home page to estimate your score, or explore Canada PR pathways!',
      ctaLabel: 'Explore Canada PR',
      ctaPath: '/Canada/PR-Canada',
      onTopic: true,
    };
  }
  if (q.includes('ielts') || q.includes('pte') || q.includes('toefl') || q.includes('exam') || q.includes('study')) {
    return {
      text: 'Most top universities in Australia, Canada, UK & USA require IELTS 6.5 (or PTE 58+). Practice with our scored Mock Tests in the Exam Prep Studio!',
      ctaLabel: 'Open Exam Studio',
      ctaPath: '/preparation',
      onTopic: true,
    };
  }
  if (q.includes('track') || q.includes('status') || q.includes('dashboard')) {
    return {
      text: 'Your 9-stage live Visa Tracker displays document verification, payments, interviews, and approvals in real time.',
      ctaLabel: 'Open Visa Tracker',
      ctaPath: '/dashboard',
      onTopic: true,
    };
  }
  if (q.includes('book') || q.includes('appointment') || q.includes('consult')) {
    return {
      text: 'Book a 1-on-1 session via Google Meet, Microsoft Teams, or In-Person with our certified advisors in 4 simple steps.',
      ctaLabel: 'Book Consultation',
      ctaPath: '/appointment',
      onTopic: true,
    };
  }
  return {
    text: 'I can help with Study, Work, Tourist or PR visas for Australia, Canada, UK & USA — plus accommodation and flights for your journey. What would you like to know?',
    ctaLabel: 'Open Live Chat',
    ctaPath: '/chat',
    onTopic: true,
  };
};

const getCtaForQuery = (query, onTopic) => {
  if (onTopic === false) {
    return { ctaLabel: 'Book a Consultation', ctaPath: '/appointment' };
  }
  const q = query.toLowerCase();
  if (q.includes('accommodation') || q.includes('housing')) {
    return { ctaLabel: 'Accommodation Concierge', ctaPath: '/assistance' };
  }
  if (q.includes('track') || q.includes('status') || q.includes('dashboard')) {
    return { ctaLabel: 'Open Visa Tracker', ctaPath: '/dashboard' };
  }
  if (q.includes('ielts') || q.includes('pte') || q.includes('toefl') || q.includes('exam')) {
    return { ctaLabel: 'Open Exam Studio', ctaPath: '/preparation' };
  }
  if (q.includes('book') || q.includes('appointment') || q.includes('consult')) {
    return { ctaLabel: 'Book Consultation', ctaPath: '/appointment' };
  }
  if (q.includes('canada') && q.includes('pr')) {
    return { ctaLabel: 'Explore Canada PR', ctaPath: '/Canada/PR-Canada' };
  }
  return {};
};

const RoyalConciergeWidget = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Welcome to the AspireAbroad Royal Visa Concierge. I’m an AI agent for visa, accommodation and flight questions for Australia, Canada, the UK & USA — how can I help your journey today?',
    },
  ]);
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading, open]);

  const sendQuery = async (text) => {
    const clean = text.trim();
    if (!clean || loading) return;
    const history = messages
      .slice(-10)
      .map((m) => ({ sender: m.sender, role: m.sender === 'bot' ? 'model' : 'user', text: m.text }));
    setMessages((prev) => [...prev, { sender: 'user', text: clean }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch(apiUrl('/concierge/chat'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: clean, history }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.answer) throw new Error(data.message || 'Concierge unavailable');
      const onTopic = data.onTopic !== false;
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: data.answer,
          onTopic,
          contact: data.contact || CONCIERGE_CONTACT,
          ...getCtaForQuery(clean, onTopic),
        },
      ]);
    } catch {
      const fallback = getFallbackAnswer(clean);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: fallback.text,
          onTopic: fallback.onTopic,
          contact: CONCIERGE_CONTACT,
          ctaLabel: fallback.ctaLabel || getCtaForQuery(clean, fallback.onTopic).ctaLabel,
          ctaPath: fallback.ctaPath || getCtaForQuery(clean, fallback.onTopic).ctaPath,
        },
      ]);
    } finally {
      setLoading(false);
    }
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
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> AI • Visa, Accommodation & Flights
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
          <div ref={scrollRef} className="p-3.5 h-64 overflow-y-auto bg-[#FAF8F5] space-y-3">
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
                  <p className="whitespace-pre-wrap">{m.text}</p>
                  {m.onTopic === false && (
                    <a
                      href={`tel:${(m.contact?.phone || CONCIERGE_CONTACT.phone).replace(/\s+/g, '')}`}
                      className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#9E1B24] hover:text-[#0B1D3A]"
                    >
                      <Phone className="w-3.5 h-3.5" /> Call AspireAbroad team: {m.contact?.phone || CONCIERGE_CONTACT.phone}
                    </a>
                  )}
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
            {loading && (
              <div className="flex items-start">
                <div className="max-w-[85%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs shadow-sm bg-white border border-[#D4AF37]/30 text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" /> Concierge is thinking…
                  </span>
                </div>
              </div>
            )}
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
              disabled={loading}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendQuery(input)}
              placeholder="Ask about visas, accommodation, flights..."
              className="flex-1 text-xs px-3 py-2 rounded-xl bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] disabled:opacity-60"
            />
            <button
              onClick={() => sendQuery(input)}
              disabled={loading || !input.trim()}
              className="p-2 rounded-xl royal-gradient text-[#D4AF37] hover:brightness-110 transition cursor-pointer disabled:opacity-50"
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
