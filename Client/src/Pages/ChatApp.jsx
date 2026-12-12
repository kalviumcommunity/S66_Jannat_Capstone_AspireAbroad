import React, { useEffect, useState, useRef } from 'react';
import io from 'socket.io-client';
import MainNav from '../components/MainNav';
import Footer from '../components/Footer';
import { API_BASE_URL } from '../config/api';
import { CONCIERGE_CONTACT } from '../config/concierge';
import { Send, Crown, ShieldCheck, Sparkles, Phone } from 'lucide-react';

const socket = io(API_BASE_URL);

const quickTopics = [
  'Express Entry PR requirements?',
  'IELTS score for Australia Study?',
  'What documents do I upload?',
  'How much is the consultation fee?',
  'Student accommodation in Canada?',
  'When should I book my flight?',
];

function ChatApp() {
  const [message, setMessage] = useState('');
  const [topic, setTopic] = useState('General Advisory');
  const [chat, setChat] = useState([
    {
      sender: 'Counselor',
      role: 'Royal Visa Concierge',
      message: `Welcome to the AspireAbroad Royal Visa Concierge! I'm an AI agent — I can answer questions on visas, accommodation and flights for Australia, Canada, the UK & USA. For any other topic or any problem, our team is at ${CONCIERGE_CONTACT.phone}.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    socket.on('receive_message', (data) => {
      setChat((prev) => [...prev, data]);
    });
    return () => {
      socket.off('receive_message');
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat]);

  const sendMessage = (customText) => {
    const text = (customText ?? message).trim();
    if (!text) return;
    socket.emit('send_message', {
      sender: 'Applicant',
      topic,
      message: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    if (!customText) setMessage('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <MainNav />

      <main className="flex-grow max-w-5xl w-full mx-auto px-4 sm:px-6 pt-28 pb-16">
        <div className="bg-white rounded-3xl shadow-2xl border border-[#D4AF37]/40 overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Sidebar */}
          <div className="md:col-span-4 royal-gradient text-white p-6 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#F3D97D] text-[11px] font-bold uppercase tracking-widest mb-4">
                <Crown className="w-3.5 h-3.5" /> Live Socket.IO Desk
              </span>
              <h1 className="text-2xl font-bold mb-2">Advisor Concierge</h1>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                AI concierge for visas, accommodation & flights — instant guidance, 24/7.
              </p>

              <p className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] mb-2">
                Select Inquiry Desk
              </p>
              <div className="space-y-2">
                {['General Advisory', 'PR & Express Entry', 'Study & Universities', 'Flights & Accommodation', 'Document Vault'].map(
                  (t) => (
                    <button
                      key={t}
                      onClick={() => setTopic(t)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                        topic === t
                          ? 'royal-gold-gradient text-[#071327] font-bold'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      {t}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-[11px] text-slate-300 space-y-2">
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>AI Concierge Online • Visa, stay & flights only</span>
              </p>
              <a
                href={`tel:${CONCIERGE_CONTACT.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 font-bold text-[#F3D97D] hover:underline"
              >
                <Phone className="w-4 h-4 shrink-0" /> Any problem? Call our team: {CONCIERGE_CONTACT.phone}
              </a>
            </div>
          </div>

          {/* Chat Pane */}
          <div className="md:col-span-8 flex flex-col h-[560px]">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white">
              <div>
                <h2 className="text-lg font-bold text-[#0B1D3A]">{topic}</h2>
                <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Connected via Socket.IO
                </p>
              </div>
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FAF8F5]">
              {chat.map((c, i) => {
                const isCounselor = c.sender === 'Counselor';
                return (
                  <div
                    key={i}
                    className={`flex flex-col ${isCounselor ? 'items-start' : 'items-end'}`}
                  >
                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                        isCounselor
                          ? 'bg-white border border-[#D4AF37]/40 text-slate-800 rounded-bl-sm'
                          : 'royal-gradient text-white rounded-br-sm'
                      }`}
                    >
                      <p className="text-[10px] uppercase tracking-wider font-bold mb-1 text-[#D4AF37]">
                        {isCounselor ? c.role || 'Senior Advisor' : `You • ${c.topic || topic}`}
                      </p>
                      <p className="leading-relaxed whitespace-pre-wrap">{c.message}</p>
                      <p className="text-[10px] opacity-60 mt-1 text-right">{c.time}</p>
                    </div>
                  </div>
                );
              })}
              <div ref={endRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-4 py-2 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto">
              {quickTopics.map((qt, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(qt)}
                  className="shrink-0 text-[11px] px-3 py-1.5 rounded-full bg-amber-50 border border-[#D4AF37]/40 text-[#0B1D3A] font-medium hover:bg-[#D4AF37]/20 transition cursor-pointer"
                >
                  {qt}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-slate-200 flex items-center gap-2.5">
              <input
                type="text"
                value={message}
                placeholder="Write your immigration question..."
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
              <button
                onClick={() => sendMessage()}
                className="px-5 py-3 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm hover:brightness-110 transition flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-4 h-4" /> Send
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ChatApp;
