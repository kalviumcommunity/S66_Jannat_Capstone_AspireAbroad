import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { HashLink } from 'react-router-hash-link';
import { Link } from 'react-router-dom';
import { Crown, ArrowRight, Calculator, ShieldCheck, Globe2, Award, Clock } from 'lucide-react';
import video1 from '../assets/video1.mp4';
import video2 from '../assets/video2.mp4';
import video3 from '../assets/video3.mp4';
import video4 from '../assets/video4.mp4';
import video5 from '../assets/video5.mp4';
import video6 from '../assets/video6.mp4';
import video7 from '../assets/video7.mp4';

const VideoCarousel = () => {
  const videos = [
    {
      src: video1,
      eyebrow: 'SOVEREIGN GLOBAL IMMIGRATION',
      text: 'Elevate Your Global Future with Precision Visa Advisory',
      sub: 'Tailored Study, Work, Tourist & Permanent Residency pathways across Australia, Canada, the UK & the USA.',
    },
    {
      src: video2,
      eyebrow: 'ROYAL CONCIERGE CASE MANAGEMENT',
      text: 'Seamless Immigration Solutions Backed by Live Tracking',
      sub: 'Monitor every milestone from document verification to embassy approval inside your executive tracker.',
    },
    {
      src: video3,
      eyebrow: 'TRUSTED BY 10,000+ APPLICANTS',
      text: 'Your Pathway to Top Global Universities & Careers',
      sub: 'Explore ranked universities, prepare for IELTS/PTE/TOEFL, and secure housing from one unified portal.',
    },
    { src: video4, eyebrow: 'BESPOKE ADVISORY', text: 'Fast, Transparent & Attorney-Aligned Documentation', sub: 'Eliminate guesswork with curated checklists and real-time counselor chat.' },
    { src: video5, eyebrow: 'EXPRESS ENTRY & PR', text: 'Maximize Your CRS & Skilled Migration Score', sub: 'Instant eligibility diagnostics paired with personalized roadmap strategy.' },
    { src: video6, eyebrow: 'WORLDWIDE MOBILITY', text: 'Four Sovereign Destinations, One Unrivaled Standard', sub: 'Australia • Canada • United Kingdom • United States' },
    { src: video7, eyebrow: '24/7 CONCIERGE DESK', text: 'Dedicated Support From First Inquiry to Arrival', sub: 'Book video consultations, upload verified records, and settle effortlessly.' },
  ];

  return (
    <section className="relative mt-20 bg-[#071327] overflow-hidden">
      <Carousel
        autoPlay
        infiniteLoop
        interval={5000}
        showStatus={false}
        showArrows={false}
        showThumbs={false}
        transitionTime={900}
      >
        {videos.map((video, index) => (
          <div key={index} className="relative h-[580px] sm:h-[640px] w-full">
            <video
              className="w-full h-full object-cover opacity-55"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src={video.src} type="video/mp4" />
            </video>

            {/* Royal Navy & Gold Vignette */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#071327]/85 via-[#0B1D3A]/60 to-[#071327]/95" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.18),transparent_45%)]" />

            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-10 max-w-5xl mx-auto">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#071327]/80 border border-[#D4AF37]/50 text-[#F3D97D] text-xs font-bold tracking-[0.22em] uppercase mb-5 shadow-lg">
                <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                {video.eyebrow}
              </span>

              <h1 className="text-white text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-wide drop-shadow-xl">
                {video.text}
              </h1>

              <p className="mt-4 text-slate-200 text-sm sm:text-lg max-w-2xl leading-relaxed">
                {video.sub}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <HashLink
                  to="#countries"
                  className="px-7 py-3.5 rounded-xl royal-gold-gradient text-[#071327] font-bold text-sm sm:text-base shadow-xl hover:brightness-105 hover:-translate-y-0.5 transition flex items-center gap-2"
                >
                  Explore Destinations <ArrowRight className="w-4 h-4" />
                </HashLink>
                <HashLink
                  to="#eligibility"
                  className="px-7 py-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-[#D4AF37]/50 text-white font-semibold text-sm sm:text-base hover:bg-white/20 transition flex items-center gap-2"
                >
                  <Calculator className="w-4 h-4 text-[#D4AF37]" /> Check Eligibility Score
                </HashLink>
                <Link
                  to="/enroll"
                  className="px-6 py-3.5 rounded-xl bg-[#9E1B24] text-white font-semibold text-sm sm:text-base shadow-lg hover:bg-[#b52721] transition"
                >
                  Start Application
                </Link>
              </div>
            </div>
          </div>
        ))}
      </Carousel>

      {/* Sovereign Trust Metrics Bar */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 -mt-10 pb-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-[#0B1D3A]/95 backdrop-blur-xl border border-[#D4AF37]/40 rounded-2xl p-5 shadow-2xl">
          {[
            { icon: Award, label: 'Visa Approval Rate', value: '99.2%' },
            { icon: Globe2, label: 'Sovereign Nations', value: '4 Top Tier' },
            { icon: ShieldCheck, label: 'Applications Guided', value: '10,400+' },
            { icon: Clock, label: 'Live Case Tracking', value: '24/7 Portal' },
          ].map((stat, idx) => (
            <div key={idx} className="flex items-center gap-3.5 px-2 py-1">
              <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                <stat.icon className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-lg sm:text-xl font-extrabold text-white leading-tight">{stat.value}</p>
                <p className="text-xs text-slate-300">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoCarousel;
