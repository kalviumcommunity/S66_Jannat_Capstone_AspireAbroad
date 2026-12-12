import React, { useEffect, useState, useMemo } from 'react';
import Footer from '../components/Footer';
import MainNav from '../components/MainNav';
import { apiUrl } from '../config/api';
import { Newspaper, Search, Calendar, ExternalLink, X, Plane, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const VisaBlog = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [countryFilter, setCountryFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(apiUrl('/blog'));
        const json = await res.json();
        setData(Array.isArray(json) ? json : []);
      } catch (err) {
        console.error('Error fetching blog:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filtered = useMemo(() => {
    return data.filter((item) => {
      const matchesCountry =
        countryFilter === 'All' ||
        (item.country || 'Global').toLowerCase() === countryFilter.toLowerCase();
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        (item.title || '').toLowerCase().includes(q) ||
        (item.para || '').toLowerCase().includes(q) ||
        (item.category || '').toLowerCase().includes(q);
      return matchesCountry && matchesSearch;
    });
  }, [data, countryFilter, search]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <MainNav />

      {/* Royal Header */}
      <section className="royal-gradient pt-32 pb-16 px-4 sm:px-6 text-center text-white border-b border-[#D4AF37]/30">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#F3D97D] text-xs font-bold uppercase tracking-widest mb-3">
          <Newspaper className="w-3.5 h-3.5" /> Sovereign Policy Intelligence
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold">Immigration News & Briefings</h1>
        <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
          Stay ahead of Express Entry draws, Skilled Worker rules, and global student visa reforms.
        </p>
      </section>

      {/* Filter Bar */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl p-4 border border-[#D4AF37]/40 shadow-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search briefings by keyword, policy, or exam..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {['All', 'Canada', 'Australia', 'UK', 'USA', 'Global'].map((c) => (
              <button
                key={c}
                onClick={() => setCountryFilter(c)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  countryFilter === c
                    ? 'royal-gradient text-[#F3D97D]'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Articles */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 py-12">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Plane className="w-10 h-10 text-[#0B1D3A] animate-bounce mb-2" />
            <p className="text-sm text-slate-600">Loading policy briefings...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 max-w-md mx-auto">
            <p className="text-slate-600 text-sm">No policy briefings matched your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item, idx) => (
              <article
                key={item._id || idx}
                className="bg-white rounded-3xl border border-[#D4AF37]/30 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
              >
                <div className="relative h-52 bg-[#071327]">
                  <img
                    src={item.image}
                    alt={item.title || 'Visa News'}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#071327]/85 border border-[#D4AF37]/50 text-[#F3D97D] text-[11px] font-bold">
                    {item.country || 'Global'} • {item.category || 'Update'}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-[#0B1D3A] leading-snug mb-2">
                      {item.title || 'Global Immigration Policy Update'}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {item.para}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {item.date ? new Date(item.date).toLocaleDateString() : 'Recent'}
                    </span>
                    <button
                      onClick={() => setSelectedArticle(item)}
                      className="text-xs font-bold text-[#9E1B24] hover:text-[#0B1D3A] flex items-center gap-1 cursor-pointer"
                    >
                      Read Briefing <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Briefing Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden border border-[#D4AF37]/50 shadow-2xl">
            <div className="relative h-56 bg-[#071327]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071327] via-transparent to-transparent" />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/55 text-white hover:bg-black/80 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#F3D97D]">
                  {selectedArticle.country || 'Global'} • {selectedArticle.category || 'Policy Briefing'}
                </span>
                <h3 className="text-2xl font-bold mt-1">{selectedArticle.title}</h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <p className="text-sm font-semibold text-[#0B1D3A]">{selectedArticle.para}</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedArticle.content || selectedArticle.para}
              </p>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                {selectedArticle.link?.startsWith('/') ? (
                  <Link
                    to={selectedArticle.link}
                    onClick={() => setSelectedArticle(null)}
                    className="px-5 py-2.5 rounded-xl royal-gradient text-[#F3D97D] font-bold text-xs flex items-center gap-1.5"
                  >
                    Open Related Tool <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <a
                    href={selectedArticle.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl royal-gradient text-[#F3D97D] font-bold text-xs flex items-center gap-1.5"
                  >
                    Official Government Source <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default VisaBlog;
