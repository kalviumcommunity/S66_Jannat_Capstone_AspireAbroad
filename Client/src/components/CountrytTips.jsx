import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const countryTips = {
  Canada: [
    'Look for student housing near transit corridors',
    'Budget for winter heating & utilities',
    'Many condos include water & heating',
    'Explore suburbs for 20–30% lower rent',
  ],
  Australia: [
    'Shared housing is popular in Sydney & Melbourne',
    'Look for "bills included" student suites',
    'Check train/tram zones before signing',
    'Standard leases run 6 to 12 months',
  ],
  UK: [
    'Central London commands higher deposits',
    'Verify Council Tax exemption for full-time students',
    'Flatshares & purpose-built halls are common',
    'Check Zone 2–3 Tube links for best value',
  ],
  USA: [
    'Rent varies sharply by neighborhood & transit',
    'Students can use co-signers or I-20 proof for credit checks',
    'Confirm whether utilities & Wi-Fi are separate',
    'Look for 9–12 month academic leases near campus',
  ],
};

const Tips = ({ selectedCountry }) => {
  const tipsToDisplay =
    selectedCountry && countryTips[selectedCountry]
      ? { [selectedCountry]: countryTips[selectedCountry] }
      : countryTips;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {Object.entries(tipsToDisplay).map(([ctry, tips]) => (
        <div
          key={ctry}
          className="p-5 border border-[#D4AF37]/30 rounded-2xl bg-[#FAF8F5]"
        >
          <h3 className="font-bold text-base text-[#0B1D3A] mb-3 font-editorial">
            {ctry} Housing
          </h3>
          <ul className="space-y-2">
            {tips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Tips;
