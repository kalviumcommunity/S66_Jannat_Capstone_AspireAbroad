import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import MainNav from '../components/MainNav';
import Footer from '../components/Footer';
import { apiUrl, getAuthHeaders } from '../config/api';
import { Upload, CheckCircle2, FileText, ShieldCheck } from 'lucide-react';

const visaDocuments = {
  Tourist: [
    'Passport',
    'ApplicationForm',
    'Photograph',
    'FrequentTravelProof',
    'FinancialStabilityProof',
    'AccommodationTravelDetails',
    'PurposeOfVisitLetter',
  ],
  Work: [
    'Passport',
    'ApplicationForm',
    'Photograph',
    'WorkExperience',
    'EducationExperience',
    'MedicalExam',
    'Skills',
    'EnglishTestScore',
    'GovernmentAgreement',
    'EmployerSponsorship',
    'ProofOfFunds',
    'RelationProof',
    'ExpressionOfInterest',
    'PointsTest',
  ],
  Study: ['Passport', 'ApplicationForm', 'Photograph', 'AdmissionLetter', 'TuitionFeeReceipt', 'Sop'],
  Permanent: [
    'Passport',
    'ApplicationForm',
    'Photograph',
    'ResidencyProof',
    'BackgroundCheck',
    'EducationalDocuments',
    'LanguageTest',
    'PoliceClearance',
    'MarriageFamilyProof',
    'ProofOfFunds',
    'ExpressionOfInterest',
  ],
};

const Documents = () => {
  const { id: visaTypeParam } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ user: '', visaType: '' });
  const [fileInputs, setFileInputs] = useState({});
  const [requiredDocs, setRequiredDocs] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const userID = localStorage.getItem('userID');
    const token = localStorage.getItem('Token');
    if (!userID || !token) {
      navigate('/enroll');
      return;
    }
    setFormData((prev) => ({ ...prev, user: userID }));
    if (visaTypeParam && visaDocuments[visaTypeParam]) {
      setFormData((prev) => ({ ...prev, visaType: visaTypeParam }));
      setRequiredDocs(visaDocuments[visaTypeParam]);
    }
  }, [visaTypeParam, navigate]);

  const handleFileChange = (e, docType) => {
    const file = e.target.files[0];
    if (file) {
      setFileInputs((prev) => ({ ...prev, [docType]: file }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    try {
      const convertToBase64 = (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });

      const filesAsBase64 = {};
      for (const doc in fileInputs) {
        if (fileInputs[doc]) {
          filesAsBase64[doc] = await convertToBase64(fileInputs[doc]);
        }
      }

      const res = await fetch(apiUrl('/upload-documents'), {
        method: 'POST',
        headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          user: formData.user,
          visaType: formData.visaType,
          files: filesAsBase64,
        }),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message || 'Upload failed.');

      toast.success('Documents uploaded to your Vault!');
      setSubmitted(true);
      setTimeout(() => navigate('/profile'), 1500);
    } catch (err) {
      toast.error(err.message || 'Something went wrong. Try again.');
    } finally {
      setUploading(false);
    }
  };

  const selectedCount = Object.keys(fileInputs).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <MainNav />

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 sm:px-6 pt-28 pb-16">
        <div className="bg-white rounded-3xl shadow-2xl border border-[#D4AF37]/40 overflow-hidden">
          <div className="royal-gradient p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#F3D97D] text-xs font-bold uppercase tracking-widest mb-2">
                <ShieldCheck className="w-3.5 h-3.5" /> Encrypted Vault Submission
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold">
                {visaTypeParam} Visa Document Submission
              </h1>
            </div>
            <div className="bg-white/10 rounded-2xl px-4 py-2.5 text-center border border-white/10">
              <p className="text-[11px] uppercase text-slate-300">Files Ready</p>
              <p className="text-lg font-extrabold text-[#F3D97D]">
                {selectedCount} / {requiredDocs.length}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
                <h3 className="text-2xl font-bold text-[#0B1D3A]">Dossier Uploaded Successfully</h3>
                <p className="text-sm text-slate-600">Redirecting to your Document Vault...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {requiredDocs.map((doc) => {
                    const selected = fileInputs[doc];
                    return (
                      <div
                        key={doc}
                        className={`p-4 rounded-2xl border transition ${
                          selected
                            ? 'bg-emerald-50/50 border-emerald-300'
                            : 'bg-[#FAF8F5] border-slate-200'
                        }`}
                      >
                        <label
                          htmlFor={doc}
                          className="flex items-center justify-between text-sm font-bold text-[#0B1D3A] mb-2"
                        >
                          <span className="flex items-center gap-1.5">
                            <FileText className="w-4 h-4 text-[#D4AF37]" />
                            {doc.replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                          {selected && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                        </label>
                        <input
                          type="file"
                          name={doc}
                          id={doc}
                          onChange={(e) => handleFileChange(e, doc)}
                          className="w-full text-xs text-slate-600 file:mr-2.5 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#0B1D3A] file:text-[#F3D97D] file:font-semibold hover:file:brightness-110 cursor-pointer"
                          required
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={uploading}
                    className="px-8 py-3.5 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm hover:brightness-110 transition flex items-center gap-2 shadow-xl cursor-pointer disabled:opacity-60"
                  >
                    <Upload className="w-4 h-4" />
                    {uploading ? 'Encrypting & Uploading...' : 'Submit All Documents'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      <ToastContainer position="top-right" style={{ top: '85px' }} autoClose={2500} />
      <Footer />
    </div>
  );
};

export default Documents;
