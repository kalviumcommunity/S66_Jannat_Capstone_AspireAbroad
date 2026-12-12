import React from 'react';
import AusFlag from '../assets/AusFlag.png';
import CanFlag from '../assets/Can.png';
import UKFlag from '../assets/Uk.png';
import USAFlag from '../assets/USFLag.png';
import { Link, useNavigate } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import {
  ArrowLeft,
  ChevronDown,
  MessageSquare,
  Calendar,
  GraduationCap,
  Newspaper,
  Building2,
  LayoutDashboard,
  FileCheck2,
  LogOut,
} from 'lucide-react';

const CountryNav = ({ name }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem('Token');

  const handleApplyClick = () => {
    if (!token) {
      navigate('/enroll');
      return;
    }
    navigate('/appointment');
  };

  const handleLoggedOut = () => {
    localStorage.removeItem('Token');
    localStorage.removeItem('userID');
    navigate('/');
  };

  const images = [
    { country: 'Australia', src: AusFlag },
    { country: 'Canada', src: CanFlag },
    { country: 'UK', src: UKFlag },
    { country: 'USA', src: USAFlag },
  ];

  const countryImage = images.find(
    (image) => image.country.toLowerCase() === String(name || '').toLowerCase()
  );

  return (
    <header className="h-20 w-full bg-[#071327]/95 backdrop-blur-xl border-b border-[#D4AF37]/30 shadow-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between">
        {/* Left: Back + Flag + Country Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="p-2 rounded-xl bg-white/10 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#071327] transition cursor-pointer"
            title="Back to Home"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          {countryImage ? (
            <img
              src={countryImage.src}
              alt={countryImage.country}
              onClick={() => navigate(`/visas/${countryImage.country}`)}
              className="w-11 h-11 rounded-full object-cover ring-2 ring-[#D4AF37] cursor-pointer hover:scale-105 transition"
            />
          ) : null}
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-wide leading-none">
              {name || 'Destination'} <span className="text-[#D4AF37]">Portal</span>
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-300 mt-0.5">
              AspireAbroad Sovereign Desk
            </p>
          </div>
        </div>

        {/* Center Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
          <Link to="/about" className="text-slate-100 hover:text-[#D4AF37] transition">
            About
          </Link>
          <Link to="/countries" className="text-slate-100 hover:text-[#D4AF37] transition">
            Countries
          </Link>
          <HashLink to="#footer" className="text-slate-100 hover:text-[#D4AF37] transition">
            Contact
          </HashLink>

          <div className="relative group py-2">
            <button className="flex items-center gap-1 text-slate-100 hover:text-[#D4AF37] transition cursor-pointer">
              Services
              <ChevronDown className="w-4 h-4 text-[#D4AF37]" />
            </button>
            <div className="absolute left-0 top-full pt-2 w-64 opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-all duration-200 z-50">
              <ul className="bg-[#0B1D3A] border border-[#D4AF37]/30 rounded-2xl shadow-2xl py-2 text-sm text-slate-100">
                <li>
                  <Link to="/chat" className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-white/10 hover:text-[#D4AF37]">
                    <MessageSquare className="w-4 h-4 text-[#D4AF37]" /> Live Advisor Chat
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleApplyClick}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 hover:bg-white/10 hover:text-[#D4AF37] text-left cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#D4AF37]" /> Book Appointment
                  </button>
                </li>
                <li>
                  <Link to="/preparation" className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-white/10 hover:text-[#D4AF37]">
                    <GraduationCap className="w-4 h-4 text-[#D4AF37]" /> Exam Preparation
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-white/10 hover:text-[#D4AF37]">
                    <Newspaper className="w-4 h-4 text-[#D4AF37]" /> Immigration News
                  </Link>
                </li>
                <li>
                  <Link to="/assistance" className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-white/10 hover:text-[#D4AF37]">
                    <Building2 className="w-4 h-4 text-[#D4AF37]" /> Accommodation Help
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Right Auth */}
        <div className="flex items-center gap-2.5">
          {token ? (
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 border border-[#D4AF37]/40 text-[#F3D97D] text-xs font-semibold hover:bg-[#D4AF37] hover:text-[#071327] transition"
              >
                <LayoutDashboard className="w-3.5 h-3.5" /> Tracker
              </Link>
              <div className="relative group py-1">
                <Link to="/profile">
                  <img
                    src="https://cdn.pixabay.com/photo/2015/03/04/22/35/avatar-659652_640.png"
                    alt="User Avatar"
                    className="w-10 h-10 rounded-full ring-2 ring-[#D4AF37] cursor-pointer object-cover"
                  />
                </Link>
                <div className="absolute right-0 top-full pt-2 w-48 opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-all duration-200 z-50">
                  <ul className="bg-[#0B1D3A] border border-[#D4AF37]/30 rounded-2xl shadow-2xl py-2 text-sm text-slate-100">
                    <li>
                      <Link to="/profile" className="flex items-center gap-2 px-4 py-2 hover:bg-white/10 hover:text-[#D4AF37]">
                        <FileCheck2 className="w-4 h-4 text-[#D4AF37]" /> My Profile
                      </Link>
                    </li>
                    <li>
                      <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2 hover:bg-white/10 hover:text-[#D4AF37]">
                        <LayoutDashboard className="w-4 h-4 text-[#D4AF37]" /> User Dashboard
                      </Link>
                    </li>
                    <li className="border-t border-white/10 mt-1 pt-1">
                      <button
                        onClick={handleLoggedOut}
                        className="w-full flex items-center gap-2 px-4 py-2 text-rose-300 hover:bg-white/10 text-left cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" /> Logout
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
                className="px-4 py-2 rounded-xl border border-[#D4AF37]/60 text-[#F3D97D] text-sm font-semibold hover:bg-[#D4AF37]/15 transition"
              >
                Enroll
              </Link>
              <Link
                to="/stepIn"
                className="px-4 py-2 rounded-xl bg-[#9E1B24] text-white text-sm font-semibold hover:brightness-110 transition"
              >
                Step In
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default CountryNav;
