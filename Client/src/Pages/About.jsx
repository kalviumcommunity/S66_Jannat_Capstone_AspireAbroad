import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import MainNav from '../components/MainNav';
import { Crown, ShieldCheck, Globe2, Award, ArrowRight } from 'lucide-react';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-slate-800">
      <MainNav />

      {/* Hero */}
      <section className="royal-gradient pt-32 pb-20 px-4 sm:px-6 text-center text-white relative overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/10 border border-[#D4AF37]/50 text-[#F3D97D] text-xs font-bold uppercase tracking-widest mb-4">
            <Crown className="w-3.5 h-3.5" /> Sovereign Immigration Advisory
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold mb-4">
            Aspire<span className="text-[#D4AF37]">Abroad</span>
          </h1>
          <p className="text-base sm:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Transforming complex international visa regulations into a transparent, luxury-grade concierge experience.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/countries"
              className="px-7 py-3.5 rounded-xl royal-gold-gradient text-[#071327] font-bold text-sm hover:brightness-105 transition flex items-center gap-2 shadow-xl"
            >
              Explore Destinations <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/appointment"
              className="px-7 py-3.5 rounded-xl bg-white/10 border border-[#D4AF37]/40 text-white font-semibold text-sm hover:bg-white/20 transition"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9E1B24]">
              Our Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1D3A]">
              Simplifying Global Mobility with Sovereign Precision
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Welcome to AspireAbroad, where we replace visa anxiety with structured clarity. Whether you are applying to a top Australian university, targeting Canada Express Entry PR, relocating on a UK Skilled Worker permit, or pursuing U.S. opportunities, every milestone is tracked in real time.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {['100% Transparent Milestones', 'Verified Document Vault', 'Real-Time Counselor Desk'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="px-4 py-2 rounded-full bg-white border border-[#D4AF37]/40 text-xs font-bold text-[#0B1D3A] shadow-sm"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#D4AF37]/30">
            <img
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1350&q=80"
              alt="Global Advisory"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission Vision Strategy */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {[
            {
              icon: ShieldCheck,
              title: 'Our Mission',
              text: 'Empower students, skilled talent, and families with attorney-aligned checklists, honest eligibility scoring, and end-to-end case tracking.',
            },
            {
              icon: Globe2,
              title: 'Our Vision',
              text: 'Be the most trusted digital immigration platform bridging aspiring global citizens to Australia, Canada, the United Kingdom, and the United States.',
            },
            {
              icon: Award,
              title: 'Our Strategy',
              text: 'Combine human immigration specialists with smart diagnostic tools, exam prep studios, and encrypted cloud document vaults.',
            },
          ].map((card, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-7 border border-[#D4AF37]/35 shadow-lg hover:shadow-xl transition"
            >
              <div className="w-12 h-12 rounded-2xl royal-gradient text-[#D4AF37] flex items-center justify-center mb-4">
                <card.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0B1D3A] mb-2 font-editorial">{card.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 royal-gradient text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-10">Our Global Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Successful Applications', value: '10,400+' },
              { label: 'Partner Universities', value: '120+' },
              { label: 'Approval Success Rate', value: '99.2%' },
              { label: 'Concierge Support', value: '24/7' },
            ].map((stat, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white/10 border border-[#D4AF37]/30 backdrop-blur-md"
              >
                <p className="text-3xl sm:text-4xl font-extrabold text-[#F3D97D]">{stat.value}</p>
                <p className="text-xs sm:text-sm text-slate-200 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
