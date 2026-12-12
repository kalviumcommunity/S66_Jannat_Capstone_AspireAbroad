import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import MainNav from '../components/MainNav';
import Footer from '../components/Footer';
import { apiUrl } from '../config/api';
import {
  getTrackingSummary,
  STATUS_LABELS,
  UNIVERSITY_CALL_STATUSES,
  UNIVERSITY_STATUS_LABELS,
  UNIVERSITY_STATUS_STYLES,
  getUniversityStatus,
  isStudyVisa,
} from '../config/tracking';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  Users,
  CalendarClock,
  CheckCircle2,
  Globe2,
  Search,
  FileText,
  Newspaper,
  ExternalLink,
  X,
  Plane,
  LogOut,
  PlusCircle,
  Clock,
  Phone,
  Sparkles,
  Send,
  Trash2,
  RotateCcw,
  GraduationCap,
} from 'lucide-react';

const getAdminHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
});

const AdminUniversityCard = ({ college, user, busy, onStatusChange, onDelete }) => {
  const [note, setNote] = useState(college.adminNote || '');
  const status = getUniversityStatus(college);
  return (
    <div className="p-3.5 rounded-xl bg-amber-50/60 border border-[#D4AF37]/40 text-xs space-y-1.5">
      <div className="flex items-start justify-between gap-2">
        <p className="font-bold text-sm text-[#0B1D3A] leading-snug">{college.name}</p>
        <button
          onClick={() => onDelete(user._id, college._id, college.name)}
          disabled={busy}
          className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer disabled:opacity-50 shrink-0"
          title="Delete this shortlisted university for this user"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      {college.degree && <p className="text-slate-700 font-semibold">{college.degree}</p>}
      <p className="text-slate-500">
        {[college.country, college.location].filter(Boolean).join(' • ')}
        {college.ranking ? ` • Rank #${college.ranking}` : ''}
      </p>
      {(college.cost || college.level) && (
        <p className="text-slate-500">{[college.level, college.cost].filter(Boolean).join(' • ')}</p>
      )}
      {college.shortlistedAt && (
        <p className="text-[10px] text-slate-400">
          Shortlisted on {new Date(college.shortlistedAt).toLocaleDateString()}
        </p>
      )}
      <div className="pt-1">
        <span
          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${UNIVERSITY_STATUS_STYLES[status]}`}
        >
          {UNIVERSITY_STATUS_LABELS[status]}
        </span>
        {college.offerLetterReceivedAt && (
          <span className="text-[10px] text-violet-700 font-semibold ml-2">
            Offer {new Date(college.offerLetterReceivedAt).toLocaleDateString()}
          </span>
        )}
      </div>
      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 pt-1">
        Call status for this university
      </label>
      <select
        value={status}
        disabled={busy}
        onChange={(e) => onStatusChange(user._id, college._id, e.target.value, note)}
        className="w-full p-2 rounded-lg bg-white border border-slate-300 text-xs font-semibold cursor-pointer disabled:opacity-50"
        aria-label={`Call status for ${college.name}`}
      >
        {UNIVERSITY_CALL_STATUSES.map((s) => (
          <option key={s} value={s}>
            {UNIVERSITY_STATUS_LABELS[s]}
          </option>
        ))}
      </select>
      <input
        type="text"
        value={note}
        disabled={busy}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Advisor note shown to user (saved with status change)"
        className="w-full p-2 rounded-lg bg-white border border-slate-300 text-xs disabled:opacity-50"
      />
    </div>
  );
};

const Admin = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingApptId, setUpdatingApptId] = useState(null);
  const [updatingStepKey, setUpdatingStepKey] = useState(null);
  const [updatingUniId, setUpdatingUniId] = useState(null);
  const [summaryBusy, setSummaryBusy] = useState({});
  const [summaryTextByUser, setSummaryTextByUser] = useState({});
  const [dangerBusy, setDangerBusy] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('All');
  const [activeTab, setActiveTab] = useState('applicants');
  const [previewDoc, setPreviewDoc] = useState(null);

  const [blogForm, setBlogForm] = useState({
    title: '',
    country: 'Canada',
    category: 'Policy Update',
    image: '',
    para: '',
    content: '',
    link: '',
  });
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const adminToken = localStorage.getItem('adminToken');
    if (!adminToken) {
      navigate('/adminDashboard');
      return;
    }

    const fetchUsers = async () => {
      try {
        const response = await fetch(apiUrl('/user'), {
          headers: { Authorization: `Bearer ${adminToken}` },
        });
        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('adminToken');
          navigate('/adminDashboard');
          return;
        }
        if (!response.ok) throw new Error('Failed to fetch applicants');
        const data = await response.json();
        setUsers(data.users || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [navigate]);

  const handleAdminLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/adminDashboard');
  };

  const handleAppointmentStatusChange = async (userId, appointmentId, newStatus) => {
    if (updatingApptId === appointmentId) return;
    setUpdatingApptId(appointmentId);
    try {
      const response = await fetch(apiUrl(`/appointment/${appointmentId}`), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update appointment');
      }

      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === userId
            ? {
                ...user,
                appointments: user.appointments.map((appt) =>
                  appt._id === appointmentId ? { ...appt, status: newStatus } : appt
                ),
              }
            : user
        )
      );
      toast.success(`Appointment marked as ${newStatus}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUpdatingApptId(null);
    }
  };

  const handleStepStatusChange = async (userId, stepTitle, newStatus) => {
    const stepKey = `${userId}:${stepTitle}`;
    if (updatingStepKey === stepKey) return;
    setUpdatingStepKey(stepKey);
    try {
      const adminToken = localStorage.getItem('adminToken');
      const response = await fetch(apiUrl(`/users/${userId}/steps`), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ title: stepTitle, status: newStatus }),
      });

      const updatedData = await response.json();
      if (!response.ok) throw new Error(updatedData.message || 'Failed to update step');

      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === userId
            ? {
                ...user,
                steps: updatedData.steps || user.steps,
              }
            : user
        )
      );
      const summary = updatedData.summary;
      toast.success(
        summary
          ? `"${stepTitle}" → ${STATUS_LABELS[newStatus]} (${summary.percentage}% complete)`
          : `Updated "${stepTitle}"`
      );
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUpdatingStepKey(null);
    }
  };

  const handleUniversityStatusChange = async (userId, universityId, newStatus, note) => {
    if (updatingUniId === universityId) return;
    setUpdatingUniId(universityId);
    try {
      const response = await fetch(
        apiUrl(`/users/${userId}/shortlisted/${universityId}/status`),
        {
          method: 'PUT',
          headers: getAdminHeaders(),
          body: JSON.stringify({ status: newStatus, note: note || '' }),
        }
      );
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Failed to update university status');

      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === userId
            ? { ...user, shortlistedUniversities: data.shortlistedUniversities || user.shortlistedUniversities }
            : user
        )
      );
      toast.success(
        newStatus === 'selected'
          ? 'University marked SELECTED — it now appears in the user dashboard Selected University section'
          : `University status → ${UNIVERSITY_STATUS_LABELS[newStatus]} (visible on user dashboard)`
      );
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUpdatingUniId(null);
    }
  };

  const handleDeleteUniversity = async (userId, universityId, name) => {
    if (!window.confirm(`Delete "${name}" from this user's shortlisted universities?`)) return;
    setUpdatingUniId(universityId);
    try {
      const response = await fetch(
        apiUrl(`/users/${userId}/shortlisted/${universityId}`),
        { method: 'DELETE', headers: getAdminHeaders() }
      );
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Failed to delete university');
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === userId
            ? { ...user, shortlistedUniversities: data.shortlistedUniversities || [] }
            : user
        )
      );
      toast.success(`Deleted "${name}" from user's shortlist`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUpdatingUniId(null);
    }
  };

  const handleGenerateVisaSummary = async (userId) => {
    setSummaryBusy((prev) => ({ ...prev, [userId]: 'generate' }));
    try {
      const response = await fetch(apiUrl(`/users/${userId}/visa-summary/generate`), {
        method: 'POST',
        headers: getAdminHeaders(),
        body: JSON.stringify({}),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Failed to generate AI summary');
      setSummaryTextByUser((prev) => ({ ...prev, [userId]: data.visaSummary?.content || '' }));
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === userId ? { ...user, visaSummary: data.visaSummary } : user
        )
      );
      toast.success('AI draft generated from live application — review/edit, then Send to publish it on the user dashboard');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSummaryBusy((prev) => ({ ...prev, [userId]: '' }));
    }
  };

  const handleSendVisaSummary = async (userId) => {
    const currentUser = users.find((u) => u._id === userId);
    const content = (summaryTextByUser[userId] ?? currentUser?.visaSummary?.content ?? '').trim();
    if (!content) {
      toast.error('Generate the AI summary (or type one) before sending');
      return;
    }
    setSummaryBusy((prev) => ({ ...prev, [userId]: 'send' }));
    try {
      const headline = content.split('\n')[0]?.slice(0, 220) || '';
      const response = await fetch(apiUrl(`/users/${userId}/visa-summary/send`), {
        method: 'POST',
        headers: getAdminHeaders(),
        body: JSON.stringify({ content, headline }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Failed to send visa summary');
      setSummaryTextByUser((prev) => ({ ...prev, [userId]: data.visaSummary?.content || content }));
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === userId ? { ...user, visaSummary: data.visaSummary } : user
        )
      );
      toast.success('Visa summary sent — now visible in the user dashboard Visa Summary Report');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSummaryBusy((prev) => ({ ...prev, [userId]: '' }));
    }
  };

  const handleDeleteVisaSummary = async (userId) => {
    if (!window.confirm('Delete this visa summary? It will disappear from the user dashboard.')) return;
    setSummaryBusy((prev) => ({ ...prev, [userId]: 'delete' }));
    try {
      const response = await fetch(apiUrl(`/users/${userId}/visa-summary`), {
        method: 'DELETE',
        headers: getAdminHeaders(),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Failed to delete visa summary');
      setSummaryTextByUser((prev) => ({ ...prev, [userId]: '' }));
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === userId ? { ...user, visaSummary: data.visaSummary } : user
        )
      );
      toast.success('Visa summary deleted');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSummaryBusy((prev) => ({ ...prev, [userId]: '' }));
    }
  };

  const handleResetApplication = async (user) => {
    const userId = user._id;
    const ok = window.confirm(
      `Reset ALL application data for ${user.firstname} ${user.lastname}?\n\nThis deletes their shortlisted universities + call statuses, visa summary, uploaded documents and appointments, and resets their visa steps to the start. The user will have to do it all again. Their login account is kept.`
    );
    if (!ok) return;
    setDangerBusy(`${userId}:reset`);
    try {
      const response = await fetch(apiUrl(`/users/${userId}/reset-application`), {
        method: 'POST',
        headers: getAdminHeaders(),
        body: JSON.stringify({}),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Failed to reset application data');
      setSummaryTextByUser((prev) => ({ ...prev, [userId]: '' }));
      setUsers((prevUsers) =>
        prevUsers.map((u) =>
          u._id === userId
            ? {
                ...u,
                steps: data.steps || u.steps,
                shortlistedUniversities: data.shortlistedUniversities || [],
                visaSummary: data.visaSummary,
                appointments: [],
                documents: null,
              }
            : u
        )
      );
      toast.success('Application data reset — user has to start again');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDangerBusy(null);
    }
  };

  const handleDeleteUser = async (user) => {
    const userId = user._id;
    const first = window.confirm(
      `Delete ${user.firstname} ${user.lastname} and ALL of their application data (shortlists, documents, appointments, visa summary)?`
    );
    if (!first) return;
    if (!window.confirm('Are you sure? This cannot be undone. The user would need to register again from scratch.')) return;
    setDangerBusy(`${userId}:delete`);
    try {
      const response = await fetch(apiUrl(`/users/${userId}`), {
        method: 'DELETE',
        headers: getAdminHeaders(),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Failed to delete user');
      setUsers((prevUsers) => prevUsers.filter((u) => u._id !== userId));
      toast.success('User and all their data deleted');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDangerBusy(null);
    }
  };

  const handlePublishBlog = async (e) => {
    e.preventDefault();
    setPublishing(true);
    try {
      const res = await fetch(apiUrl('/blog'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(blogForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to publish briefing');
      toast.success('Immigration briefing published live to /blog!');
      setBlogForm({
        title: '',
        country: 'Canada',
        category: 'Policy Update',
        image: '',
        para: '',
        content: '',
        link: '',
      });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setPublishing(false);
    }
  };

  const stats = useMemo(() => {
    const totalApplicants = users.length;
    const pendingAppointments = users.reduce(
      (acc, u) => acc + (u.appointments || []).filter((a) => a.status === 'pending').length,
      0
    );
    const docsSubmitted = users.filter((u) => Boolean(u.documents)).length;
    const avgProgress = totalApplicants
      ? Math.round(
          users.reduce((acc, u) => acc + getTrackingSummary(u.steps, u.visaType).percentage, 0) /
            totalApplicants
        )
      : 0;
    return { totalApplicants, pendingAppointments, docsSubmitted, avgProgress };
  }, [users]);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesCountry =
        countryFilter === 'All' || u.destination?.toLowerCase() === countryFilter.toLowerCase();
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        `${u.firstname} ${u.lastname}`.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.visaType?.toLowerCase().includes(q);
      return matchesCountry && matchesSearch;
    });
  }, [users, countryFilter, searchQuery]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
        <MainNav />
        <div className="flex-grow flex flex-col items-center justify-center pt-20">
          <Plane className="w-12 h-12 text-[#0B1D3A] animate-bounce mb-3" />
          <p className="text-sm font-semibold text-slate-600">Loading Executive Command Center...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
        <MainNav />
        <div className="flex-grow flex items-center justify-center pt-24 p-6">
          <p className="text-rose-700 font-bold">Error: {error}</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <MainNav />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 space-y-8">
        {/* Royal Header */}
        <section className="royal-gradient rounded-3xl p-6 sm:p-8 text-white border border-[#D4AF37]/40 shadow-2xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#F3D97D]">
              Sovereign Operations Desk
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold mt-1">Admin Command Center</h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Manage visa milestones, review encrypted documents, approve consultations, and publish news briefings.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('applicants')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                activeTab === 'applicants'
                  ? 'royal-gold-gradient text-[#071327]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Users className="w-4 h-4" /> Applicants ({users.length})
            </button>
            <button
              onClick={() => setActiveTab('blog')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                activeTab === 'blog'
                  ? 'royal-gold-gradient text-[#071327]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Newspaper className="w-4 h-4" /> Publish News
            </button>
            <button
              onClick={handleAdminLogout}
              className="px-4 py-2.5 rounded-xl bg-rose-600/80 hover:bg-rose-600 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Lock
            </button>
          </div>
        </section>

        {/* KPI Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Users, label: 'Total Applicants', value: stats.totalApplicants },
            { icon: CalendarClock, label: 'Pending Appointments', value: stats.pendingAppointments },
            { icon: FileText, label: 'Document Vaults Active', value: stats.docsSubmitted },
            { icon: CheckCircle2, label: 'Avg Case Completion', value: `${stats.avgProgress}%` },
          ].map((kpi, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 border border-[#D4AF37]/30 shadow-sm flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl royal-gradient text-[#D4AF37] flex items-center justify-center shrink-0">
                <kpi.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold">{kpi.label}</p>
                <p className="text-2xl font-extrabold text-[#0B1D3A]">{kpi.value}</p>
              </div>
            </div>
          ))}
        </section>

        {activeTab === 'blog' ? (
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/40 shadow-xl max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-[#0B1D3A] mb-2 flex items-center gap-2">
              <PlusCircle className="w-6 h-6 text-[#D4AF37]" /> Publish Policy Briefing
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              New briefings appear immediately on the public Immigration News & Briefings feed.
            </p>
            <form onSubmit={handlePublishBlog} className="space-y-4">
              <input
                type="text"
                placeholder="Article Headline"
                value={blogForm.title}
                onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                required
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select
                  value={blogForm.country}
                  onChange={(e) => setBlogForm({ ...blogForm, country: e.target.value })}
                  className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                >
                  {['Canada', 'Australia', 'UK', 'USA', 'Global'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Category (e.g., Express Entry)"
                  value={blogForm.category}
                  onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                  className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                  required
                />
              </div>
              <input
                type="url"
                placeholder="Cover Image URL (https://...)"
                value={blogForm.image}
                onChange={(e) => setBlogForm({ ...blogForm, image: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                required
              />
              <input
                type="url"
                placeholder="Official Reference Link (https://...)"
                value={blogForm.link}
                onChange={(e) => setBlogForm({ ...blogForm, link: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                required
              />
              <textarea
                placeholder="Executive Summary (shown on card)"
                value={blogForm.para}
                onChange={(e) => setBlogForm({ ...blogForm, para: e.target.value })}
                rows={2}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                required
              />
              <textarea
                placeholder="Full Policy Briefing Body (shown in reader modal)"
                value={blogForm.content}
                onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                rows={4}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
              />
              <button
                type="submit"
                disabled={publishing}
                className="px-6 py-3 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm hover:brightness-110 transition cursor-pointer"
              >
                {publishing ? 'Publishing...' : 'Publish Article Live'}
              </button>
            </form>
          </section>
        ) : (
          <>
            {/* Search & Filter */}
            <section className="bg-white rounded-2xl p-4 border border-[#D4AF37]/30 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search applicants by name, email, or visa type..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {['All', 'Australia', 'Canada', 'UK', 'USA'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCountryFilter(c)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition ${
                      countryFilter === c
                        ? 'royal-gradient text-[#F3D97D]'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Globe2 className="w-3.5 h-3.5" /> {c}
                  </button>
                ))}
              </div>
            </section>

            {/* Applicants List */}
            <div className="space-y-8">
              {filteredUsers.map((user) => {
                const tracking = getTrackingSummary(user.steps, user.visaType);
                const sortedSteps = tracking.steps;
                const pct = tracking.percentage;

                return (
                  <div
                    key={user._id}
                    className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/40 shadow-lg space-y-6"
                  >
                    {/* User Header */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 border-b border-slate-100">
                      <div>
                        <h2 className="text-2xl font-bold text-[#0B1D3A]">
                          {user.firstname} {user.lastname}
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {user.email} • {user.phonenumber} • From {user.countryresidence}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3 py-1 rounded-full bg-amber-50 border border-[#D4AF37]/40 text-[#0B1D3A] text-xs font-bold">
                          {user.destination}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#9E1B24] text-xs font-bold">
                          {user.visaType}
                        </span>
                        <span className="px-3 py-1 rounded-full royal-gradient text-[#F3D97D] text-xs font-bold">
                          {pct}% Complete
                        </span>
                      </div>
                    </div>

                    {/* Full-way tracking summary */}
                    <div className="rounded-2xl bg-[#FAF8F5] border border-slate-200 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold mb-2">
                        <span className="text-emerald-700">
                          {tracking.completedCount} of {tracking.total} stages completed (green)
                        </span>
                        <span className="text-slate-600">
                          {tracking.isComplete
                            ? 'Application complete — Visa Issued'
                            : tracking.currentStep
                            ? `Currently at: Step ${tracking.currentStep.order} — ${tracking.currentStep.title}`
                            : ''}
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    {/* Steps */}
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1D3A] mb-1">
                        {user.visaType} — 9-Stage Application Milestones
                      </h3>
                      <p className="text-[11px] text-slate-500 mb-3">
                        Set a stage to Completed to turn it green — all earlier stages turn green too, and the applicant sees it live on their dashboard.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {sortedSteps.map((step) => {
                          const status = step.status || 'pending';
                          const stepKey = `${user._id}:${step.title}`;
                          const isUpdating = updatingStepKey === stepKey;
                          return (
                            <div
                              key={step.title}
                              className={`p-3 rounded-xl border text-xs transition ${
                                status === 'completed'
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-900 shadow-sm'
                                  : status === 'in_progress'
                                  ? 'bg-amber-50 border-[#D4AF37] text-amber-900'
                                  : 'bg-slate-50 border-slate-200 text-slate-700'
                              }`}
                            >
                              <div className="flex items-start gap-2.5">
                                <span
                                  className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-[11px] font-extrabold ${
                                    status === 'completed'
                                      ? 'bg-emerald-600 text-white'
                                      : status === 'in_progress'
                                      ? 'bg-[#D4AF37] text-[#071327]'
                                      : 'bg-slate-200 text-slate-500'
                                  }`}
                                >
                                  {status === 'completed' ? (
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                  ) : status === 'in_progress' ? (
                                    <Clock className="w-3.5 h-3.5" />
                                  ) : (
                                    step.order
                                  )}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <p className="font-bold leading-snug">
                                    {step.order}. {step.title}
                                  </p>
                                  {status === 'completed' && step.completedAt && (
                                    <p className="text-[10px] text-emerald-700 mt-0.5">
                                      Completed {new Date(step.completedAt).toLocaleDateString()}
                                    </p>
                                  )}
                                </div>
                                <span
                                  className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                    status === 'completed'
                                      ? 'bg-emerald-600 text-white'
                                      : status === 'in_progress'
                                      ? 'bg-[#D4AF37] text-[#071327]'
                                      : 'bg-slate-200 text-slate-500'
                                  }`}
                                >
                                  {STATUS_LABELS[status]}
                                </span>
                              </div>
                              <select
                                value={status}
                                disabled={isUpdating}
                                onChange={(e) =>
                                  handleStepStatusChange(user._id, step.title, e.target.value)
                                }
                                className={`mt-2.5 w-full p-2 rounded-lg bg-white text-xs font-semibold cursor-pointer disabled:opacity-50 ${
                                  status === 'completed'
                                    ? 'border border-emerald-400 text-emerald-800'
                                    : status === 'in_progress'
                                    ? 'border border-[#D4AF37] text-amber-800'
                                    : 'border border-slate-300 text-slate-700'
                                }`}
                                aria-label={`Status for ${step.title}`}
                              >
                                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                                  <option key={value} value={value}>
                                    {label}
                                  </option>
                                ))}
                              </select>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* AI Visa Summary */}
                    <div className="rounded-2xl border border-violet-300 bg-violet-50/60 p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1D3A] flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-violet-600" /> AI Visa Summary Report
                        </h3>
                        {(() => {
                          const vs = user.visaSummary || {};
                          const vsStatus = vs.status || 'none';
                          return vsStatus === 'sent' ? (
                            <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-bold">
                              Sent to user dashboard
                              {vs.sentAt ? ` • ${new Date(vs.sentAt).toLocaleDateString()}` : ''}
                            </span>
                          ) : vsStatus === 'draft' ? (
                            <span className="px-2.5 py-1 rounded-full bg-amber-500 text-white text-[11px] font-bold">
                              Draft — not visible to user yet
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-full bg-slate-200 text-slate-600 text-[11px] font-bold">
                              Not generated yet
                            </span>
                          );
                        })()}
                      </div>
                      <p className="text-[11px] text-slate-500 mb-3">
                        AI summarises what is happening right now — live milestone progress, university call / offer /
                        selection / rejection status, documents and appointments. Generate a draft, edit if needed, then
                        press <span className="font-bold">Send to User Dashboard</span> — only then does it appear in the
                        user&apos;s Visa Summary Report.
                      </p>
                      <textarea
                        value={summaryTextByUser[user._id] ?? user.visaSummary?.content ?? ''}
                        onChange={(e) =>
                          setSummaryTextByUser((prev) => ({ ...prev, [user._id]: e.target.value }))
                        }
                        rows={8}
                        placeholder="Click “Generate with AI” to draft a summary from this user's current application…"
                        className="w-full p-3 bg-white border border-violet-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
                      />
                      <div className="flex flex-wrap gap-2 mt-3">
                        <button
                          onClick={() => handleGenerateVisaSummary(user._id)}
                          disabled={Boolean(summaryBusy[user._id])}
                          className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                        >
                          <Sparkles className="w-4 h-4" />
                          {summaryBusy[user._id] === 'generate' ? 'Generating…' : 'Generate with AI'}
                        </button>
                        <button
                          onClick={() => handleSendVisaSummary(user._id)}
                          disabled={Boolean(summaryBusy[user._id]) || !(summaryTextByUser[user._id] ?? user.visaSummary?.content ?? '').trim()}
                          className="px-4 py-2 rounded-xl royal-gradient text-[#F3D97D] text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          <Send className="w-4 h-4" />
                          {summaryBusy[user._id] === 'send' ? 'Sending…' : 'Send to User Dashboard'}
                        </button>
                        {(user.visaSummary?.status === 'draft' || user.visaSummary?.status === 'sent') && (
                          <button
                            onClick={() => handleDeleteVisaSummary(user._id)}
                            disabled={Boolean(summaryBusy[user._id])}
                            className="px-4 py-2 rounded-xl bg-white border border-rose-300 text-rose-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                          >
                            <Trash2 className="w-4 h-4" />
                            {summaryBusy[user._id] === 'delete' ? 'Deleting…' : 'Delete Summary'}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Shortlisted Universities (Study Visa applicants only) */}
                    {isStudyVisa(user) && (
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1D3A] mb-1 flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-[#D4AF37]" />
                        Shortlisted Universities ({(user.shortlistedUniversities || []).length})
                      </h3>
                      <p className="text-[11px] text-slate-500 mb-3">
                        Set each university&apos;s call status below — including Offer Received, Selected and Rejected.
                        It reflects instantly on the user dashboard. Marking one Selected downgrades any previously
                        selected university to Offer Received. Regenerate the AI summary afterwards to include it.
                      </p>
                      {user.shortlistedUniversities && user.shortlistedUniversities.length > 0 ? (
                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {user.shortlistedUniversities.map((college) => (
                              <AdminUniversityCard
                                key={college._id || `${college.name}-${college.degree}`}
                                college={college}
                                user={user}
                                busy={updatingUniId === college._id}
                                onStatusChange={handleUniversityStatusChange}
                                onDelete={handleDeleteUniversity}
                              />
                            ))}
                          </div>
                          {user.phonenumber && (
                            <a
                              href={`tel:${user.phonenumber}`}
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
                            >
                              <Phone className="w-3.5 h-3.5" /> Call {user.firstname} about shortlist ({user.phonenumber})
                            </a>
                          )}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400 italic">No universities shortlisted yet.</p>
                      )}
                    </div>
                    )}

                    {/* Appointments */}
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1D3A] mb-3">
                        Appointments ({(user.appointments || []).length})
                      </h3>
                      {user.appointments && user.appointments.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          {user.appointments.map((appt) => (
                            <div
                              key={appt._id}
                              className="p-4 rounded-2xl bg-[#FAF8F5] border border-slate-200 text-xs space-y-2"
                            >
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-sm text-[#0B1D3A]">{appt.service}</span>
                                <span className="font-bold uppercase text-[#9E1B24]">{appt.status}</span>
                              </div>
                              <p className="text-slate-600">
                                {appt.country} • {new Date(appt.date).toLocaleDateString()} ({appt.time})
                              </p>
                              <select
                                value={appt.status}
                                disabled={updatingApptId === appt._id}
                                onChange={(e) =>
                                  handleAppointmentStatusChange(user._id, appt._id, e.target.value)
                                }
                                className="w-full p-2 rounded-lg bg-white border border-slate-300 text-xs font-semibold"
                              >
                                {['pending', 'confirmed', 'completed', 'cancelled'].map((s) => (
                                  <option key={s} value={s}>
                                    {s.charAt(0).toUpperCase() + s.slice(1)}
                                  </option>
                                ))}
                              </select>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400 italic">No appointments booked.</p>
                      )}
                    </div>

                    {/* Documents */}
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1D3A] mb-3">
                        Uploaded Documents
                      </h3>
                      {user.documents?.documents ? (
                        <div className="flex flex-wrap gap-3">
                          {Object.entries(user.documents.documents).map(([docType, docUrl]) => (
                            <button
                              key={docType}
                              onClick={() => setPreviewDoc({ name: docType, url: docUrl })}
                              className="px-3.5 py-2 rounded-xl bg-amber-50 border border-[#D4AF37]/40 text-xs font-bold text-[#0B1D3A] hover:bg-[#D4AF37]/20 transition flex items-center gap-1.5 cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5 text-[#9E1B24]" />
                              {docType.replace(/([A-Z])/g, ' $1').trim()}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400 italic">No documents submitted yet.</p>
                      )}
                    </div>

                    {/* Delete / Reset this user's stuff */}
                    <div className="rounded-2xl border border-rose-300 bg-rose-50/70 p-4 sm:p-5">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-rose-800 mb-1 flex items-center gap-1.5">
                        <Trash2 className="w-4 h-4" /> Delete / Reset This User&apos;s Application
                      </h3>
                      <p className="text-[11px] text-slate-600 mb-3">
                        <span className="font-bold">Reset application data</span> clears everything below (shortlisted
                        universities, call statuses, visa summary, documents, appointments) and resets the visa steps —
                        the user keeps their login but has to do it all again. <span className="font-bold">Delete user</span>{' '}
                        removes the account entirely.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => handleResetApplication(user)}
                          disabled={dangerBusy === `${user._id}:reset`}
                          className="px-4 py-2 rounded-xl bg-white border border-rose-400 text-rose-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                        >
                          <RotateCcw className="w-4 h-4" />
                          {dangerBusy === `${user._id}:reset` ? 'Resetting…' : 'Reset Application Data (User Starts Again)'}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user)}
                          disabled={dangerBusy === `${user._id}:delete`}
                          className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                        >
                          <Trash2 className="w-4 h-4" />
                          {dangerBusy === `${user._id}:delete` ? 'Deleting…' : 'Delete User & All Data'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </main>

      {/* Document Lightbox Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 border border-[#D4AF37]/50 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#0B1D3A]">
                {previewDoc.name.replace(/([A-Z])/g, ' $1').trim()}
              </h3>
              <button
                onClick={() => setPreviewDoc(null)}
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={previewDoc.url}
              alt={previewDoc.name}
              className="w-full max-h-96 object-contain rounded-xl border border-slate-200 bg-slate-50"
            />
            <div className="flex justify-end gap-3">
              <a
                href={previewDoc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl royal-gradient text-[#F3D97D] text-xs font-bold flex items-center gap-1.5"
              >
                Open Full File <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" style={{ top: '85px' }} autoClose={2500} />
      <Footer />
    </div>
  );
};

export default Admin;