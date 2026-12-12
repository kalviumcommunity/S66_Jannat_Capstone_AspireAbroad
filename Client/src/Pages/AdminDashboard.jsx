import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainNav from '../components/MainNav';
import Footer from '../components/Footer';
import { apiUrl } from '../config/api';
import { ShieldCheck, Lock, ArrowRight, Crown } from 'lucide-react';

const AdminDashboard = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch(apiUrl('/admin'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();
      if (data.success) {
        if (data.adminToken) localStorage.setItem('adminToken', data.adminToken);
        navigate('/admin');
      } else {
        setError(data.message || 'Incorrect credentials');
      }
    } catch (err) {
      console.error('Login failed:', err);
      setError('Unable to reach backend server. Ensure API is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <MainNav />

      <main className="flex-grow flex items-center justify-center px-4 pt-28 pb-16">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#D4AF37]/50 shadow-2xl overflow-hidden">
          <div className="royal-gradient p-7 text-center text-white">
            <div className="w-14 h-14 rounded-2xl royal-gold-gradient text-[#071327] flex items-center justify-center mx-auto mb-3 shadow-lg">
              <Crown className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-bold tracking-wide">Executive Admin Gate</h1>
            <p className="text-xs text-[#F3D97D] mt-1">AspireAbroad Sovereign Command Center</p>
          </div>

          <form onSubmit={handleLogin} className="p-7 space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Administrator Passkey
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  placeholder="Enter Admin Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl p-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm hover:brightness-110 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <ShieldCheck className="w-4 h-4" />
              {loading ? 'Authenticating...' : 'Unlock Command Center'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboard;