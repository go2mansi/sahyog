export interface RecoveryCapitalQuestion {
  id: string;
  area: string;
  prompt: string;
  strengthText: string;
  nextStepText: string;
}

export const RECOVERY_CAPITAL_QUESTIONS: RecoveryCapitalQuestion[] = [
  {
    id: 'routine',
    area: 'Personal routine',
    prompt: 'How steady do your daily sleep, meals, and study or work rhythms feel right now?',
    strengthText: 'A predictable daily rhythm helps protect energy and reduce evening restlessness.',
    nextStepText: 'Try anchoring just two daily habits: a regular wake time and an evening wind-down walk.',
  },
  {
    id: 'social',
    area: 'Social support',
    prompt: 'Do you have at least one friend, mentor, or family member you can speak with honestly without shame?',
    strengthText: 'Having trusted human connection is one of the strongest anchors for lasting wellbeing.',
    nextStepText: 'Consider adding one safe contact to your plan or exploring a peer support group in the directory.',
  },
  {
    id: 'education',
    area: 'Education',
    prompt: 'How supported do you feel in continuing your studies, exams, or open schooling?',
    strengthText: 'Staying engaged with learning builds momentum and future confidence.',
    nextStepText: 'Explore flexible study pathways, tutoring circles, or campus academic mentoring.',
  },
  {
    id: 'employment',
    area: 'Employment and skills',
    prompt: 'Do you feel you have practical skills or guidance toward internships, work, or livelihood?',
    strengthText: 'Practical skills and clear career steps build dignity and independence.',
    nextStepText: 'Browse local vocational or digital-skill workshops in the Fresh Start opportunities below.',
  },
  {
    id: 'community',
    area: 'Community participation',
    prompt: 'Are you connected to substance-free spaces like sports, NSS, arts, or local volunteering?',
    strengthText: 'Positive community spaces naturally replace stressful social hangouts.',
    nextStepText: 'Pick one low-pressure campus or neighbourhood activity to visit this month.',
  },
  {
    id: 'professional',
    area: 'Continued professional support',
    prompt: 'Do you have comfortable access to a counsellor, doctor, or helpline when you want guidance?',
    strengthText: 'Regular, voluntary check-ins with a qualified professional keep support sustainable.',
    nextStepText: 'Save a local clinic from Find Support or keep 14446 / 14416 ready whenever you want a check-in.',
  },
];

export interface RoadmapMilestone {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'support_network',
    number: '01',
    title: 'Build a support network',
    description: 'Identify trusted friends, family allies, mentors, or a helpline you feel safe contacting.',
  },
  {
    id: 'continue_education',
    number: '02',
    title: 'Continue education',
    description: 'Reconnect with semester coursework, bridge classes, or open-schooling guidance at your pace.',
  },
  {
    id: 'employability_skills',
    number: '03',
    title: 'Build employability skills',
    description: 'Explore digital literacy, technical trades, resume clinics, or local livelihood programmes.',
  },
  {
    id: 'community_reconnect',
    number: '04',
    title: 'Reconnect with community',
    description: 'Join substance-free sports, hill treks, student clubs, or neighbourhood service projects.',
  },
];

export interface DemoOpportunity {
  id: string;
  category: string;
  title: string;
  district: string;
  format: string;
  summary: string;
  notice: string;
}

export const DEMO_OPPORTUNITIES: DemoOpportunity[] = [
  {
    id: 'opp-1',
    category: 'Skill-development programme',
    title: 'Uttarakhand Youth Digital & Solar Technician Track (DEMO)',
    district: 'Dehradun & Udham Singh Nagar',
    format: 'In-person + practical lab · 12 weeks',
    summary: 'Hands-on training in computer office tools and solar panel maintenance for young adults.',
    notice: 'DEMO DATA — verify eligibility and availability before use',
  },
  {
    id: 'opp-2',
    category: 'Open schooling / continuing education',
    title: 'Flexible Bridge & Open School Study Circle (DEMO)',
    district: 'All districts (regional centres)',
    format: 'Weekend study desk + offline workbooks',
    summary: 'Support for students resuming Class 10, Class 12, or undergraduate credits after a break.',
    notice: 'DEMO DATA — verify eligibility and availability before use',
  },
  {
    id: 'opp-3',
    category: 'Volunteer opportunity',
    title: 'Campus Green Trails & River Clean-Up Volunteers (DEMO)',
    district: 'Dehradun, Haridwar & Pauri Garhwal',
    format: 'Saturday morning community group',
    summary: 'Substance-free outdoor civic volunteering with local youth groups and colleges.',
    notice: 'DEMO DATA — verify eligibility and availability before use',
  },
  {
    id: 'opp-4',
    category: 'Employment guidance',
    title: 'District Youth Career & Resume Guidance Desk (DEMO)',
    district: 'Nainital (Haldwani) & Haridwar',
    format: 'Walk-in or phone appointment',
    summary: 'One-on-one CV review, apprenticeship awareness, and interview preparation.',
    notice: 'DEMO DATA — verify eligibility and availability before use',
  },
  {
    id: 'opp-5',
    category: 'Community activity',
    title: 'Evening Football, Badminton & Reading Collective (DEMO)',
    district: 'Almora & Nainital',
    format: 'Weekday evenings 5:30 PM – 7:00 PM',
    summary: 'Open recreational group designed to offer healthy evening routines.',
    notice: 'DEMO DATA — verify eligibility and availability before use',
  },
  {
    id: 'opp-6',
    category: 'Counselling support',
    title: 'Continued Voluntary Follow-Up & Peer Check-In (DEMO)',
    district: 'Statewide (Tele-MANAS 14416 & District OPDs)',
    format: 'Phone or outpatient visit',
    summary: 'Ongoing non-judgmental check-ins to help maintain momentum during exams or job transitions.',
    notice: 'DEMO DATA — verify eligibility and availability before use',
  },
];

export const FAMILY_SUPPORT_CARDS = [
  {
    title: 'Listen without blame',
    summary:
      'Shame pushes people into secrecy. Calm curiosity — asking “How can I support you today?” — opens honest conversation.',
    tip: 'Avoid lecturing during moments of high stress. Choose a quiet time to talk together.',
  },
  {
    title: 'Encourage professional help',
    summary:
      'Family love matters deeply, and qualified doctors or counsellors bring structured tools families do not have to carry alone.',
    tip: 'Offer to call 14446 or 14416 together, or accompany them to an outpatient visit if they want company.',
  },
  {
    title: 'Respect privacy and boundaries',
    summary:
      'Trust grows when private recovery journals and self-checks stay in the person’s control. Healthy boundaries protect both sides.',
    tip: 'Ask what updates they feel comfortable sharing rather than checking phones or demanding daily reports.',
  },
];
