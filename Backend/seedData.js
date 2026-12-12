const { VisaAustralia, VisaCanada, VisaUK, VisaUSA } = require('./models/visas.model');
const Blog = require('./models/Blog.model');
const User = require('./models/user.model');
const { ensureUserSteps } = require('./utils/applicationTracking');

const defaultVisasByCountry = {
  Australia: [
    {
      visaType: 'Permanent',
      visaCategory: 'Skilled Independent Visa (Subclass 189)',
      stay: 'Permanent Residency',
      cost: 'AUD 4,770',
      about: 'A points-tested permanent residence visa for invited skilled workers who are not sponsored by an employer, state, or family member.',
      eligibility: [
        'Under 45 years of age at invitation',
        'Score 65+ points on the SkillSelect points test',
        'Occupation on the Medium and Long-term Strategic Skills List',
        'Positive skills assessment & competent English (IELTS 6.0+)',
      ],
    },
    {
      visaType: 'Permanent',
      visaCategory: 'Skilled Nominated Visa (Subclass 190)',
      stay: 'Permanent Residency',
      cost: 'AUD 4,770',
      about: 'Allows nominated skilled workers to live and work in Australia as permanent residents with state or territory backing (+5 bonus points).',
      eligibility: [
        'Nomination by an Australian state or territory government',
        'Minimum 65 points including state nomination points',
        'Valid skills assessment for nominated occupation',
        'Meet health and character requirements',
      ],
    },
  ],
  Canada: [
    {
      visaType: 'Work',
      visaCategory: 'Temporary Foreign Worker Program (LMIA Work Permit)',
      stay: '1 to 3 Years (Renewable)',
      cost: 'CAD 155',
      about: 'Employer-specific work permit enabling skilled international professionals to work in Canada with a positive Labour Market Impact Assessment.',
      eligibility: [
        'Valid job offer from a Canadian employer with approved LMIA',
        'Proof of relevant work experience and qualifications',
        'Clean police clearance and medical examination',
        'Intent to comply with permit conditions',
      ],
    },
    {
      visaType: 'Work',
      visaCategory: 'Post-Graduation Work Permit (PGWP)',
      stay: 'Up to 3 Years',
      cost: 'CAD 255',
      about: 'Open work permit for international graduates from Designated Learning Institutions (DLIs) to gain valuable Canadian work experience.',
      eligibility: [
        'Graduated from an eligible Canadian DLI program (8+ months)',
        'Maintained full-time student status during studies',
        'Applied within 180 days of receiving final transcripts',
      ],
    },
    {
      visaType: 'Permanent',
      visaCategory: 'Express Entry — Federal Skilled Worker (FSW)',
      stay: 'Permanent Residency',
      cost: 'CAD 1,525 (incl. Right of PR fee)',
      about: 'Canada’s flagship fast-track immigration pathway selecting skilled professionals based on CRS score (age, education, language, experience).',
      eligibility: [
        'At least 1 year of continuous skilled work experience (TEER 0–3)',
        'CLB 7+ in English or French (IELTS / CELPIP / TEF)',
        'Educational Credential Assessment (ECA) for foreign degrees',
        'Score 67/100 on the FSW grid & competitive CRS rank',
      ],
    },
    {
      visaType: 'Permanent',
      visaCategory: 'Provincial Nominee Program (PNP)',
      stay: 'Permanent Residency',
      cost: 'CAD 1,525 + Provincial Fee',
      about: 'Canadian provinces nominate skilled workers, graduates, and entrepreneurs to settle in specific regions (+600 CRS bonus points).',
      eligibility: [
        'Meet specific province labor market criteria (Ontario, BC, Alberta, etc.)',
        'Demonstrate genuine intention to reside in the nominating province',
        'Valid language test and settlement funds',
      ],
    },
  ],
  UK: [
    {
      visaType: 'Work',
      visaCategory: 'Skilled Worker Visa',
      stay: 'Up to 5 Years (Pathway to ILR)',
      cost: '£719 – £1,420',
      about: 'Enables overseas professionals with a confirmed job offer from a UK Home Office licensed sponsor to work in an eligible skilled occupation.',
      eligibility: [
        'Certificate of Sponsorship (CoS) from a licensed UK employer',
        'Job on the eligible occupation list meeting salary threshold',
        'English proficiency at CEFR Level B1 (IELTS UKVI 4.0+)',
        'Minimum maintenance funds unless certified by sponsor',
      ],
    },
    {
      visaType: 'Work',
      visaCategory: 'Global Talent Visa',
      stay: 'Up to 5 Years (Fast-track ILR)',
      cost: '£716',
      about: 'Prestigious unsponsored work visa for leaders and emerging leaders in digital technology, academia, research, and arts.',
      eligibility: [
        'Endorsement from an approved UK body (e.g., Tech Nation, Royal Society)',
        'No job offer or minimum salary threshold required',
        'Accelerated 3-year settlement pathway for Leaders',
      ],
    },
    {
      visaType: 'Permanent',
      visaCategory: 'Indefinite Leave to Remain (ILR — Skilled Route)',
      stay: 'Permanent Settlement',
      cost: '£2,885',
      about: 'Grants permanent residency in the UK without immigration time restrictions, opening the path to British Citizenship after 12 months.',
      eligibility: [
        '5 years of continuous lawful residence on an eligible visa',
        'Pass the Life in the UK Test',
        'Meet English language requirement (B1) and absence limits (<180 days/yr)',
        'Meet minimum salary threshold if applying via Skilled Worker route',
      ],
    },
  ],
  USA: [
    {
      visaType: 'Work',
      visaCategory: 'H-1B Specialty Occupation Visa',
      stay: '3 Years (Extendable to 6 Years)',
      cost: '$780 Filing + Fraud Fee',
      about: 'Premier employer-sponsored non-immigrant visa for international professionals in specialty fields such as Software, Engineering, Finance, and Healthcare.',
      eligibility: [
        'U.S. Bachelor’s degree or equivalent in a specialty field',
        'Job offer from a U.S. employer filing Form I-129 & approved LCA',
        'Selected in the annual USCIS electronic registration lottery (or cap-exempt)',
      ],
    },
    {
      visaType: 'Work',
      visaCategory: 'L-1A / L-1B Intracompany Transferee',
      stay: '5 to 7 Years',
      cost: '$1,385 + Fraud Prevention Fee',
      about: 'Allows multinational companies to transfer executives, managers (L-1A), or specialized knowledge staff (L-1B) to a U.S. office.',
      eligibility: [
        'Worked at least 1 continuous year abroad for the qualifying parent/affiliate',
        'Entering the U.S. in an executive, managerial, or specialized capacity',
      ],
    },
    {
      visaType: 'Permanent',
      visaCategory: 'EB-2 National Interest Waiver (NIW) Green Card',
      stay: 'Permanent Residency (Green Card)',
      cost: '$715 (I-140) + $1,440 (I-485)',
      about: 'Self-petitioned Employment-Based 2nd Preference Green Card allowing professionals whose work has substantial merit and national importance to bypass PERM labor certification.',
      eligibility: [
        'Advanced degree (Master’s/PhD) or Exceptional Ability in field',
        'Proposed endeavor has substantial merit and national importance',
        'Well positioned to advance the proposed endeavor',
      ],
    },
    {
      visaType: 'Permanent',
      visaCategory: 'EB-1A Extraordinary Ability Green Card',
      stay: 'Permanent Residency (Priority Processing)',
      cost: '$715 (I-140)',
      about: 'Highest-priority Green Card pathway for individuals demonstrating sustained national or international acclaim in sciences, arts, business, or technology.',
      eligibility: [
        'Meet at least 3 of 10 USCIS criteria (awards, publications, judging, high salary, etc.)',
        'No job offer or PERM labor certification required',
      ],
    },
  ],
};

const defaultBlogs = [
  {
    title: 'Canada Express Entry 2026: STEM & Healthcare Targeted Draws Expand',
    country: 'Canada',
    category: 'Express Entry',
    image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1000&q=80',
    para: 'IRCC announces expanded category-based Express Entry invitations prioritizing software engineers, data scientists, and healthcare specialists with competitive CRS cutoffs.',
    content:
      'Immigration, Refugees and Citizenship Canada (IRCC) has significantly increased invitations for category-based Express Entry selections. Candidates with 6+ months of recent STEM or Healthcare experience and CLB 7+ language scores are seeing lower CRS cutoff thresholds compared to general all-program draws. Preparing an Educational Credential Assessment (ECA) and maximizing IELTS/CELPIP scores remains the single fastest lever to boost CRS points.',
    date: new Date('2026-11-18'),
    link: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html',
  },
  {
    title: 'Australia Subclass 189 & Core Skills Visa: Priority Processing Rules',
    country: 'Australia',
    category: 'Skilled Migration',
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1000&q=80',
    para: 'Department of Home Affairs streamlines Skills in Demand (Core Skills stream) processing times to under 21 days for accredited sponsors.',
    content:
      'Australia’s updated Skills in Demand framework replaces legacy employer-sponsored bottlenecks with a transparent three-tier system. Applicants under the Core Skills stream benefit from clearer income thresholds and full mobility across accredited employers, while retaining a direct pathway to permanent residency through Subclass 186.',
    date: new Date('2026-11-05'),
    link: 'https://immi.homeaffairs.gov.au/visas/working-in-australia',
  },
  {
    title: 'UK Graduate Route & Skilled Worker Salary Thresholds Explained',
    country: 'UK',
    category: 'Work & Study',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=80',
    para: 'A complete guide for international graduates transitioning from UK Student Visas into 2-year Graduate Route permits and Skilled Worker sponsorship.',
    content:
      'International students completing Bachelor’s or Master’s degrees at UK universities continue to access the 2-year Graduate Route (3 years for PhD graduates) without needing immediate employer sponsorship. Graduates switching into the Skilled Worker route qualify for new-entrant salary discounts during their initial years.',
    date: new Date('2026-10-22'),
    link: 'https://www.gov.uk/graduate-visa',
  },
  {
    title: 'USA H-1B Electronic Cap & EB-2 NIW Self-Petition Guide for Tech Talent',
    country: 'USA',
    category: 'Work & Green Card',
    image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1000&q=80',
    para: 'USCIS beneficiary-centric H-1B lottery rules improve fairness while engineers and researchers increasingly leverage EB-2 NIW for direct Green Cards.',
    content:
      'Under the beneficiary-centric USCIS selection system, each unique passport holder receives a single fair entry regardless of multiple registrations. Simultaneously, STEM professionals with Master’s degrees or impactful industry patents are utilizing the EB-2 National Interest Waiver (NIW) to self-petition for permanent residency without PERM delays.',
    date: new Date('2026-10-08'),
    link: 'https://www.uscis.gov/working-in-the-united-states',
  },
  {
    title: 'IELTS vs PTE Academic vs TOEFL iBT: Which Score Maximizes PR Points?',
    country: 'Global',
    category: 'Exam Strategy',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=80',
    para: 'Compare scoring mechanics, acceptance across Canada, Australia, UK, and USA, and how hitting CLB 9 or Superior English adds up to +20 PR points.',
    content:
      'Language proficiency is often the highest-ROI factor in points-based immigration. Scoring CLB 9 (IELTS L:8, R:7, W:7, S:7) in Canada Express Entry can unlock up to 50+ skill-transferability points, while PTE Academic 79+ grants +20 Superior English points in Australia SkillSelect.',
    date: new Date('2026-09-25'),
    link: '/preparation',
  },
  {
    title: 'Financial Proof & SOP Checklist: Avoiding the Top 5 Visa Refusal Triggers',
    country: 'Global',
    category: 'Documentation',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80',
    para: 'Case officers share the exact documentation standards for bank liquidity, Statement of Purpose clarity, and verifiable ties to home country.',
    content:
      'Most preventable visa refusals stem from unverified lump-sum deposits, generic Statements of Purpose, or inconsistent employment dates. Maintain 4–6 months of traceable bank history, align your SOP tightly with career progression, and upload crisp color scans in our Document Vault.',
    date: new Date('2026-09-10'),
    link: '/documents/Study',
  },
];

async function seedDatabase() {
  try {
    const models = {
      Australia: VisaAustralia,
      Canada: VisaCanada,
      UK: VisaUK,
      USA: VisaUSA,
    };

    // 1. Backfill legacy docs that were missing visaType (all 3 legacy docs per country were Tourist visas)
    for (const [country, Model] of Object.entries(models)) {
      await Model.updateMany(
        { $or: [{ visaType: { $exists: false } }, { visaType: null }, { visaType: '' }] },
        { $set: { visaType: 'Tourist' } }
      );

      // 2. Seed missing visa types idempotently
      const visasToSeed = defaultVisasByCountry[country] || [];
      for (const visa of visasToSeed) {
        const exists = await Model.findOne({
          visaType: visa.visaType,
          visaCategory: visa.visaCategory,
        });
        if (!exists) {
          await Model.create(visa);
        }
      }
    }

    // 3. Seed immigration blog posts if empty
    const blogCount = await Blog.countDocuments();
    if (blogCount === 0) {
      await Blog.insertMany(defaultBlogs);
      console.log('✅ Seeded default immigration news articles');
    }

    // 4. Backfill the canonical 9-stage timeline for legacy users with no steps
    const allUsers = await User.find();
    let backfilled = 0;
    for (const user of allUsers) {
      if (ensureUserSteps(user)) {
        await user.save();
        backfilled += 1;
      }
    }
    if (backfilled > 0) {
      console.log(`✅ Backfilled 9-stage timeline for ${backfilled} user(s)`);
    }

    console.log('✅ Database verification & seeding complete');
  } catch (err) {
    console.error('⚠️ Non-fatal seeding error:', err.message);
  }
}

module.exports = seedDatabase;
