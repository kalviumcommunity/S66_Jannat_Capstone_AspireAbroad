import { useState, useEffect } from 'react';
import Footer from '../components/Footer';
import MainNav from '../components/MainNav';
import { Link, useNavigate } from 'react-router-dom';
import { apiUrl, getAuthHeaders } from '../config/api';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  FileText,
  Upload,
  CheckCircle2,
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  Plane,
} from 'lucide-react';

const visaToParam = {
  'Tourist Visa': 'Tourist',
  'Study Visa': 'Study',
  'Work Visa': 'Work',
  'Permanent Residence': 'Permanent',
};

function Profile() {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userDetails, setUserDetails] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [editing, setEditing] = useState({});
  const [updatingKey, setUpdatingKey] = useState(null);

  const userId = localStorage.getItem('userID');
  const token = localStorage.getItem('Token');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!userId || !token) {
      setLoading(false);
      return;
    }
    loadProfileAndDocs();
  }, [userId, token]);

  const loadProfileAndDocs = async () => {
    setLoading(true);
    try {
      const [userRes, docRes] = await Promise.all([
        fetch(apiUrl(`/getUser/${userId}`), { headers: getAuthHeaders() }),
        fetch(apiUrl(`/user-documents/${userId}`), { headers: getAuthHeaders() }),
      ]);

      if (userRes.ok) {
        const uData = await userRes.json();
        setUserDetails(uData);
      }

      if (docRes.ok) {
        const dData = await docRes.json();
        setDocuments(dData.documents || []);
        if (!userDetails && dData.documents?.[0]?.user) {
          setUserDetails(dData.documents[0].user);
        }
      }
    } catch (err) {
      console.error('Error loading profile:', err);
      toast.error('Unable to load your profile data.');
    } finally {
      setLoading(false);
    }
  };

  const isImage = (url) => /\.(jpg|jpeg|png|gif|webp)(\?|$)/i.test(url || '');

  const filteredDocuments =
    activeTab === 'all'
      ? documents
      : documents.filter((doc) => doc.visaType.toLowerCase().includes(activeTab));

  const handleFileChange = (e, docId, docName) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setEditing((prev) => ({
        ...prev,
        [docId]: {
          ...(prev[docId] || {}),
          [docName]: reader.result,
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleUpdate = async (docId, docName) => {
    const base64 = editing[docId]?.[docName];
    if (!base64) {
      toast.info('Please choose a replacement file first.');
      return;
    }

    setUpdatingKey(`${docId}-${docName}`);
    try {
      const res = await fetch(apiUrl(`/update-documents/${docId}`), {
        method: 'PUT',
        headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ files: { [docName]: base64 } }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Update failed');

      toast.success(`${docName} updated in your Vault!`);
      setEditing((prev) => ({
        ...prev,
        [docId]: { ...(prev[docId] || {}), [docName]: null },
      }));
      loadProfileAndDocs();
    } catch (err) {
      toast.error(err.message || 'Error updating document');
    } finally {
      setUpdatingKey(null);
    }
  };

  const defaultDocType = visaToParam[userDetails?.visaType] || 'Study';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <MainNav />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 space-y-8">
        {!userId || !token ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-[#D4AF37]/40 shadow-xl max-w-lg mx-auto">
            <h2 className="text-2xl font-bold text-[#0B1D3A] mb-2">Sign In Required</h2>
            <p className="text-sm text-slate-600 mb-6">
              Please sign in to inspect your sovereign profile and encrypted Document Vault.
            </p>
            <button
              onClick={() => navigate('/stepIn')}
              className="px-6 py-3 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm cursor-pointer"
            >
              Step In Now
            </button>
          </div>
        ) : (
          <>
            {/* Profile Card */}
            {userDetails && (
              <section className="royal-gradient text-white rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/40 shadow-2xl flex flex-col md:flex-row items-center md:items-start gap-6">
                <img
                  src={
                    userDetails.avatar ||
                    'https://cdn1.iconfinder.com/data/icons/website-internet/48/website_-_male_user-512.png'
                  }
                  alt="User Avatar"
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-[#D4AF37] bg-white object-cover shadow-xl"
                />
                <div className="flex-1 text-center md:text-left">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#F3D97D] text-[11px] font-bold uppercase tracking-widest mb-2">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Applicant Profile
                  </span>
                  <h1 className="text-2xl sm:text-4xl font-bold">
                    {userDetails.firstname} {userDetails.lastname}
                  </h1>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4 text-xs text-slate-200">
                    <div className="bg-white/10 rounded-xl p-3">
                      <p className="text-slate-400">Email</p>
                      <p className="font-semibold truncate">{userDetails.email}</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3">
                      <p className="text-slate-400">Phone</p>
                      <p className="font-semibold">{userDetails.phonenumber}</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3">
                      <p className="text-slate-400">Target Destination</p>
                      <p className="font-semibold text-[#F3D97D]">{userDetails.destination}</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3">
                      <p className="text-slate-400">Visa Pathway</p>
                      <p className="font-semibold text-[#F3D97D]">{userDetails.visaType}</p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Vault Header & Tabs */}
            <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold text-[#0B1D3A]">Encrypted Document Vault</h2>
                <p className="text-sm text-slate-600">
                  Manage, preview, and update your visa supporting records anytime.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['all', 'tourist', 'study', 'work', 'permanent'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition cursor-pointer ${
                      activeTab === tab
                        ? 'royal-gradient text-[#F3D97D]'
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-[#D4AF37]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
                <Link
                  to={`/documents/${defaultDocType}`}
                  className="px-4 py-1.5 rounded-xl bg-[#9E1B24] text-white text-xs font-bold hover:brightness-110 transition flex items-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5" /> Upload New Set
                </Link>
              </div>
            </section>

            {/* Documents Grid */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <Plane className="w-10 h-10 text-[#0B1D3A] animate-bounce mb-2" />
                <p className="text-sm text-slate-600">Decrypting your Document Vault...</p>
              </div>
            ) : filteredDocuments.length > 0 ? (
              <div className="space-y-8">
                {filteredDocuments.map((doc) => (
                  <div
                    key={doc._id}
                    className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/35 shadow-lg"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-100">
                      <h3 className="text-xl font-bold text-[#0B1D3A] font-editorial">
                        {doc.visaType} Visa Dossier
                      </h3>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />{' '}
                        {Object.keys(doc.documents || {}).length} Files Uploaded
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {Object.entries(doc.documents || {}).map(([docName, fileUrl]) => {
                        const busy = updatingKey === `${doc._id}-${docName}`;
                        return (
                          <div
                            key={docName}
                            className="rounded-2xl border border-slate-200 bg-[#FAF8F5] p-4 flex flex-col justify-between gap-3"
                          >
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <p className="font-bold text-sm text-[#0B1D3A]">
                                  {docName.replace(/([A-Z])/g, ' $1').trim()}
                                </p>
                                <a
                                  href={fileUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs font-semibold text-[#9E1B24] hover:underline flex items-center gap-1"
                                >
                                  Open <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>

                              {isImage(fileUrl) ? (
                                <img
                                  src={fileUrl}
                                  alt={docName}
                                  className="w-full h-44 object-cover rounded-xl border border-slate-200 bg-white"
                                />
                              ) : (
                                <div className="w-full h-44 rounded-xl border border-dashed border-[#D4AF37]/50 bg-white flex flex-col items-center justify-center text-slate-500 p-4 text-center">
                                  <FileText className="w-10 h-10 text-[#D4AF37] mb-2" />
                                  <p className="text-xs font-semibold text-[#0B1D3A]">
                                    Document Stored Securely
                                  </p>
                                  <a
                                    href={fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs text-[#9E1B24] underline mt-1"
                                  >
                                    View File
                                  </a>
                                </div>
                              )}
                            </div>

                            <div className="pt-2 border-t border-slate-200 space-y-2">
                              <input
                                type="file"
                                accept="image/*,.pdf"
                                onChange={(e) => handleFileChange(e, doc._id, docName)}
                                className="text-xs w-full text-slate-600 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:bg-slate-200 file:text-xs file:font-semibold hover:file:bg-slate-300"
                              />
                              <button
                                onClick={() => handleUpdate(doc._id, docName)}
                                disabled={busy}
                                className="w-full py-2 rounded-xl royal-gradient text-[#F3D97D] text-xs font-bold hover:brightness-110 transition cursor-pointer disabled:opacity-60"
                              >
                                {busy ? 'Uploading...' : 'Replace File'}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-10 text-center border border-[#D4AF37]/30 shadow-lg">
                <FileText className="w-12 h-12 text-[#D4AF37] mx-auto mb-3" />
                <h3 className="text-xl font-bold text-[#0B1D3A] mb-1">No Documents Uploaded Yet</h3>
                <p className="text-sm text-slate-600 mb-6">
                  Submit your {userDetails?.visaType || 'visa'} documents to begin case verification.
                </p>
                <Link
                  to={`/documents/${defaultDocType}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm"
                >
                  Upload {defaultDocType} Documents <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}

            <div className="text-center pt-4">
              <Link
                to="/payment"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl royal-gold-gradient text-[#071327] font-extrabold text-sm shadow-xl hover:brightness-105 transition"
              >
                Proceed to Visa Fee Payment <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </>
        )}
      </main>

      <ToastContainer position="top-right" style={{ top: '85px' }} autoClose={2500} />
      <Footer />
    </div>
  );
}

export default Profile;
