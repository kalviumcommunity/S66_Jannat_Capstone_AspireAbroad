import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import MainNav from '../components/MainNav';
import Footer from '../components/Footer';
import stepInImg from '../assets/stepIn.jpg';
import { apiUrl } from '../config/api';
import { Crown, ArrowRight, Lock, Mail } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [input, setInput] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.email || !input.password) {
      toast.error('Email and password are required!');
      return;
    }

    try {
      setSubmitting(true);
      const response = await fetch(apiUrl('/stepIn'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(input),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Login failed!');

      if (data.token) localStorage.setItem('Token', data.token);
      if (data.userID) localStorage.setItem('userID', data.userID);

      toast.success('Access Granted! Opening your Visa Tracker...');
      setTimeout(() => navigate(from || '/dashboard'), 1200);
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
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-[#D4AF37]/40 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Form */}
          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
            <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full bg-amber-50 border border-[#D4AF37]/40 text-[#0B1D3A] text-xs font-bold uppercase tracking-widest mb-4">
              <Crown className="w-3.5 h-3.5 text-[#D4AF37]" /> Member Portal
            </span>
            <h2 className="text-3xl font-bold text-[#0B1D3A] mb-2">
              Welcome Back. Step In.
            </h2>
            <p className="text-sm text-slate-500 mb-7">
              Sign in with your registered email and password to access your live case tracker and document vault.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  onChange={handleInputChange}
                  value={input.email}
                  className="pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  required
                />
              </div>

              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  onChange={handleInputChange}
                  value={input.password}
                  className="pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#9E1B24] to-[#B52721] text-white font-bold text-sm hover:brightness-110 transition flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Verifying...' : 'Step In to Dashboard'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              New to AspireAbroad?{' '}
              <Link to="/enroll" state={{ from }} className="text-[#0B1D3A] font-bold underline hover:text-[#9E1B24]">
                Enroll Now
              </Link>
            </p>
          </div>

          {/* Right Visual */}
          <div className="hidden lg:block lg:col-span-6 relative royal-gradient">
            <img
              src={stepInImg}
              alt="Step In"
              className="w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071327] via-[#0B1D3A]/30 to-transparent flex flex-col justify-end p-8 text-white">
              <p className="text-xs uppercase tracking-[0.22em] text-[#F3D97D] font-bold mb-1">
                Sovereign Access
              </p>
              <h3 className="text-2xl font-bold font-editorial">
                Your Global Case File, Updated in Real Time.
              </h3>
            </div>
          </div>
        </motion.div>
      </main>

      <ToastContainer position="top-right" style={{ top: '85px' }} autoClose={2500} />
      <Footer />
    </div>
  );
};

export default Login;
