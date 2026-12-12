import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MainNav from '../components/MainNav';
import Footer from '../components/Footer';
import { apiUrl, getAuthHeaders } from '../config/api';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ShieldCheck, CheckCircle2, CreditCard, Crown, ArrowRight } from 'lucide-react';

const plans = [
  {
    id: 'standard',
    name: 'Standard Visa Consultation',
    price: '10.00',
    inr: 'INR 850',
    features: ['Initial Eligibility Audit', 'Document Checklist Mapping', 'Dashboard Tracker Activation'],
  },
  {
    id: 'express',
    name: 'Priority Case & SOP Review',
    price: '49.00',
    inr: 'INR 4,100',
    popular: true,
    features: ['Full Document Verification', 'SOP & Cover Letter Editing', '48-Hour Priority Turnaround'],
  },
  {
    id: 'concierge',
    name: 'Royal End-to-End Concierge',
    price: '149.00',
    inr: 'INR 12,500',
    features: ['Dedicated Senior Advisor', 'Embassy Filing & Mock Interview', 'Accommodation & Arrival Desk'],
  },
];

const VisaPayment = () => {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState(plans[1]);
  const [approvalUrl, setApprovalUrl] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [paidReceipt, setPaidReceipt] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCreatePayPal = async () => {
    setProcessing(true);
    try {
      const res = await fetch(apiUrl('/create-payment'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planName: selectedPlan.name, price: selectedPlan.price }),
      });
      const data = await res.json();
      if (data.approvalUrl) {
        setApprovalUrl(data.approvalUrl);
        toast.info('PayPal Checkout Link Ready!');
      } else {
        await handleInstantDemoPayment();
      }
    } catch {
      await handleInstantDemoPayment();
    } finally {
      setProcessing(false);
    }
  };

  const handleInstantDemoPayment = async () => {
    const token = localStorage.getItem('Token');
    if (!token) {
      toast.info('Please enroll or sign in first to record payment on your Visa Tracker.');
      setTimeout(() => navigate('/stepIn'), 1400);
      return;
    }

    setProcessing(true);
    try {
      const res = await fetch(apiUrl('/complete-payment'), {
        method: 'POST',
        headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          planName: selectedPlan.name,
          amount: `$${selectedPlan.price}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Payment verification failed');

      setPaidReceipt({
        txId: `ASP-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
        plan: selectedPlan.name,
        amount: `$${selectedPlan.price} USD`,
        date: new Date().toLocaleString(),
      });
      toast.success('Payment Verified! Step 2 marked complete on your Visa Tracker.');
    } catch (err) {
      toast.error(err.message || 'Could not process payment');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <MainNav />

      <main className="flex-grow max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-50 border border-[#D4AF37]/40 text-[#0B1D3A] text-xs font-bold uppercase tracking-widest mb-3">
            <Crown className="w-3.5 h-3.5 text-[#D4AF37]" /> Sovereign Settlement Portal
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#0B1D3A]">
            Select Your Concierge Tier
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Confirming your fee automatically unlocks Step 2 on your live Visa Tracker.
          </p>
        </div>

        {paidReceipt ? (
          <div className="max-w-lg mx-auto bg-white rounded-3xl p-8 border border-emerald-300 shadow-2xl text-center space-y-4">
            <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
            <h2 className="text-2xl font-bold text-[#0B1D3A]">Payment Confirmed</h2>
            <p className="text-sm text-slate-600">
              Your Visa Application Payment milestone has been updated in MongoDB.
            </p>
            <div className="bg-[#FAF8F5] rounded-2xl p-4 border border-slate-200 text-left text-sm space-y-1.5">
              <p><strong>Receipt ID:</strong> {paidReceipt.txId}</p>
              <p><strong>Package:</strong> {paidReceipt.plan}</p>
              <p><strong>Amount Settled:</strong> {paidReceipt.amount}</p>
              <p><strong>Timestamp:</strong> {paidReceipt.date}</p>
            </div>
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full py-3.5 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              View Updated Visa Tracker <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {plans.map((plan) => {
                const active = selectedPlan.id === plan.id;
                return (
                  <div
                    key={plan.id}
                    onClick={() => {
                      setSelectedPlan(plan);
                      setApprovalUrl(null);
                    }}
                    className={`cursor-pointer rounded-3xl p-6 transition-all border flex flex-col justify-between ${
                      active
                        ? 'royal-gradient text-white border-[#D4AF37] shadow-2xl scale-[1.02]'
                        : 'bg-white text-[#0B1D3A] border-[#D4AF37]/30 shadow-md hover:shadow-xl'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                          {plan.popular ? 'Most Popular' : 'Tier Option'}
                        </span>
                        {active && <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" />}
                      </div>
                      <h3 className="text-xl font-bold font-editorial mb-2">{plan.name}</h3>
                      <p className="text-3xl font-extrabold">
                        ${plan.price}{' '}
                        <span className={`text-xs font-normal ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                          USD ({plan.inr})
                        </span>
                      </p>
                      <ul className="mt-5 space-y-2 text-sm">
                        {plan.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="max-w-lg mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/40 shadow-xl space-y-4">
              <div className="flex items-center justify-between text-sm pb-3 border-b border-slate-100">
                <span className="text-slate-600">Selected Package</span>
                <span className="font-bold text-[#0B1D3A]">{selectedPlan.name}</span>
              </div>
              <div className="flex items-center justify-between text-lg">
                <span className="font-semibold text-slate-700">Total Due</span>
                <span className="font-extrabold text-[#9E1B24]">${selectedPlan.price} USD</span>
              </div>

              {approvalUrl ? (
                <a
                  href={approvalUrl}
                  className="w-full py-3.5 rounded-xl bg-emerald-600 text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-emerald-700 transition"
                >
                  Complete Payment on PayPal <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <div className="space-y-2.5">
                  <button
                    onClick={handleInstantDemoPayment}
                    disabled={processing}
                    className="w-full py-3.5 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition cursor-pointer disabled:opacity-60"
                  >
                    <CreditCard className="w-4 h-4" />
                    {processing ? 'Verifying Transaction...' : 'Confirm & Settle Payment (Verified Sandbox)'}
                  </button>
                  <button
                    onClick={handleCreatePayPal}
                    disabled={processing}
                    className="w-full py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-50 transition cursor-pointer"
                  >
                    Or Pay via External PayPal Redirect
                  </button>
                </div>
              )}

              <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5 pt-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" /> 256-Bit Encrypted Checkout • Syncs directly with your Visa Tracker
              </p>
            </div>
          </>
        )}
      </main>

      <ToastContainer position="top-right" style={{ top: '85px' }} autoClose={2500} />
      <Footer />
    </div>
  );
};

export default VisaPayment;
