import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CountryNav from './CountryNav';
import Footer from './Footer';
import { apiUrl } from '../config/api';
import Ausbac from '../assets/AustraliaBackground.webp';
import Canbac from '../assets/CanadaBackground.webp';
import UKbac from '../assets/UKBackground.webp';
import USAbac from '../assets/USABackground.webp';
import {
  Clock,
  BadgeDollarSign,
  CheckCircle2,
  FileText,
  ArrowRight,
  ShieldCheck,
  Plane,
  Sparkles,
} from 'lucide-react';

const backgrounds = {
  Australia: Ausbac,
  Canada: Canbac,
  UK: UKbac,
  USA: USAbac,
};

const visaSidebarData = {
  Tourist: {
    heading: 'Tourist & Visitor Visa',
    eligibility: [
      'Valid passport (6+ months validity)',
      'Sufficient liquid financial funds',
      'Health & character clearance',
      'Clear intent to return post-visit',
      'Confirmed itinerary or invitation',
    ],
    documents: [
      'Valid Passport bio-pages',
      'Completed online visa form',
      'Passport-sized photograph',
      'Previous travel & visa history',
      'Bank statements & ITR proof',
      'Hotel / travel itinerary',
      'Purpose of visit cover letter',
    ],
  },
  Work: {
    heading: 'Work & Skilled Visa',
    eligibility: [
      'Relevant work experience & degree',
      'Verified English test (IELTS / PTE)',
      'Sponsor offer or skills assessment',
      'Medical & police clearance',
      'Points / salary threshold compliance',
    ],
    documents: [
      'Valid Passport & photographs',
      'Employment reference letters',
      'Educational degrees & ECA',
      'English proficiency score report',
      'Employer sponsorship / LMIA / CoS',
      'Proof of settlement funds',
      'Police clearance & medical exam',
    ],
  },
  Permanent: {
    heading: 'Permanent Residency (PR)',
    eligibility: [
      'Age & skilled experience points',
      'High English/French test score',
      'Credential & skills evaluation',
      'Clean background & medical check',
      'Sufficient settlement funds',
    ],
    documents: [
      'Passport & identity records',
      'Academic transcripts & ECA',
      'Language test results (IELTS/CELPIP)',
      'Police clearance certificates',
      'Proof of settlement funds',
      'Expression of Interest / ITA proof',
      'Marriage / family proof (if applicable)',
    ],
  },
};

const CountryVisaView = ({ defaultCountry, visaType }) => {
  const { country: paramCountry } = useParams();
  const country = paramCountry || defaultCountry;
  const navigate = useNavigate();

  const [visaData, setVisaData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [country, visaType]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(apiUrl(`/${country}/visa?visaType=${encodeURIComponent(visaType)}`));
        const result = await res.json();
        if (!res.ok) {
          throw new Error(result.message || 'Unable to load visa details');
        }
        setVisaData(result.visas || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [country, visaType]);

  const handleApplyClick = () => {
    const token = localStorage.getItem('Token');
    if (!token) {
      navigate('/enroll');
      return;
    }
    navigate(`/documents/${visaType}`);
  };

  const sidebar = visaSidebarData[visaType] || visaSidebarData.Tourist;
  const bg = backgrounds[country] || Ausbac;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <CountryNav name={country} />

      {/* Royal Country Header Banner */}
      <div className="relative py-14 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#071327]">
        <img
          src={bg}
          alt={country}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071327]/95 via-[#0B1D3A]/85 to-[#071327]/80" />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-[#D4AF37]/50 text-[#F3D97D] text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> {country} Immigration Desk
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-wide">
              {country} {sidebar.heading}
            </h1>
            <p className="text-slate-300 mt-2 max-w-2xl text-sm sm:text-base">
              Verified government fee benchmarks, residency duration, and sovereign documentation guidance.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleApplyClick}
              className="px-6 py-3 rounded-xl royal-gold-gradient text-[#071327] font-bold text-sm shadow-xl hover:brightness-105 transition flex items-center gap-2 cursor-pointer"
            >
              Start Document Upload <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/appointment')}
              className="px-5 py-3 rounded-xl bg-white/10 border border-[#D4AF37]/40 text-white font-semibold text-sm hover:bg-white/20 transition cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <Plane className="w-12 h-12 text-[#0B1D3A] animate-bounce mb-3" />
            <p className="text-sm font-semibold text-slate-600">Loading {country} visa frameworks...</p>
          </div>
        ) : error ? (
          <div className="bg-white border border-rose-200 rounded-2xl p-8 text-center max-w-lg mx-auto shadow-lg">
            <p className="text-rose-700 font-semibold mb-4">{error}</p>
            <button
              onClick={() => navigate(`/visas/${country}`)}
              className="px-5 py-2.5 rounded-xl bg-[#0B1D3A] text-white text-sm font-semibold cursor-pointer"
            >
              Back to {country} Categories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Visa Cards */}
            <div className="lg:col-span-8 space-y-6">
              {visaData.map((visa, index) => (
                <div
                  key={visa._id || index}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/35 shadow-lg hover:shadow-2xl transition-all"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-amber-50 border border-[#D4AF37]/40 text-[#9E1B24] text-xs font-bold uppercase tracking-wider mb-2">
                        {visa.visaType || visaType} Stream
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1D3A]">
                        {visa.visaCategory}
                      </h2>
                    </div>
                    <button
                      onClick={handleApplyClick}
                      className="px-5 py-2.5 rounded-xl bg-[#9E1B24] text-white text-sm font-bold hover:bg-[#0B1D3A] transition flex items-center gap-2 cursor-pointer"
                    >
                      Apply Now <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FAF8F5] border border-slate-200">
                      <Clock className="w-5 h-5 text-[#D4AF37] shrink-0" />
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">Stay / Validity</p>
                        <p className="text-sm font-bold text-[#0B1D3A]">{visa.stay || 'Varies by stream'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FAF8F5] border border-slate-200">
                      <BadgeDollarSign className="w-5 h-5 text-[#D4AF37] shrink-0" />
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">Embassy Fee</p>
                        <p className="text-sm font-bold text-[#0B1D3A]">{visa.cost || 'Standard fee'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1D3A] mb-1.5">
                        Overview
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {visa.about || 'Detailed visa guidance available upon consultation.'}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1D3A] mb-2">
                        Key Eligibility Criteria
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {(visa.eligibility || []).map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Royal Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="royal-gradient text-white rounded-3xl p-6 border border-[#D4AF37]/40 shadow-xl">
                <h3 className="text-xl font-bold text-[#F3D97D] mb-4 font-editorial flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#D4AF37]" /> Step-by-Step Process
                </h3>
                <ol className="space-y-3.5">
                  {[
                    'Check your CRS / eligibility points',
                    'Gather verified supporting records',
                    'Upload documents to your Vault',
                    'Settle application & filing fees',
                    'Track live case milestones',
                    'Receive embassy decision',
                  ].map((step, index) => (
                    <li key={index} className="flex items-center gap-3 text-sm">
                      <span className="w-7 h-7 rounded-full royal-gold-gradient text-[#071327] font-extrabold text-xs flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-slate-100">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#D4AF37]/30 shadow-lg">
                <h3 className="text-lg font-bold text-[#0B1D3A] mb-3 font-editorial">
                  Basic Eligibility
                </h3>
                <ul className="space-y-2.5">
                  {sidebar.eligibility.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#9E1B24] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#D4AF37]/30 shadow-lg">
                <h3 className="text-lg font-bold text-[#0B1D3A] mb-3 font-editorial flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#D4AF37]" /> Required Documents
                </h3>
                <ul className="space-y-2.5">
                  {sidebar.documents.map((doc, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default CountryVisaView;
