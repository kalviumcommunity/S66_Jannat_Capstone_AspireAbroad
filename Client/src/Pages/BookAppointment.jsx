import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import { useNavigate } from 'react-router-dom';
import 'react-datepicker/dist/react-datepicker.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import MainNav from '../components/MainNav';
import Footer from '../components/Footer';
import { apiUrl, getAuthHeaders } from '../config/api';
import { Globe, Calendar, MessageSquare, CheckCircle2, ArrowRight, ArrowLeft, Crown, Plane } from 'lucide-react';

const destinationImages = [
  {
    url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600&q=80',
    country: 'Canada',
    caption: 'Start your Canadian dream with Express Entry specialists',
  },
  {
    url: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80',
    country: 'United States',
    caption: 'Navigate F-1, H-1B & EB-2 NIW opportunities with clarity',
  },
  {
    url: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1600&q=80',
    country: 'Australia',
    caption: 'Subclass 189, 190 & Group of Eight study pathways',
  },
  {
    url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=80',
    country: 'United Kingdom',
    caption: 'World-class Russell Group education and Skilled Worker routes',
  },
];

const BookAppointment = () => {
  const token = localStorage.getItem('Token');
  const userId = localStorage.getItem('userID');
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [formData, setFormData] = useState({
    service: '',
    country: '',
    date: new Date(),
    time: '',
    consultationMode: 'Google Meet',
    notes: '',
  });
  const [user, setUser] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phonenumber: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!token || !userId) {
      navigate('/enroll');
      return;
    }
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(apiUrl(`/getUser/${userId}`), {
          headers: getAuthHeaders(),
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        }
      } catch (err) {
        console.error('Error fetching user:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, [token, userId, navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % destinationImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const response = await axios.post(
        apiUrl('/appointment'),
        {
          service: formData.service,
          country: formData.country,
          date: formData.date,
          time: formData.time,
          consultationMode: formData.consultationMode,
          notes: formData.notes,
        },
        {
          headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
        }
      );

      if (response.status === 201) {
        toast.success('Consultation Confirmed! Redirecting to your Dashboard...');
        setTimeout(() => navigate('/dashboard'), 1500);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to book appointment');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading && currentStep === 1 && !user.email) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
        <MainNav />
        <div className="flex-grow flex flex-col items-center justify-center pt-20">
          <Plane className="w-12 h-12 text-[#0B1D3A] animate-bounce mb-3" />
          <p className="text-sm text-slate-600">Preparing Concierge Booking...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <MainNav />

      <main className="flex-grow pt-24 pb-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-6xl w-full bg-white rounded-3xl shadow-2xl border border-[#D4AF37]/40 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Form Left */}
          <div className="lg:col-span-7 p-6 sm:p-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-[#D4AF37]/40 text-[#0B1D3A] text-xs font-bold uppercase tracking-widest mb-3">
              <Crown className="w-3.5 h-3.5 text-[#D4AF37]" /> 1-on-1 Advisory Session
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0B1D3A] mb-1">
              Schedule Your Consultation
            </h1>
            <p className="text-sm text-slate-500 mb-6">
              Connect with a certified immigration strategist in 4 quick steps.
            </p>

            {/* Stepper */}
            <div className="flex items-center mb-8">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex-1 flex items-center last:flex-none">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-extrabold transition ${
                      currentStep >= step
                        ? 'royal-gradient text-[#F3D97D] ring-2 ring-[#D4AF37]/50'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {currentStep > step ? <CheckCircle2 className="w-4 h-4" /> : step}
                  </div>
                  {step < 4 && (
                    <div
                      className={`flex-1 h-1 mx-2 rounded-full ${
                        currentStep > step ? 'bg-[#D4AF37]' : 'bg-slate-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {currentStep === 1 && (
              <div className="space-y-5">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-[#D4AF37]" /> Advisory Service
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  >
                    <option value="">Select service</option>
                    <option value="Visa Application">Visa Application</option>
                    <option value="Permanent Residency">Permanent Residency</option>
                    <option value="Citizenship">Citizenship</option>
                    <option value="Document Review">Document Review</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-[#D4AF37]" /> Destination Country
                  </label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  >
                    <option value="">Select country</option>
                    <option value="Canada">Canada</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>

                <button
                  onClick={() => setCurrentStep(2)}
                  disabled={!formData.service || !formData.country}
                  className="w-full py-3.5 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-5">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#D4AF37]" /> Preferred Date
                  </label>
                  <DatePicker
                    selected={formData.date}
                    onChange={(date) => setFormData((prev) => ({ ...prev, date }))}
                    minDate={new Date()}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                    Preferred Time Window
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  >
                    <option value="">Select time</option>
                    <option value="Morning">Morning (9AM – 12PM)</option>
                    <option value="Afternoon">Afternoon (1PM – 5PM)</option>
                    <option value="Evening">Evening (6PM – 8PM)</option>
                  </select>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="flex-1 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    onClick={() => setCurrentStep(3)}
                    disabled={!formData.date || !formData.time}
                    className="flex-1 py-3 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
                  >
                    Continue <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                    Consultation Mode
                  </label>
                  <select
                    name="consultationMode"
                    value={formData.consultationMode}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  >
                    <option value="Google Meet">Google Meet</option>
                    <option value="Microsoft Teams">Microsoft Teams</option>
                    <option value="In Person meeting">In Person meeting</option>
                    <option value="Live Chats Session">Live Chats Session</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-[#D4AF37]" /> Case Notes (Optional)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Share your target intake, IELTS score, or visa questions..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="flex-1 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setCurrentStep(4)}
                    className="flex-1 py-3 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm cursor-pointer"
                  >
                    Review Summary
                  </button>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-5">
                <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#D4AF37]/40 space-y-2 text-sm">
                  <h4 className="font-bold text-[#0B1D3A] mb-2">Consultation Dossier</h4>
                  <p><strong>Applicant:</strong> {user.firstname} {user.lastname}</p>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Service:</strong> {formData.service}</p>
                  <p><strong>Destination:</strong> {formData.country}</p>
                  <p><strong>Date & Slot:</strong> {formData.date.toDateString()} ({formData.time})</p>
                  <p><strong>Mode:</strong> {formData.consultationMode}</p>
                  {formData.notes && <p><strong>Notes:</strong> {formData.notes}</p>}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="flex-1 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="flex-1 py-3 rounded-xl bg-[#9E1B24] text-white font-bold text-sm hover:brightness-110 transition cursor-pointer disabled:opacity-60"
                  >
                    {isLoading ? 'Confirming...' : 'Confirm & Book'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Carousel Visual */}
          <div className="hidden lg:block lg:col-span-5 relative bg-[#071327] min-h-[520px]">
            {destinationImages.map((img, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img src={img.url} alt={img.country} className="w-full h-full object-cover opacity-75" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071327] via-[#0B1D3A]/35 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F3D97D]">
                    Sovereign Advisory
                  </span>
                  <h3 className="text-3xl font-bold mt-1">{img.country}</h3>
                  <p className="text-sm text-slate-200 mt-1">{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <ToastContainer position="top-right" style={{ top: '85px' }} autoClose={2500} />
      <Footer />
    </div>
  );
};

export default BookAppointment;