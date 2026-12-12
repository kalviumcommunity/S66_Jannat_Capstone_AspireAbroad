import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Ausbac from '../assets/AustraliaBackground.webp';
import Canbac from '../assets/CanadaBackground.webp';
import UK from '../assets/UKBackground.webp';
import USA from '../assets/USABackground.webp';
import CountryNav from '../components/CountryNav';
import Footer from '../components/Footer';
import { CheckCircle2, ArrowRight, ArrowLeft, GraduationCap } from 'lucide-react';

const VisaApplication = () => {
  const { country } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const backgroundImage = () => {
    switch (country) {
      case 'Australia':
        return Ausbac;
      case 'Canada':
        return Canbac;
      case 'UK':
        return UK;
      case 'USA':
        return USA;
      default:
        return Ausbac;
    }
  };

  const enrollmentDocLabel = {
    Australia: 'Confirmation of Enrollment (CoE) from an Australian institution',
    Canada: 'Letter of Acceptance (LOA) & Provincial Attestation Letter (PAL)',
    UK: 'Confirmation of Acceptance for Studies (CAS) from a UK sponsor',
    USA: 'Form I-20 issued by a SEVP-certified U.S. university',
  }[country] || 'Official Admission Letter from your destination institution';

  const visaProcess = [
    {
      title: `Step 1: ${country} Student Visa Overview`,
      description: (
        <div className="space-y-3 text-sm sm:text-base text-slate-600">
          <p>
            Begin your {country} student visa journey by verifying your admission offer and preparing accurate personal, academic, and financial disclosures.
          </p>
          <p>
            Our concierge ensures every entry aligns with {country} immigration authority guidelines to avoid unnecessary processing delays.
          </p>
        </div>
      ),
    },
    {
      title: 'Step 2: Core Eligibility Criteria',
      description: (
        <ul className="space-y-2.5 text-sm sm:text-base text-slate-700">
          {[
            'Valid passport with at least 6 months validity remaining',
            enrollmentDocLabel,
            `Proof of sufficient liquid funds for tuition & living in ${country}`,
            'Medical examination & police character clearance',
            'Verified English proficiency score (IELTS / PTE / TOEFL)',
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: 'Step 3: Document Vault Checklist',
      description: (
        <ul className="space-y-2.5 text-sm sm:text-base text-slate-700">
          {[
            'Passport bio-data & travel stamp pages',
            enrollmentDocLabel,
            'Tuition fee payment receipt & financial sponsorship statements',
            'Statement of Purpose (SOP) tailored to your study plan',
            'English proficiency scorecard & academic transcripts',
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  const handleApplyClick = () => {
    const token = localStorage.getItem('Token');
    if (!token) {
      navigate('/enroll');
      return;
    }
    navigate('/documents/Study');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] relative">
      <div
        className="fixed inset-0 bg-cover bg-center opacity-15 pointer-events-none"
        style={{ backgroundImage: `url(${backgroundImage()})` }}
      />
      <div className="relative z-10 flex flex-col min-h-screen">
        <CountryNav name={country} />

        <main className="flex-grow flex items-center justify-center p-4 sm:p-8">
          <div className="bg-white rounded-3xl shadow-2xl border border-[#D4AF37]/40 p-7 sm:p-10 max-w-2xl w-full">
            <div className="flex items-center justify-between mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-[#D4AF37]/40 text-xs font-bold text-[#0B1D3A]">
                <GraduationCap className="w-3.5 h-3.5 text-[#D4AF37]" /> {country} Study Route
              </span>
              <span className="text-xs font-bold text-slate-500">
                Step {step} of {visaProcess.length}
              </span>
            </div>

            <div className="w-full h-2 bg-slate-100 rounded-full mb-8 overflow-hidden">
              <div
                className="h-full royal-gold-gradient rounded-full transition-all duration-300"
                style={{ width: `${(step / visaProcess.length) * 100}%` }}
              />
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1D3A] mb-4">
              {visaProcess[step - 1].title}
            </h2>
            <div className="min-h-[170px]">{visaProcess[step - 1].description}</div>

            <div className="mt-8 flex justify-between items-center gap-4 pt-6 border-t border-slate-100">
              <button
                onClick={() => step > 1 && setStep(step - 1)}
                className={`px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm flex items-center gap-1.5 cursor-pointer ${
                  step === 1 ? 'invisible' : 'hover:bg-slate-50'
                }`}
              >
                <ArrowLeft className="w-4 h-4" /> Previous
              </button>
              <button
                onClick={step === visaProcess.length ? handleApplyClick : () => setStep(step + 1)}
                className="px-6 py-2.5 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm hover:brightness-110 transition flex items-center gap-2 cursor-pointer"
              >
                {step === visaProcess.length ? 'Upload Study Documents' : 'Continue'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default VisaApplication;