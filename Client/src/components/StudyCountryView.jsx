import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import CountryNav from './CountryNav';
import Footer from './Footer';
import { apiUrl, getAuthHeaders } from '../config/api';
import Ausbac from '../assets/AustraliaBackground.webp';
import Canbac from '../assets/CanadaBackground.webp';
import UKbac from '../assets/UKBackground.webp';
import USAbac from '../assets/USABackground.webp';
import {
  Search,
  MapPin,
  Award,
  GraduationCap,
  Bookmark,
  BookmarkCheck,
  ArrowRight,
  X,
  Plane,
  BookOpen,
  Lock,
} from 'lucide-react';

const isLoggedInStudent = () =>
  Boolean(localStorage.getItem('Token') && localStorage.getItem('userID'));
import { ToastContainer, toast } from 'react-toastify';

const backgrounds = {
  Australia: Ausbac,
  Canada: Canbac,
  UK: UKbac,
  USA: USAbac,
};

const StudyCountryView = ({ defaultCountry }) => {
  const { country: paramCountry } = useParams();
  const country = paramCountry || defaultCountry;
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn] = useState(isLoggedInStudent);

  const [selectedLevel, setSelectedLevel] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [allColleges, setAllColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCollege, setActiveCollege] = useState(null);
  const [shortlisted, setShortlisted] = useState(() => {
    if (!isLoggedInStudent()) return [];
    try {
      return JSON.parse(localStorage.getItem('shortlistedColleges') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [country]);

  useEffect(() => {
    if (!isLoggedIn) return;
    const userID = localStorage.getItem('userID');
    if (!userID) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(apiUrl(`/getUser/${userID}`), { headers: getAuthHeaders() });
        if (!res.ok || cancelled) return;
        const data = await res.json();
        const dbList = Array.isArray(data.shortlistedUniversities)
          ? data.shortlistedUniversities
          : [];
        if (dbList.length > 0) {
          setShortlisted(dbList);
          localStorage.setItem('shortlistedColleges', JSON.stringify(dbList));
          return;
        }
        let legacy = [];
        try {
          legacy = JSON.parse(localStorage.getItem('shortlistedColleges') || '[]');
        } catch {
          legacy = [];
        }
        if (Array.isArray(legacy) && legacy.length > 0) {
          const syncRes = await fetch(apiUrl(`/users/${userID}/shortlist`), {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
            body: JSON.stringify({ colleges: legacy }),
          });
          if (syncRes.ok && !cancelled) {
            const syncData = await syncRes.json();
            const synced = syncData.shortlistedUniversities || legacy;
            setShortlisted(synced);
            localStorage.setItem('shortlistedColleges', JSON.stringify(synced));
          }
        }
      } catch {
        // Keep the local shortlist if the sync check fails.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isLoggedIn]);

  useEffect(() => {
    const fetchColleges = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(apiUrl(`/college?country=${encodeURIComponent(country)}`));
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to fetch universities');
        setAllColleges(data.found || []);
      } catch (err) {
        setError(err.message || 'An error occurred while loading universities.');
      } finally {
        setLoading(false);
      }
    };
    fetchColleges();
  }, [country]);

  const filteredColleges = useMemo(() => {
    return allColleges.filter((c) => {
      const matchesLevel =
        selectedLevel === 'All' ||
        (c.level && c.level.toLowerCase() === selectedLevel.toLowerCase());
      const q = searchTerm.toLowerCase();
      const matchesQuery =
        !q ||
        c.name?.toLowerCase().includes(q) ||
        c.degree?.toLowerCase().includes(q) ||
        c.location?.toLowerCase().includes(q);
      return matchesLevel && matchesQuery;
    });
  }, [allColleges, selectedLevel, searchTerm]);

  const toggleShortlist = async (college) => {
    if (!isLoggedInStudent()) {
      toast.warning('Only logged-in students can shortlist universities. Please login to continue.');
      navigate('/stepIn', { state: { from: location.pathname } });
      return;
    }
    const userID = localStorage.getItem('userID');
    const key = `${college.name}-${college.degree}`;
    const exists = shortlisted.some((item) => `${item.name}-${item.degree}` === key);
    const previous = shortlisted;
    const updated = exists
      ? shortlisted.filter((item) => `${item.name}-${item.degree}` !== key)
      : [...shortlisted, { ...college, country }];
    setShortlisted(updated);
    localStorage.setItem('shortlistedColleges', JSON.stringify(updated));
    try {
      const collegePayload = { ...college, country };
      delete collegePayload._id;
      delete collegePayload.__v;
      const res = await fetch(apiUrl(`/users/${userID}/shortlist/toggle`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ college: collegePayload }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Failed to sync shortlist');
      if (Array.isArray(data.shortlistedUniversities)) {
        setShortlisted(data.shortlistedUniversities);
        localStorage.setItem(
          'shortlistedColleges',
          JSON.stringify(data.shortlistedUniversities)
        );
      }
      toast.success(
        exists ? 'Removed from your University Shortlist' : `Shortlisted ${college.name}!`
      );
    } catch (err) {
      setShortlisted(previous);
      localStorage.setItem('shortlistedColleges', JSON.stringify(previous));
      toast.error(err.message || 'Could not update shortlist. Please try again.');
    }
  };

  const isShortlisted = (college) =>
    shortlisted.some((item) => `${item.name}-${item.degree}` === `${college.name}-${college.degree}`);

  const bg = backgrounds[country] || Ausbac;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <CountryNav name={country} />

      {/* Royal Academic Header */}
      <div className="relative py-14 px-4 sm:px-6 lg:px-8 bg-[#071327] overflow-hidden">
        <img src={bg} alt={country} className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071327]/95 via-[#0B1D3A]/85 to-[#071327]/85" />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-[#D4AF37]/50 text-[#F3D97D] text-xs font-bold uppercase tracking-widest mb-3">
              <GraduationCap className="w-3.5 h-3.5" /> {country} University Directory
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white">
              Premier {country} Universities & Programs
            </h1>
            <p className="text-slate-300 mt-2 max-w-2xl text-sm sm:text-base">
              {isLoggedIn
                ? 'Compare global rankings, tuition fees, and IELTS entry thresholds. Shortlist favorites directly to your Visa Dashboard.'
                : 'Compare global rankings, tuition fees, and IELTS entry thresholds. Login as a student to shortlist universities to your Visa Dashboard.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate(`/${country}/visa-application`)}
              className="px-6 py-3.5 rounded-xl royal-gold-gradient text-[#071327] font-bold text-sm shadow-xl hover:brightness-105 transition flex items-center gap-2 cursor-pointer"
            >
              Proceed to Student Visa <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white rounded-2xl p-5 border border-[#D4AF37]/40 shadow-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search ${country} universities, degrees, or cities...`}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {['All', 'Bachelors', 'Masters', 'Doctorate', 'Dual'].map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  selectedLevel === level
                    ? 'royal-gradient text-[#F3D97D] shadow'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Plane className="w-12 h-12 text-[#0B1D3A] animate-bounce mb-3" />
            <p className="text-sm font-semibold text-slate-600">Curating {country} institutions...</p>
          </div>
        ) : error ? (
          <p className="text-center text-rose-600 font-semibold py-10">{error}</p>
        ) : filteredColleges.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 max-w-lg mx-auto">
            <p className="text-slate-600 font-medium">No programs matched your current filter.</p>
            <button
              onClick={() => {
                setSelectedLevel('All');
                setSearchTerm('');
              }}
              className="mt-4 px-5 py-2 rounded-xl bg-[#0B1D3A] text-white text-sm font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredColleges.map((college, idx) => {
              const saved = isShortlisted(college);
              return (
                <div
                  key={`${college.name}-${idx}`}
                  className="bg-white rounded-2xl border border-[#D4AF37]/30 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
                >
                  <div className="relative h-52 bg-slate-200">
                    <img
                      src={college.image}
                      alt={college.name}
                      onError={(e) => {
                        e.currentTarget.src = bg;
                      }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071327]/80 via-transparent to-transparent" />
                    {college.ranking && (
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#071327]/90 border border-[#D4AF37]/60 text-[#F3D97D] text-xs font-bold flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" /> Rank #{college.ranking}
                      </span>
                    )}
                    <button
                      onClick={() => toggleShortlist(college)}
                      title={
                        !isLoggedIn
                          ? 'Login to shortlist this university'
                          : saved
                          ? 'Remove from Shortlist'
                          : 'Shortlist University'
                      }
                      className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition cursor-pointer ${
                        saved
                          ? 'bg-[#D4AF37] text-[#071327] border-[#D4AF37]'
                          : 'bg-[#071327]/75 text-white border-white/20 hover:border-[#D4AF37]'
                      }`}
                    >
                      {saved ? (
                        <BookmarkCheck className="w-4 h-4" />
                      ) : isLoggedIn ? (
                        <Bookmark className="w-4 h-4" />
                      ) : (
                        <Lock className="w-4 h-4" />
                      )}
                    </button>
                    <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-md bg-white/90 text-[#0B1D3A] text-[11px] font-bold">
                      {college.level}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#0B1D3A] leading-snug mb-1.5">
                        {college.name}
                      </h3>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mb-3">
                        <MapPin className="w-3.5 h-3.5 text-[#9E1B24]" /> {college.location}
                      </p>
                      <div className="space-y-1.5 text-sm text-slate-700">
                        <p className="line-clamp-2">
                          <span className="font-semibold text-[#0B1D3A]">Program:</span> {college.degree}
                        </p>
                        <p>
                          <span className="font-semibold text-[#0B1D3A]">Tuition:</span>{' '}
                          <span className="text-[#9E1B24] font-bold">{college.cost}</span>{' '}
                          <span className="text-xs text-slate-500">({college.INR})</span>
                        </p>
                        <p>
                          <span className="font-semibold text-[#0B1D3A]">Entry:</span> {college.entry}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2.5 pt-2">
                      <button
                        onClick={() => setActiveCollege(college)}
                        className="flex-1 py-2.5 px-3 rounded-xl royal-gradient text-[#F3D97D] text-xs font-bold hover:brightness-110 transition cursor-pointer"
                      >
                        View Program Details
                      </button>
                      <button
                        onClick={() => toggleShortlist(college)}
                        className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#D4AF37] transition cursor-pointer"
                      >
                        {saved ? 'Saved' : isLoggedIn ? 'Save' : 'Login to Save'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* University Detail Modal */}
      {activeCollege && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden border border-[#D4AF37]/50 shadow-2xl">
            <div className="relative h-48 bg-[#071327]">
              <img
                src={activeCollege.image}
                alt={activeCollege.name}
                onError={(e) => {
                  e.currentTarget.src = bg;
                }}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071327] via-transparent to-transparent" />
              <button
                onClick={() => setActiveCollege(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="text-xs uppercase tracking-widest text-[#F3D97D] font-bold">
                  {activeCollege.level} Program • {country}
                </span>
                <h3 className="text-xl font-bold leading-snug">{activeCollege.name}</h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-slate-200">
                  <p className="text-[11px] uppercase text-slate-500 font-semibold">Annual Tuition</p>
                  <p className="font-bold text-[#9E1B24]">{activeCollege.cost}</p>
                  <p className="text-xs text-slate-500">{activeCollege.INR}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-slate-200">
                  <p className="text-[11px] uppercase text-slate-500 font-semibold">Entry Criteria</p>
                  <p className="font-bold text-[#0B1D3A]">{activeCollege.entry}</p>
                  <p className="text-xs text-slate-500">QS Rank: {activeCollege.ranking || 'Top Tier'}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 text-sm text-slate-700 space-y-1.5">
                <p className="font-bold text-[#0B1D3A] flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#D4AF37]" /> {activeCollege.degree}
                </p>
                <p className="text-xs text-slate-600">
                  Location: {activeCollege.location}. Eligible for post-study work opportunities and AspireAbroad SOP & visa filing concierge.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => toggleShortlist(activeCollege)}
                  className="flex-1 py-2.5 px-4 rounded-xl border border-[#D4AF37] text-[#0B1D3A] font-bold text-sm hover:bg-amber-50 transition cursor-pointer flex items-center justify-center gap-2"
                >
                  {!isLoggedIn ? (
                    <>
                      <Lock className="w-4 h-4" /> Login to Shortlist
                    </>
                  ) : isShortlisted(activeCollege) ? (
                    'Shortlisted ✓'
                  ) : (
                    'Add to Shortlist'
                  )}
                </button>
                <button
                  onClick={() => {
                    setActiveCollege(null);
                    navigate(`/${country}/visa-application`);
                  }}
                  className="flex-1 py-2.5 px-4 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm hover:brightness-110 transition cursor-pointer"
                >
                  Start Student Visa
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" style={{ top: '85px' }} autoClose={2500} />
      <Footer />
    </div>
  );
};

export default StudyCountryView;
