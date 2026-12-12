import React, { useState, useEffect } from 'react';
import logo from '../assets/logo.png';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import {
  Menu,
  X,
  ChevronDown,
  Crown,
  MessageSquare,
  Calendar,
  GraduationCap,
  Newspaper,
  Building2,
  Calculator,
  LayoutDashboard,
  FileCheck2,
  LogOut,
  ShieldCheck,
} from 'lucide-react';

const MainNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('Token');
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleApplyClick = () => {
    setMobileMenuOpen(false);
    if (!token) {
      navigate('/enroll');
      return;
    }
    navigate('/appointment');
  };

  const handleLoggedOut = () => {
    localStorage.removeItem('Token');
    localStorage.removeItem('userID');
    setMobileMenuOpen(false);
    navigate('/');
  };

  const navLinkClass = (path) =>
    `text-sm font-semibold tracking-wide transition-colors duration-200 ${
      location.pathname === path
        ? 'text-[#D4AF37]'
        : 'text-slate-100 hover:text-[#D4AF37]'
    }`;

  return (
    <header
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#071327]/95 backdrop-blur-xl shadow-2xl border-b border-[#D4AF37]/30'
          : 'bg-[#0B1D3A]/92 backdrop-blur-md border-b border-[#D4AF37]/20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <img
              className="h-12 w-12 rounded-xl object-contain bg-white/95 p-1 ring-2 ring-[#D4AF37]/60 group-hover:ring-[#D4AF37] transition"
              src={logo}
              alt="AspireAbroad logo"
            />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-wider text-white leading-none">
              Aspire<span className="text-[#D4AF37]">Abroad</span>
            </h1>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#F3D97D]/80 mt-0.5 flex items-center gap-1">
              <Crown className="w-2.5 h-2.5 text-[#D4AF37]" /> Sovereign Immigration
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center space-x-7">
          <Link className={navLinkClass('/about')} to="/about">
            About
          </Link>
          <HashLink
            className="text-sm font-semibold tracking-wide text-slate-100 hover:text-[#D4AF37] transition"
            to="/#countries"
          >
            Destinations
          </HashLink>
          <HashLink
            className="text-sm font-semibold tracking-wide text-slate-100 hover:text-[#D4AF37] transition flex items-center gap-1.5"
            to="/#eligibility"
          >
            <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" />
            CRS Calculator
          </HashLink>
          <HashLink
            className="text-sm font-semibold tracking-wide text-slate-100 hover:text-[#D4AF37] transition"
            to="/#footer"
          >
            Contact
          </HashLink>

          <div className="relative group py-2">
            <button className="flex items-center gap-1 text-sm font-semibold tracking-wide text-slate-100 hover:text-[#D4AF37] transition cursor-pointer">
              Concierge Services
              <ChevronDown className="w-4 h-4 text-[#D4AF37] group-hover:rotate-180 transition-transform duration-200" />
            </button>
            <div className="absolute left-0 top-full pt-2 w-64 opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-all duration-200 z-50">
              <ul className="bg-[#0B1D3A] border border-[#D4AF37]/30 rounded-2xl shadow-2xl py-2 overflow-hidden">
                <li>
                  <Link
                    to="/chat"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-100 hover:bg-white/10 hover:text-[#D4AF37] transition"
                  >
                    <MessageSquare className="w-4 h-4 text-[#D4AF37]" /> Live Advisor Chat
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleApplyClick}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-100 hover:bg-white/10 hover:text-[#D4AF37] transition text-left cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#D4AF37]" /> Book Consultation
                  </button>
                </li>
                <li>
                  <Link
                    to="/preparation"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-100 hover:bg-white/10 hover:text-[#D4AF37] transition"
                  >
                    <GraduationCap className="w-4 h-4 text-[#D4AF37]" /> Exam Prep Studio (IELTS/PTE)
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-100 hover:bg-white/10 hover:text-[#D4AF37] transition"
                  >
                    <Newspaper className="w-4 h-4 text-[#D4AF37]" /> Policy Briefings & News
                  </Link>
                </li>
                <li>
                  <Link
                    to="/assistance"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-100 hover:bg-white/10 hover:text-[#D4AF37] transition"
                  >
                    <Building2 className="w-4 h-4 text-[#D4AF37]" /> Global Stays & Housing
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center space-x-3">
          {token ? (
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                className="px-4 py-2 rounded-xl bg-white/10 border border-[#D4AF37]/40 text-[#F3D97D] text-sm font-semibold hover:bg-[#D4AF37] hover:text-[#071327] transition flex items-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4" /> Visa Tracker
              </Link>
              <div className="relative group py-1">
                <Link to="/profile" className="flex items-center gap-2">
                  <img
                    src="https://cdn.pixabay.com/photo/2015/03/04/22/35/avatar-659652_640.png"
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-[#D4AF37] cursor-pointer"
                    alt="User Avatar"
                  />
                </Link>
                <div className="absolute right-0 top-full pt-2 w-52 opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-all duration-200 z-50">
                  <ul className="bg-[#0B1D3A] border border-[#D4AF37]/30 rounded-2xl shadow-2xl py-2 text-sm text-slate-100">
                    <li>
                      <Link
                        to="/profile"
                        className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-white/10 hover:text-[#D4AF37]"
                      >
                        <FileCheck2 className="w-4 h-4 text-[#D4AF37]" /> Profile & Vault
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-white/10 hover:text-[#D4AF37]"
                      >
                        <LayoutDashboard className="w-4 h-4 text-[#D4AF37]" /> Visa Dashboard
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/payment"
                        className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-white/10 hover:text-[#D4AF37]"
                      >
                        <Crown className="w-4 h-4 text-[#D4AF37]" /> Payment Portal
                      </Link>
                    </li>
                    <li className="border-t border-white/10 mt-1 pt-1">
                      <button
                        onClick={handleLoggedOut}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-rose-300 hover:bg-white/10 text-left cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <>
              <Link
                to="/enroll"
                className="px-4 py-2.5 rounded-xl border border-[#D4AF37]/60 text-[#F3D97D] text-sm font-semibold hover:bg-[#D4AF37]/15 transition"
              >
                Enroll
              </Link>
              <Link
                to="/stepIn"
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#9E1B24] to-[#C82D37] text-white text-sm font-semibold shadow-lg hover:shadow-rose-900/40 hover:brightness-110 transition"
              >
                Step In
              </Link>
              <Link
                to="/adminDashboard"
                className="px-3.5 py-2.5 rounded-xl royal-gold-gradient text-[#071327] text-sm font-bold shadow-lg hover:brightness-105 transition flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4" /> Admin
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            className="text-[#D4AF37] p-2 rounded-lg hover:bg-white/10 transition cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#071327] border-t border-[#D4AF37]/20 shadow-2xl">
          <ul className="flex flex-col p-5 space-y-3 text-slate-100 font-medium">
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#D4AF37]">
              About Us
            </Link>
            <HashLink to="/#countries" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#D4AF37]">
              Destinations
            </HashLink>
            <HashLink to="/#eligibility" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-[#F3D97D]">
              CRS & Eligibility Calculator
            </HashLink>
            <HashLink to="/#footer" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#D4AF37]">
              Contact Us
            </HashLink>
            <details className="group border-y border-white/10 py-2">
              <summary className="cursor-pointer text-[#D4AF37] font-semibold">Services</summary>
              <ul className="ml-3 mt-2 space-y-2 text-sm text-slate-300">
                <li><Link to="/chat" onClick={() => setMobileMenuOpen(false)}>Live Advisor Chat</Link></li>
                <li className="cursor-pointer" onClick={handleApplyClick}>Book Consultation</li>
                <li><Link to="/preparation" onClick={() => setMobileMenuOpen(false)}>Exam Prep Studio</Link></li>
                <li><Link to="/blog" onClick={() => setMobileMenuOpen(false)}>Immigration News</Link></li>
                <li><Link to="/assistance" onClick={() => setMobileMenuOpen(false)}>Accommodation Concierge</Link></li>
              </ul>
            </details>
            {token ? (
              <div className="flex flex-col gap-2 pt-2">
                <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="py-2 text-[#F3D97D]">
                  My Profile & Vault
                </Link>
                <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="py-2 text-[#F3D97D]">
                  Visa Tracker Dashboard
                </Link>
                <Link to="/payment" onClick={() => setMobileMenuOpen(false)} className="py-2 text-slate-200">
                  Payment Portal
                </Link>
                <button onClick={handleLoggedOut} className="text-left py-2 text-rose-400 cursor-pointer">
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2 pt-2">
                <Link to="/enroll" onClick={() => setMobileMenuOpen(false)} className="text-center py-2.5 rounded-xl border border-[#D4AF37] text-[#F3D97D] text-sm font-semibold">
                  Enroll
                </Link>
                <Link to="/stepIn" onClick={() => setMobileMenuOpen(false)} className="text-center py-2.5 rounded-xl bg-[#9E1B24] text-white text-sm font-semibold">
                  Step In
                </Link>
                <Link to="/adminDashboard" onClick={() => setMobileMenuOpen(false)} className="text-center py-2.5 rounded-xl royal-gold-gradient text-[#071327] text-sm font-bold">
                  Admin
                </Link>
              </div>
            )}
          </ul>
        </div>
      )}
    </header>
  );
};

export default MainNav;
