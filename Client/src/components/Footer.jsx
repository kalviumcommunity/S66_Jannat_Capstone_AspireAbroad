import React from 'react';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import logo from '../assets/logo.png';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaSquareInstagram } from 'react-icons/fa6';
import { Crown, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer
      className="royal-gradient text-slate-200 pt-16 pb-8 border-t border-[#D4AF37]/30 w-full relative overflow-hidden"
      id="footer"
    >
      {/* Subtle gold glow */}
      <div className="absolute -top-24 right-10 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                className="h-12 w-12 rounded-xl bg-white p-1 ring-2 ring-[#D4AF37]/70 object-contain"
                src={logo}
                alt="AspireAbroad Logo"
              />
              <div>
                <h1 className="text-2xl font-bold text-white tracking-wider">
                  Aspire<span className="text-[#D4AF37]">Abroad</span>
                </h1>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#F3D97D] flex items-center gap-1">
                  <Crown className="w-3 h-3" /> Royal Visa Concierge
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Your trusted sovereign partner in global immigration. We guide students, skilled professionals, and families across Australia, Canada, the UK, and the USA with precision and transparency.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#D4AF37] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 hover:text-[#D4AF37] transition flex items-center gap-1.5">
                  Home <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 hover:text-[#D4AF37] transition flex items-center gap-1.5">
                  About AspireAbroad <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </Link>
              </li>
              <li>
                <HashLink to="/#eligibility" className="text-slate-300 hover:text-[#D4AF37] transition flex items-center gap-1.5">
                  CRS & Eligibility Calculator <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </HashLink>
              </li>
              <li>
                <Link to="/preparation" className="text-slate-300 hover:text-[#D4AF37] transition flex items-center gap-1.5">
                  IELTS / PTE / TOEFL Studio <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-slate-300 hover:text-[#D4AF37] transition flex items-center gap-1.5">
                  Policy Briefings & News <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#D4AF37] mb-4">
              Concierge Desk
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <a href="mailto:cshsjannat2987@gmail.com" className="hover:text-[#D4AF37] transition">
                  cshsjannat2987@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <span>+91 9815220961</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <span>Lovely Professional University, Phagwara, Punjab</span>
              </li>
            </ul>
          </div>

          {/* Destinations & Social */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#D4AF37] mb-4">
              Connect & Destinations
            </h3>
            <div className="flex flex-wrap gap-2 mb-5">
              {['Australia', 'Canada', 'UK', 'USA'].map((c) => (
                <Link
                  key={c}
                  to={`/visas/${c}`}
                  className="px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/30 text-xs font-semibold text-[#F3D97D] hover:bg-[#D4AF37] hover:text-[#071327] transition"
                >
                  {c}
                </Link>
              ))}
            </div>
            <div className="flex space-x-3">
              <a
                href="https://www.linkedin.com/in/jannat-0a457a328/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/10 border border-white/10 text-slate-100 hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
              >
                <FaLinkedin className="text-xl" />
              </a>
              <a
                href="https://github.com/Jannat150"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/10 border border-white/10 text-slate-100 hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
              >
                <FaGithub className="text-xl" />
              </a>
              <a
                href="https://www.instagram.com/its_jannat_26/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/10 border border-white/10 text-slate-100 hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
              >
                <FaSquareInstagram className="text-xl" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-3">
          <p>&copy; {new Date().getFullYear()} AspireAbroad Sovereign Immigration Services. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/about" className="hover:text-[#D4AF37] transition">Privacy & Compliance</Link>
            <span>•</span>
            <Link to="/enroll" className="hover:text-[#D4AF37] transition">Client Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
