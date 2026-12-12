import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator, Award, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

const EligibilityCalculator = () => {
  const navigate = useNavigate();
  const [country, setCountry] = useState('Canada');
  const [age, setAge] = useState(27);
  const [education, setEducation] = useState('Masters');
  const [english, setEnglish] = useState('8.0');
  const [experience, setExperience] = useState(3);
  const [hasJobOffer, setHasJobOffer] = useState(false);

  const evaluation = useMemo(() => {
    if (country === 'Canada') {
      // Express Entry CRS-inspired realistic scoring out of 600 base (+ job/nomination)
      const agePts = age >= 20 && age <= 29 ? 110 : age <= 35 ? 85 : age <= 42 ? 55 : 25;
      const eduPts =
        education === 'PhD' ? 150 : education === 'Masters' ? 135 : education === 'Bachelors' ? 120 : 60;
      const engPts =
        english === '8.0' ? 136 : english === '7.5' ? 116 : english === '7.0' ? 96 : 68;
      const expPts = experience >= 5 ? 80 : experience >= 3 ? 64 : experience >= 1 ? 40 : 0;
      const transferPts = english >= '7.5' && experience >= 3 ? 50 : 25;
      const bonus = hasJobOffer ? 50 : 0;
      const score = agePts + eduPts + engPts + expPts + transferPts + bonus;
      const max = 600;
      const pct = Math.min(100, Math.round((score / max) * 100));
      const tier =
        score >= 475 ? 'Highly Competitive (Express Entry Ready)' : score >= 410 ? 'Strong Candidate (PNP / Targeted Draws)' : 'Foundation Building (Boost IELTS or Experience)';
      const pathway =
        score >= 475
          ? 'Express Entry — Federal Skilled Worker (FSW)'
          : 'Provincial Nominee Program (PNP) or Study-to-PR';
      return { score, max, pct, label: 'Estimated CRS Score', tier, pathway };
    }

    if (country === 'Australia') {
      const agePts = age >= 25 && age <= 32 ? 30 : age >= 18 && age <= 39 ? 25 : 15;
      const eduPts = education === 'PhD' ? 20 : education === 'Masters' || education === 'Bachelors' ? 15 : 10;
      const engPts = english === '8.0' ? 20 : english === '7.0' || english === '7.5' ? 10 : 0;
      const expPts = experience >= 8 ? 15 : experience >= 5 ? 10 : experience >= 3 ? 5 : 0;
      const bonus = hasJobOffer ? 15 : 5; // State/sponsor boost
      const score = agePts + eduPts + engPts + expPts + bonus;
      const max = 100;
      const pct = Math.min(100, score);
      const tier =
        score >= 75 ? 'Invitation Priority (Subclass 189 / 190)' : score >= 65 ? 'Meets Minimum SkillSelect Threshold (65+)' : 'Below 65 Threshold — Target IELTS 8.0 or State Sponsorship';
      const pathway = score >= 75 ? 'Skilled Independent Subclass 189' : 'Skilled Nominated Subclass 190';
      return { score, max, pct, label: 'SkillSelect Points', tier, pathway };
    }

    if (country === 'UK') {
      const eduPts = education === 'PhD' ? 20 : education === 'Masters' ? 10 : 0;
      const engPts = english >= '6.5' ? 10 : 0;
      const expPts = experience >= 3 ? 20 : 10;
      const jobPts = hasJobOffer ? 40 : 10;
      const score = 20 + eduPts + engPts + expPts + jobPts;
      const max = 100;
      const pct = Math.min(100, score);
      const tier =
        score >= 70 ? 'Eligible for UK Skilled Worker / Global Talent' : 'Strong Study / Graduate Route Candidate';
      const pathway = hasJobOffer ? 'UK Skilled Worker Visa (5-Yr ILR Route)' : 'UK Global Talent / Student Graduate Route';
      return { score, max, pct, label: 'UK Points Readiness', tier, pathway };
    }

    // USA
    const eduPts = education === 'PhD' ? 35 : education === 'Masters' ? 28 : education === 'Bachelors' ? 20 : 10;
    const expPts = experience >= 5 ? 25 : experience >= 2 ? 15 : 5;
    const engPts = english >= '7.0' ? 15 : 10;
    const jobPts = hasJobOffer ? 25 : 10;
    const score = eduPts + expPts + engPts + jobPts;
    const max = 100;
    const pct = Math.min(100, score);
    const tier =
      score >= 75 ? 'Strong H-1B / EB-2 NIW Profile' : 'Recommended: U.S. Master’s (STEM OPT) or L-1 Pathway';
    const pathway =
      education === 'Masters' || education === 'PhD'
        ? 'EB-2 National Interest Waiver (NIW) / H-1B Master’s Cap'
        : 'F-1 STEM OPT Study Route or H-1B Specialty';
    return { score, max, pct, label: 'U.S. Readiness Index', tier, pathway };
  }, [country, age, education, english, experience, hasJobOffer]);

  const routeMap = {
    Canada: '/Canada/PR-Canada',
    Australia: '/Australia/PR-Australia',
    UK: '/UK/PR-UK',
    USA: '/USA/PR-USA',
  };

  return (
    <section id="eligibility" className="py-20 px-4 sm:px-6 lg:px-8 royal-gradient relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#F3D97D] text-xs font-bold uppercase tracking-widest mb-3">
            <Calculator className="w-3.5 h-3.5" /> Interactive Diagnostic Tool
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            Global Visa & CRS Eligibility Estimator
          </h2>
          <p className="text-slate-300 mt-3 text-base">
            Benchmark your immigration profile in seconds and unlock tailored visa pathways.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls */}
          <div className="lg:col-span-7 bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/40 shadow-2xl space-y-6">
            {/* Country Tabs */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Target Sovereign Destination
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {['Canada', 'Australia', 'UK', 'USA'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCountry(c)}
                    className={`py-2.5 px-4 rounded-xl text-sm font-bold transition cursor-pointer border ${
                      country === c
                        ? 'royal-gradient text-[#F3D97D] border-[#D4AF37] shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#D4AF37]/60'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders & Selects */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <div className="flex justify-between text-sm font-semibold text-[#0B1D3A] mb-1.5">
                  <span>Applicant Age</span>
                  <span className="text-[#9E1B24] font-bold">{age} yrs</span>
                </div>
                <input
                  type="range"
                  min={18}
                  max={50}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full accent-[#0B1D3A] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold text-[#0B1D3A] mb-1.5">
                  <span>Skilled Experience</span>
                  <span className="text-[#9E1B24] font-bold">{experience} yrs</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={experience}
                  onChange={(e) => setExperience(Number(e.target.value))}
                  className="w-full accent-[#0B1D3A] cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0B1D3A] mb-1.5">
                  Highest Education
                </label>
                <select
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                >
                  <option value="HighSchool">High School / Diploma</option>
                  <option value="Bachelors">Bachelor&apos;s Degree</option>
                  <option value="Masters">Master&apos;s Degree</option>
                  <option value="PhD">Doctorate (PhD)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0B1D3A] mb-1.5">
                  English Proficiency (IELTS Equiv.)
                </label>
                <select
                  value={english}
                  onChange={(e) => setEnglish(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                >
                  <option value="6.0">IELTS 6.0 (Competent)</option>
                  <option value="6.5">IELTS 6.5 (Good)</option>
                  <option value="7.0">IELTS 7.0 (Proficient)</option>
                  <option value="7.5">IELTS 7.5 (High)</option>
                  <option value="8.0">IELTS 8.0+ / CLB 9+ (Superior)</option>
                </select>
              </div>
            </div>

            <label className="flex items-center justify-between p-4 rounded-2xl bg-amber-50/70 border border-[#D4AF37]/40 cursor-pointer">
              <div>
                <p className="text-sm font-bold text-[#0B1D3A]">Valid Job Offer / Sponsorship / Nomination</p>
                <p className="text-xs text-slate-600">Boosts Express Entry, UK Skilled, or Australian State points</p>
              </div>
              <input
                type="checkbox"
                checked={hasJobOffer}
                onChange={(e) => setHasJobOffer(e.target.checked)}
                className="w-5 h-5 accent-[#9E1B24] cursor-pointer"
              />
            </label>
          </div>

          {/* Live Score Output */}
          <div className="lg:col-span-5 bg-[#071327]/90 border border-[#D4AF37]/50 rounded-3xl p-7 sm:p-8 shadow-2xl flex flex-col justify-between text-white">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-[#F3D97D]">
                  {evaluation.label}
                </span>
                <Award className="w-6 h-6 text-[#D4AF37]" />
              </div>

              {/* Progress Gauge */}
              <div className="flex items-center gap-6 mb-6">
                <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                  <svg className="w-28 h-28 -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,0.12)" strokeWidth="10" fill="none" />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      stroke="#D4AF37"
                      strokeWidth="10"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={326.7}
                      strokeDashoffset={326.7 - (326.7 * evaluation.pct) / 100}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <p className="text-2xl font-extrabold text-white">{evaluation.score}</p>
                    <p className="text-[10px] text-slate-300">/ {evaluation.max}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">Readiness Tier</p>
                  <p className="text-base sm:text-lg font-bold text-[#F3D97D] mt-1">{evaluation.tier}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 mb-6">
                <p className="text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Recommended Pathway
                </p>
                <p className="text-sm font-bold text-white flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  {evaluation.pathway}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => navigate(routeMap[country])}
                className="py-3 px-4 rounded-xl royal-gold-gradient text-[#071327] font-bold text-sm hover:brightness-105 transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                View {country} Visas <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/appointment')}
                className="py-3 px-4 rounded-xl bg-white/10 border border-[#D4AF37]/40 text-white font-semibold text-sm hover:bg-white/20 transition cursor-pointer"
              >
                Book Strategy Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EligibilityCalculator;
