import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import MainNav from '../components/MainNav';
import Footer from '../components/Footer';
import enrollImg from '../assets/enroll.jpg';
import { apiUrl } from '../config/api';
import { Crown, ShieldCheck, ArrowRight } from 'lucide-react';

const Enroll = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [submitting, setSubmitting] = useState(false);
  const [input, setInput] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phonenumber: '',
    countryresidence: '',
    destination: '',
    visaType: '',
    password: '',
    termsAccepted: false,
  });

  const validDestinations = ['Australia', 'Canada', 'UK', 'USA'];
  const validVisaTypes = ['Tourist Visa', 'Study Visa', 'Work Visa', 'Permanent Residence'];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !input.firstname ||
      !input.lastname ||
      !input.email ||
      !input.phonenumber ||
      !input.countryresidence ||
      !input.destination ||
      !input.visaType ||
      !input.password
    ) {
      toast.error('All fields are required!');
      return;
    }

    if (!/^\d{10}$/.test(input.phonenumber)) {
      toast.error('Phone number must be 10 digits');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
      toast.error('Please enter a valid email');
      return;
    }

    if (!input.termsAccepted) {
      toast.error('You must agree to the terms and conditions');
      return;
    }

    try {
      setSubmitting(true);
      const response = await fetch(apiUrl('/enroll'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Enrollment failed!');
      }

      if (data.token) localStorage.setItem('Token', data.token);
      if (data.userID) localStorage.setItem('userID', data.userID);

      toast.success('Sovereign Profile Created! Redirecting to your Visa Tracker...');
      setTimeout(() => navigate(from || '/dashboard'), 1400);
    } catch (error) {
      toast.error(error.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <MainNav />

      <main className="flex-grow pt-28 pb-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-[#D4AF37]/40 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Executive Panel */}
          <div className="lg:col-span-5 relative royal-gradient text-white p-8 flex flex-col justify-between">
            <img
              src={enrollImg}
              alt="Enroll"
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/50 text-[#F3D97D] text-xs font-bold uppercase tracking-widest mb-4">
                <Crown className="w-3.5 h-3.5" /> Client Enrollment
              </span>
              <h2 className="text-3xl font-bold leading-snug">
                Begin Your <span className="text-[#F3D97D]">Sovereign Visa</span> Journey
              </h2>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                Unlock your 9-stage live Visa Tracker, encrypted Document Vault, 1-on-1 consultations, and interactive exam coaching.
              </p>
            </div>

            <div className="relative z-10 mt-8 space-y-3 text-xs text-slate-200 bg-white/5 border border-white/10 rounded-2xl p-4">
              <p className="flex items-center gap-2 font-semibold text-[#F3D97D]">
                <ShieldCheck className="w-4 h-4" /> Instant Benefits Upon Enrollment
              </p>
              <p>• Step 1 automatically marked complete</p>
              <p>• Personalized document checklist unlocked</p>
              <p>• Priority consultation booking enabled</p>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 p-6 sm:p-10">
            <h3 className="text-2xl font-bold text-[#0B1D3A] font-editorial mb-1">
              Create Your Applicant Account
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              All fields are encrypted and synced with your live visa case file.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="firstname"
                  placeholder="First Name"
                  onChange={handleInputChange}
                  value={input.firstname}
                  className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  required
                />
                <input
                  type="text"
                  name="lastname"
                  placeholder="Last Name"
                  onChange={handleInputChange}
                  value={input.lastname}
                  className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  onChange={handleInputChange}
                  value={input.email}
                  className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  required
                />
                <input
                  type="tel"
                  name="phonenumber"
                  placeholder="10-digit Phone Number"
                  onChange={handleInputChange}
                  value={input.phonenumber}
                  className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  required
                />
              </div>

              <input
                type="text"
                name="countryresidence"
                placeholder="Country of Current Residence (e.g., India)"
                onChange={handleInputChange}
                value={input.countryresidence}
                className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select
                  name="destination"
                  onChange={handleInputChange}
                  value={input.destination}
                  className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  required
                >
                  <option value="">Target Destination</option>
                  {validDestinations.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>

                <select
                  name="visaType"
                  onChange={handleInputChange}
                  value={input.visaType}
                  className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  required
                >
                  <option value="">Visa Category</option>
                  {validVisaTypes.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <input
                type="password"
                name="password"
                placeholder="Create Strong Password"
                onChange={handleInputChange}
                value={input.password}
                className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                required
              />

              <label className="flex items-center gap-2.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  name="termsAccepted"
                  onChange={handleInputChange}
                  checked={input.termsAccepted}
                  className="w-4 h-4 accent-[#0B1D3A]"
                  required
                />
                I agree to the AspireAbroad Terms of Service & Privacy Standards
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm hover:brightness-110 transition flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Creating Account...' : 'Enroll & Open Dashboard'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-slate-600">
              Already enrolled?{' '}
              <Link to="/stepIn" className="text-[#9E1B24] font-bold hover:underline">
                Step In Here
              </Link>
            </p>
          </div>
        </motion.div>
      </main>

      <ToastContainer position="top-right" style={{ top: '85px' }} autoClose={3000} />
      <Footer />
    </div>
  );
};

export default Enroll;