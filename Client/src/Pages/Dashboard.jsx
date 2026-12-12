import React, { useEffect, useState } from 'react';
import MainNav from '../components/MainNav';
import Footer from '../components/Footer';
import { apiUrl, getAuthHeaders } from '../config/api';
import {
  getTrackingSummary,
  getSelectedUniversity,
  getUniversityStatus,
  UNIVERSITY_STATUS_LABELS,
  UNIVERSITY_STATUS_STYLES,
  isStudyVisa,
} from '../config/tracking';
import { useNavigate, Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Calendar,
  FileUp,
  CreditCard,
  MessageSquare,
  BookmarkCheck,
  Crown,
  Plane,
  Trash2,
  GraduationCap,
  Sparkles,
  RefreshCw,
  Printer,
  BadgeCheck,
} from 'lucide-react';

const visaToParam = {
  'Tourist Visa': 'Tourist',
  'Study Visa': 'Study',
  'Work Visa': 'Work',
  'Permanent Residence': 'Permanent',
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [userDetail, setUserDetails] = useState(null);
  const [appointment, setAppointment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const id = localStorage.getItem('userID');
  const token = localStorage.getItem('Token');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!id || !token) {
      navigate('/stepIn');
      return;
    }

    const fetchUserData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(apiUrl(`/getUser/${id}`), {
          headers: getAuthHeaders(),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Unable to load profile');
        setUserDetails(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    const fetchAppointments = async () => {
      try {
        const res = await fetch(apiUrl(`/appointment/${id}`), {
          headers: getAuthHeaders(),
        });
        if (!res.ok) {
          setAppointment([]);
          return;
        }
        const data = await res.json();
        setAppointment(data.appointments || []);
      } catch {
        setAppointment([]);
      }
    };

    fetchUserData();
    fetchAppointments();
  }, [id, token, navigate, refreshKey]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
        <MainNav />
        <div className="flex-grow flex flex-col items-center justify-center pt-20">
          <Plane className="w-12 h-12 text-[#0B1D3A] animate-bounce mb-3" />
          <p className="text-sm font-semibold text-slate-600">Loading your Sovereign Visa Tracker...</p>
        </div>
      </div>
    );
  }

  if (error || !userDetail) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
        <MainNav />
        <div className="flex-grow flex flex-col items-center justify-center p-6 pt-28 text-center">
          <div className="bg-white rounded-3xl p-8 border border-rose-200 shadow-xl max-w-md">
            <p className="text-lg font-bold text-rose-700 mb-2">Session Unavailable</p>
            <p className="text-sm text-slate-600 mb-6">{error || 'Please sign in to continue.'}</p>
            <button
              onClick={() => navigate('/stepIn')}
              className="px-6 py-2.5 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm cursor-pointer"
            >
              Step In to Account
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const tracking = getTrackingSummary(userDetail.steps, userDetail.visaType);
  const userSteps = tracking.steps;
  const completedStepsCount = tracking.completedCount;
  const totalStepsCount = tracking.total;
  const progressPercentage = tracking.percentage;
  const currentStep = tracking.currentStep;
  const currentStatusText = tracking.isComplete
    ? 'All Milestones Completed!'
    : currentStep
    ? `Step ${currentStep.order} of ${totalStepsCount} — ${currentStep.title}`
    : 'All Milestones Completed!';
  const docRouteType = visaToParam[userDetail.visaType] || 'Study';
  const isStudy = isStudyVisa(userDetail);
  const shortlisted = isStudy ? userDetail.shortlistedUniversities || [] : [];
  const selectedUniversity = isStudy ? getSelectedUniversity(shortlisted) : null;
  const offerUniversities = shortlisted.filter(
    (c) => getUniversityStatus(c) === 'offer_received'
  );
  const sentVisaSummary =
    userDetail.visaSummary?.status === 'sent' && userDetail.visaSummary?.content
      ? userDetail.visaSummary
      : null;

  const removeShortlist = async (name, degree) => {
    const previous = userDetail.shortlistedUniversities || [];
    const existing = previous.find((c) => c.name === name && c.degree === degree);
    const updated = previous.filter((c) => !(c.name === name && c.degree === degree));
    setUserDetails((prev) => (prev ? { ...prev, shortlistedUniversities: updated } : prev));
    localStorage.setItem('shortlistedColleges', JSON.stringify(updated));
    try {
      const res = await fetch(apiUrl(`/users/${id}/shortlist/toggle`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ college: existing || { name, degree } }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Failed to remove shortlist');
      if (Array.isArray(data.shortlistedUniversities)) {
        setUserDetails((prev) =>
          prev ? { ...prev, shortlistedUniversities: data.shortlistedUniversities } : prev
        );
        localStorage.setItem(
          'shortlistedColleges',
          JSON.stringify(data.shortlistedUniversities)
        );
      }
    } catch {
      setUserDetails((prev) => (prev ? { ...prev, shortlistedUniversities: previous } : prev));
      localStorage.setItem('shortlistedColleges', JSON.stringify(previous));
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <MainNav />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 space-y-8">
        {/* Royal Executive Banner */}
        <section className="royal-gradient rounded-3xl p-6 sm:p-8 text-white border border-[#D4AF37]/40 shadow-2xl flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#F3D97D] text-xs font-bold uppercase tracking-widest mb-3">
              <Crown className="w-3.5 h-3.5" /> Executive Visa Tracker
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold">
              Welcome, {userDetail.firstname} {userDetail.lastname}
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              Active Milestone: <span className="text-[#F3D97D] font-bold">{currentStatusText}</span>
            </p>
          </div>

          <div className="flex items-center gap-5 bg-white/10 border border-white/15 rounded-2xl px-5 py-4">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-16 h-16 -rotate-90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="34" stroke="rgba(255,255,255,0.15)" strokeWidth="7" fill="none" />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  stroke={tracking.isComplete ? '#34D399' : '#D4AF37'}
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={213.6}
                  strokeDashoffset={213.6 - (213.6 * progressPercentage) / 100}
                />
              </svg>
              <span className="absolute text-sm font-extrabold text-white">{progressPercentage}%</span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-300">Case Progress</p>
              <p className="text-lg font-bold text-[#F3D97D]">
                {completedStepsCount} / {totalStepsCount} Steps
              </p>
            </div>
          </div>
        </section>

        {/* Quick Concierge Dock */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to={`/documents/${docRouteType}`}
            className="bg-white rounded-2xl p-4 border border-[#D4AF37]/30 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-[#D4AF37]/40 flex items-center justify-center text-[#0B1D3A]">
              <FileUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0B1D3A]">Upload Documents</p>
              <p className="text-xs text-slate-500">{docRouteType} Checklist</p>
            </div>
          </Link>

          <Link
            to="/payment"
            className="bg-white rounded-2xl p-4 border border-[#D4AF37]/30 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-[#D4AF37]/40 flex items-center justify-center text-[#9E1B24]">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0B1D3A]">Payment Portal</p>
              <p className="text-xs text-slate-500">Settle Visa Fees</p>
            </div>
          </Link>

          <Link
            to="/appointment"
            className="bg-white rounded-2xl p-4 border border-[#D4AF37]/30 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-[#D4AF37]/40 flex items-center justify-center text-[#0B1D3A]">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0B1D3A]">Book Consultation</p>
              <p className="text-xs text-slate-500">1-on-1 Advisor</p>
            </div>
          </Link>

          <Link
            to="/chat"
            className="bg-white rounded-2xl p-4 border border-[#D4AF37]/30 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-[#D4AF37]/40 flex items-center justify-center text-[#0B1D3A]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0B1D3A]">Live Advisor Chat</p>
              <p className="text-xs text-slate-500">Real-Time Support</p>
            </div>
          </Link>
        </section>

        {/* Selected University (Study Visa only) */}
        {isStudy && (
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-300 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0B1D3A] flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-emerald-600" /> Selected University
              </h2>
              <button
                onClick={() => setRefreshKey((k) => k + 1)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Refresh
              </button>
            </div>
            {selectedUniversity ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-extrabold text-[#0B1D3A] flex items-center gap-2">
                      <BadgeCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                      {selectedUniversity.name}
                    </p>
                    {selectedUniversity.degree && (
                      <p className="text-sm font-semibold text-slate-700 mt-1">
                        {selectedUniversity.degree}
                      </p>
                    )}
                    <p className="text-xs text-slate-600 mt-1">
                      {[selectedUniversity.location, selectedUniversity.country]
                        .filter(Boolean)
                        .join(' • ')}
                      {selectedUniversity.ranking
                        ? ` • Rank #${selectedUniversity.ranking}`
                        : ''}
                      {selectedUniversity.level ? ` • ${selectedUniversity.level}` : ''}
                      {selectedUniversity.cost ? ` • ${selectedUniversity.cost}` : ''}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold">
                    Offer Letter Received • Selected
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4 text-xs text-slate-700">
                  {selectedUniversity.offerLetterReceivedAt && (
                    <p>
                      <span className="font-bold">Offer letter received:</span>{' '}
                      {new Date(selectedUniversity.offerLetterReceivedAt).toLocaleDateString()}
                    </p>
                  )}
                  {selectedUniversity.selectedAt && (
                    <p>
                      <span className="font-bold">Confirmed selected:</span>{' '}
                      {new Date(selectedUniversity.selectedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
                {selectedUniversity.adminNote && (
                  <p className="mt-3 text-xs bg-white border border-emerald-200 rounded-xl p-3 text-slate-700">
                    <span className="font-bold text-emerald-800">Advisor note:</span>{' '}
                    {selectedUniversity.adminNote}
                  </p>
                )}
                <p className="mt-4 text-xs text-slate-600">
                  This university has issued your offer letter and is confirmed as your selected
                  university. Your case officer will now guide you through tuition payment and
                  visa filing for this university.
                </p>
              </div>
            ) : offerUniversities.length > 0 ? (
              <div className="rounded-2xl bg-violet-50 border border-violet-300 p-5">
                <p className="text-sm font-bold text-violet-900">
                  Offer letter received — awaiting final selection
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  {offerUniversities.map((c) => c.name).join(', ')} issued an offer letter.
                  Once you confirm which university you want to attend, your advisor will mark
                  it as <span className="font-bold">Selected</span> here.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#FAF8F5] border border-dashed border-slate-300 p-5 text-center">
                <p className="text-sm font-semibold text-slate-700">
                  No university selected yet
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  From your shortlisted universities below, the first university to issue your
                  offer letter — once confirmed with your advisor — will appear here as your
                  selected university.
                </p>
              </div>
            )}
          </section>
        )}

        {/* Visa Summary Report (only once admin sends it) */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/40 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0B1D3A] flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[#D4AF37]" /> Visa Summary Report
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setRefreshKey((k) => k + 1)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Refresh
              </button>
              {sentVisaSummary && (
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-lg royal-gradient text-[#F3D97D] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" /> Print Report
                </button>
              )}
            </div>
          </div>
          {sentVisaSummary ? (
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#D4AF37]/40 p-5">
              {sentVisaSummary.headline && (
                <p className="text-base sm:text-lg font-bold text-[#0B1D3A] leading-snug">
                  {sentVisaSummary.headline}
                </p>
              )}
              <p className="text-[11px] text-slate-500 mt-1.5">
                Sent by your AspireAbroad advisor
                {sentVisaSummary.sentAt
                  ? ` • ${new Date(sentVisaSummary.sentAt).toLocaleString()}`
                  : ''}
              </p>
              <div className="mt-4 text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">
                {sentVisaSummary.content}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#FAF8F5] border border-dashed border-slate-300 p-5 text-center">
              <p className="text-sm font-semibold text-slate-700">
                No visa summary report yet
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Your advisor prepares an AI summary of your live visa application progress and
                sends it here. Hit Refresh after your advisor confirms it has been sent.
              </p>
            </div>
          )}
        </section>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Profile & Appointments */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-[#D4AF37]/35 shadow-lg text-center">
              <img
                src="https://i.pinimg.com/474x/0a/a8/58/0aa8581c2cb0aa948d63ce3ddad90c81.jpg"
                alt="Applicant Avatar"
                className="w-24 h-24 rounded-full mx-auto border-4 border-[#D4AF37] object-cover shadow-md mb-4"
              />
              <h2 className="text-xl font-bold text-[#0B1D3A]">
                {userDetail.firstname} {userDetail.lastname}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">{userDetail.email}</p>
              <p className="text-xs text-slate-500">{userDetail.phonenumber}</p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 text-left text-xs">
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-slate-200">
                  <p className="text-slate-500">Destination</p>
                  <p className="font-bold text-[#0B1D3A] mt-0.5">{userDetail.destination}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-slate-200">
                  <p className="text-slate-500">Visa Category</p>
                  <p className="font-bold text-[#9E1B24] mt-0.5">{userDetail.visaType}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-slate-200">
                  <p className="text-slate-500">Residence</p>
                  <p className="font-bold text-[#0B1D3A] mt-0.5">{userDetail.countryresidence}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-slate-200">
                  <p className="text-slate-500">Case ID</p>
                  <p className="font-bold text-[#0B1D3A] mt-0.5 uppercase">
                    #{userDetail._id.substring(0, 8)}
                  </p>
                </div>
              </div>
            </div>

            {/* Appointments */}
            <div className="bg-white rounded-3xl p-6 border border-[#D4AF37]/35 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[#0B1D3A] font-editorial">Appointments</h3>
                <Link to="/appointment" className="text-xs font-bold text-[#9E1B24] hover:underline">
                  + New
                </Link>
              </div>
              {appointment.length > 0 ? (
                <div className="space-y-3">
                  {appointment.map((appt, idx) => (
                    <div
                      key={appt._id || idx}
                      className="p-4 rounded-2xl bg-[#FAF8F5] border border-slate-200 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#0B1D3A] text-sm">{appt.service}</span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-bold capitalize ${
                            appt.status === 'confirmed'
                              ? 'bg-emerald-100 text-emerald-700'
                              : appt.status === 'completed'
                              ? 'bg-blue-100 text-blue-700'
                              : appt.status === 'cancelled'
                              ? 'bg-rose-100 text-rose-700'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {appt.status}
                        </span>
                      </div>
                      <p className="text-slate-600">
                        {appt.country} • {new Date(appt.date).toDateString()} ({appt.time})
                      </p>
                      <p className="text-slate-500">Mode: {appt.consultationMode}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 bg-[#FAF8F5] rounded-2xl border border-dashed border-slate-300">
                  <p className="text-xs text-slate-500 mb-3">No consultations scheduled yet.</p>
                  <button
                    onClick={() => navigate('/appointment')}
                    className="px-4 py-2 rounded-xl bg-[#9E1B24] text-white text-xs font-bold cursor-pointer"
                  >
                    Book First Consultation
                  </button>
                </div>
              )}
            </div>

            {/* Shortlisted Universities (Study Visa only) */}
            {isStudy && (
            <div className="bg-white rounded-3xl p-6 border border-[#D4AF37]/35 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[#0B1D3A] font-editorial flex items-center gap-1.5">
                  <BookmarkCheck className="w-4 h-4 text-[#D4AF37]" /> Shortlisted Universities
                </h3>
                <span className="text-xs font-bold text-slate-500">{shortlisted.length}</span>
              </div>
              {shortlisted.length > 0 ? (
                <div className="space-y-2.5">
                  {shortlisted.map((c, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-[#FAF8F5] border border-slate-200 flex items-start justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-[#0B1D3A]">{c.name}</p>
                        <p className="text-slate-500">
                          {c.degree}
                          {c.country ? ` • ${c.country}` : ''}
                          {c.location ? ` • ${c.location}` : ''}
                        </p>
                        <span
                          className={`inline-block mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${UNIVERSITY_STATUS_STYLES[getUniversityStatus(c)]}`}
                        >
                          {UNIVERSITY_STATUS_LABELS[getUniversityStatus(c)]}
                        </span>
                        {c.adminNote && (
                          <p className="text-slate-600 mt-1.5">
                            <span className="font-bold">Advisor note:</span> {c.adminNote}
                          </p>
                        )}
                        {c.offerLetterReceivedAt && (
                          <p className="text-[10px] text-slate-400 mt-1">
                            Offer letter {new Date(c.offerLetterReceivedAt).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => removeShortlist(c.name, c.degree)}
                        className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  Explore Study destinations to bookmark target universities here.
                </p>
              )}
            </div>
            )}
          </div>

          {/* Right Column: 9-Step Visa Timeline */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/35 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-100">
                <div>
                  <h2 className="text-2xl font-bold text-[#0B1D3A]">
                    {userDetail.visaType} — 9-Stage Timeline
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Milestones specific to your {userDetail.visaType} application, verified by AspireAbroad Case Officers
                  </p>
                </div>
                <Link
                  to="/profile"
                  className="px-4 py-2 rounded-xl border border-[#D4AF37]/50 text-xs font-bold text-[#0B1D3A] hover:bg-amber-50 transition"
                >
                  Open Document Vault →
                </Link>
              </div>

              <div className="mb-6">
                <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span className="text-emerald-700">
                    {completedStepsCount} of {totalStepsCount} stages completed
                  </span>
                  <span className="text-slate-500">
                    {tracking.isComplete
                      ? 'Application complete — Visa Issued'
                      : currentStep
                      ? `Reached: Step ${currentStep.order} — ${currentStep.title}`
                      : ''}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>

              <ol className="relative border-l-2 border-[#D4AF37]/40 ml-3 space-y-6">
                {userSteps.map((step, index) => {
                  const status = step.status || (step.completed ? 'completed' : 'pending');
                  const isCompleted = status === 'completed';
                  const isCurrent =
                    !isCompleted && currentStep && step.title === currentStep.title;
                  return (
                    <li key={step.title || index} className="ml-6 relative">
                      <span
                        className={`absolute -left-[33px] top-0.5 w-5 h-5 rounded-full flex items-center justify-center ring-4 ring-white ${
                          isCompleted
                            ? 'bg-emerald-600 text-white'
                            : isCurrent
                            ? 'bg-[#D4AF37] text-[#071327] animate-pulse'
                            : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                      </span>

                      <div
                        className={`p-4 rounded-2xl border transition ${
                          isCompleted
                            ? 'bg-emerald-50 border-emerald-300'
                            : isCurrent
                            ? 'bg-amber-50/60 border-[#D4AF37]'
                            : 'bg-slate-50/60 border-slate-200'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-bold text-sm sm:text-base text-[#0B1D3A]">
                            {step.order}. {step.title}
                          </h4>
                          {isCompleted ? (
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-600 text-white">
                              Completed {step.completedAt ? `• ${new Date(step.completedAt).toLocaleDateString()}` : ''}
                            </span>
                          ) : isCurrent ? (
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-[#071327]">
                              In Progress
                            </span>
                          ) : (
                            <span className="text-[11px] font-semibold text-slate-400">Upcoming</span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1">{step.comment}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;