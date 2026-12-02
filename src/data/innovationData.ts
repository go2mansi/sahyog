import type { ImplementationStatus } from '../db/types';

export interface TrailStage {
  id: string;
  name: string;
  minPoints: number;
  maxPoints: number;
  description: string;
  markerX: number;
  markerY: number;
}

export const SAHYOG_TRAIL_STAGES: TrailStage[] = [
  {
    id: 'base-camp',
    name: 'Base Camp',
    minPoints: 0,
    maxPoints: 59,
    description: 'Starting out gently — exploring guides and knowing support is always nearby.',
    markerX: 48,
    markerY: 162,
  },
  {
    id: 'pine-forest',
    name: 'Pine Forest',
    minPoints: 60,
    maxPoints: 139,
    description: 'Building steady curiosity, calm breathing pauses, and practical awareness.',
    markerX: 118,
    markerY: 138,
  },
  {
    id: 'meadow',
    name: 'Meadow',
    minPoints: 140,
    maxPoints: 239,
    description: 'Growing healthy routines, movement habits, and honest reflection.',
    markerX: 186,
    markerY: 112,
  },
  {
    id: 'ridge',
    name: 'Ridge',
    minPoints: 240,
    maxPoints: 359,
    description: 'Strong personal support planning and encouraging peers or family.',
    markerX: 256,
    markerY: 88,
  },
  {
    id: 'summit',
    name: 'Summit',
    minPoints: 360,
    maxPoints: 99999,
    description: 'Sustained positive engagement and active #NashaMuktYuva community spirit.',
    markerX: 314,
    markerY: 64,
  },
];

export interface PositiveBadge {
  id: string;
  name: string;
  description: string;
  criteriaAction: string;
}

export const SAHYOG_BADGES: PositiveBadge[] = [
  {
    id: 'first-step',
    name: 'First Step',
    description: 'Earned by beginning your Sahyog Trail journey.',
    criteriaAction: 'Any 1 voluntary activity',
  },
  {
    id: 'curious-mind',
    name: 'Curious Mind',
    description: 'Completed a Learn Hub module, Myth vs Fact challenge, or Learning Path lesson.',
    criteriaAction: 'Learn / Myth vs Fact / Path',
  },
  {
    id: 'calm-breath',
    name: 'Calm Breath',
    description: 'Practised a CalmNow breathing or grounding pause.',
    criteriaAction: 'CalmNow activity',
  },
  {
    id: 'steady-mover',
    name: 'Steady Mover',
    description: 'Logged positive physical movement or a walk in Movement Tracker.',
    criteriaAction: 'Movement log',
  },
  {
    id: 'support-planner',
    name: 'Support Planner',
    description: 'Updated your Personal Support Plan or Offline Help Passport.',
    criteriaAction: 'Support plan / Passport',
  },
  {
    id: 'community-helper',
    name: 'Community Helper',
    description: 'Joined a campaign, took a pledge, or completed a volunteer activity.',
    criteriaAction: 'Campaign / Volunteer / Pledge',
  },
];

export interface MythChallengeItem {
  id: string;
  difficulty: 'Foundations' | 'Intermediate' | 'Community Ally';
  category: string;
  statement: string;
  hindiStatement: string;
  isFact: boolean;
  whyRight: string;
  whyOtherWrong: string;
  reference: string;
}

export const MYTH_CHALLENGE_BANK: MythChallengeItem[] = [
  {
    id: 'mf-1',
    difficulty: 'Foundations',
    category: 'Stigma & Recovery',
    statement: 'Substance dependence is a treatable health condition, not a sign of weak character.',
    hindiStatement: 'नशे की निर्भरता एक उपचार योग्य स्वास्थ्य स्थिति है, कमज़ोर चरित्र की निशानी नहीं।',
    isFact: true,
    whyRight: 'Medical and public-health organisations recognise substance use disorders as complex health conditions influenced by biology, stress, and environment.',
    whyOtherWrong: 'Treating dependence as a moral failure increases shame and stops students and families from reaching out early.',
    reference: 'Educational summary aligned with WHO & Ministry of Social Justice & Empowerment (Nasha Mukt Bharat Abhiyaan) principles.',
  },
  {
    id: 'mf-2',
    difficulty: 'Foundations',
    category: 'Seeking Support',
    statement: 'Calling 14446 or 14416 automatically informs a student’s college or police.',
    hindiStatement: '14446 या 14416 पर कॉल करने से अपने आप कॉलेज या पुलिस को सूचित कर दिया जाता है।',
    isFact: false,
    whyRight: '14446 (National De-addiction Helpline) and 14416 (Tele-MANAS) are confidential health support helplines, completely separate from narcotics law-enforcement reporting (1933).',
    whyOtherWrong: 'Fear of punishment keeps many young people silent; health helplines exist to offer calm, confidential guidance.',
    reference: 'Official public-health helpline distinction (14446 / 14416 health support vs. 1933 narcotics reporting).',
  },
  {
    id: 'mf-3',
    difficulty: 'Foundations',
    category: 'Nicotine & Vaping',
    statement: 'Flavoured vapes and smokeless gutkha or khaini still deliver addictive nicotine.',
    hindiStatement: 'फ्लेवर्ड वेप और गुटखा या खैनी में भी लत लगाने वाला निकोटीन होता है।',
    isFact: true,
    whyRight: 'Both e-cigarettes and smokeless tobacco contain concentrated nicotine that affects developing adolescent and young-adult brains.',
    whyOtherWrong: 'Pleasant flavours or the absence of smoke do not remove nicotine dependence or oral/cardiovascular risks.',
    reference: 'WHO Tobacco Free Initiative & MoHFW National Tobacco Control Programme educational guidance.',
  },
  {
    id: 'mf-4',
    difficulty: 'Intermediate',
    category: 'Supporting Friends',
    statement: 'Confronting a friend angrily in front of classmates is the fastest way to help them stop.',
    hindiStatement: 'साथियों के सामने गुस्से से टोकना किसी मित्र की मदद करने का सबसे तेज़ तरीका है।',
    isFact: false,
    whyRight: 'Private, calm, non-judgemental conversation builds trust and makes a friend far more willing to consider counselling or helplines.',
    whyOtherWrong: 'Public shaming triggers defensiveness, isolation, and secrecy.',
    reference: 'Evidence-informed motivational communication & family support principles.',
  },
  {
    id: 'mf-5',
    difficulty: 'Intermediate',
    category: 'Overdose Safety',
    statement: 'After a break from opioids, returning to a previous amount carries a higher overdose risk because body tolerance drops.',
    hindiStatement: 'ओपिओइड्स से कुछ समय के विराम के बाद शरीर की सहनशीलता कम हो जाती है, जिससे पुरानी मात्रा भी घातक हो सकती है।',
    isFact: true,
    whyRight: 'Physical tolerance decreases rapidly within days of stopping, so a prior dose can dangerously suppress breathing.',
    whyOtherWrong: 'Assuming the body can handle the same amount after a break is a well-documented cause of preventable overdose emergencies.',
    reference: 'WHO Community Management of Opioid Overdose educational principles.',
  },
  {
    id: 'mf-6',
    difficulty: 'Community Ally',
    category: 'Recovery Journey',
    statement: 'A single difficult day or slip wipes out all previous learning and recovery progress.',
    hindiStatement: 'एक कठिन दिन या चूक पहले की सारी सीख और प्रगति को समाप्त कर देती है।',
    isFact: false,
    whyRight: 'Every healthy habit, coping skill, and clear day built earlier remains valuable. A slip is information about triggers and support needs.',
    whyOtherWrong: 'All-or-nothing thinking creates guilt spirals that make asking for support harder.',
    reference: 'Compassionate recovery capital & relapse-prevention education.',
  },
];

export interface LearningPath {
  id: string;
  audience: 'Students' | 'Families' | 'Educators' | 'Community Volunteers';
  title: string;
  summary: string;
  lessons: Array<{ id: string; title: string; duration: string; takeaway: string }>;
  quizQuestion: { prompt: string; options: string[]; correctIndex: number; explanation: string };
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'path-students',
    audience: 'Students',
    title: 'Student Resilience & Stress-Free Campus Path',
    summary: 'Handling hostel peer pressure, exam burnout, sleep disruption, and finding confidential support.',
    lessons: [
      { id: 'st-1', title: 'Understanding Stress, Sleep & Quick Escapes', duration: '3 min', takeaway: 'Noticing when stress or boredom drives habits lets you swap in healthier 10-minute resets.' },
      { id: 'st-2', title: 'Simple Boundary Lines for Social Pressure', duration: '3 min', takeaway: 'Short, relaxed answers (“I have an early morning”) protect your choice without awkwardness.' },
      { id: 'st-3', title: 'How Confidential Helplines Work', duration: '2 min', takeaway: '14446 and 14416 offer free, confidential support — no college ID or parent notification required.' },
    ],
    quizQuestion: {
      prompt: 'Which action best protects your wellbeing during high-stress exam weeks?',
      options: [
        'Borrowing someone else’s sleeping or focus tablets',
        'Combining short evening walks, paced breathing, and reaching out early to 14416 if overwhelmed',
        'Hiding stress until exams end',
      ],
      correctIndex: 1,
      explanation: 'Healthy micro-routines and early human support protect focus and sleep safely.',
    },
  },
  {
    id: 'path-families',
    audience: 'Families',
    title: 'Family Compassion & Calm Communication Path',
    summary: 'For parents, siblings, and relatives learning how to listen without blame and encourage professional care.',
    lessons: [
      { id: 'fm-1', title: 'Why Calm Listening Opens Doors', duration: '3 min', takeaway: 'Speaking privately in a calm moment invites honesty far more effectively than lectures.' },
      { id: 'fm-2', title: 'Respecting Privacy While Staying Connected', duration: '3 min', takeaway: 'Trust grows when personal journals stay private and family check-ins are mutually agreed.' },
      { id: 'fm-3', title: 'Caregiver Support & Professional Referrals', duration: '3 min', takeaway: 'Families themselves can call 14446 or 14416 for free guidance on next steps.' },
    ],
    quizQuestion: {
      prompt: 'When a family member opens up about struggling with a habit, what is the most helpful first response?',
      options: [
        'Thank them for trusting you and ask how you can support them in exploring professional help',
        'Confiscate their phone and monitor every message',
        'Threaten to tell extended relatives immediately',
      ],
      correctIndex: 0,
      explanation: 'Warm validation paired with offering professional care reduces secrecy and builds safety.',
    },
  },
  {
    id: 'path-educators',
    audience: 'Educators',
    title: 'Educator & Mentor Early-Support Path',
    summary: 'Helping faculty, hostel wardens, and mentors create stigma-free campuses across Uttarakhand.',
    lessons: [
      { id: 'ed-1', title: 'Recognising Early Academic & Wellbeing Shifts', duration: '3 min', takeaway: 'Sudden withdrawal or exhaustion is a cue for compassionate check-ins, not immediate punishment.' },
      { id: 'ed-2', title: 'Privacy Boundaries in Institutional Settings', duration: '3 min', takeaway: 'Students seek help earlier when they know campus wellness conversations stay confidential.' },
      { id: 'ed-3', title: 'Organising Positive #NashaMuktYuva Campus Activities', duration: '3 min', takeaway: 'Evening sports, music, and student clubs build genuine protective community.' },
    ],
    quizQuestion: {
      prompt: 'Should an educational institution collect individual student self-check scores?',
      options: [
        'Yes, to rank hostels by risk',
        'No — individual screening records must stay strictly private; institutions should only use non-identifying aggregate campaign participation counts',
        'Only during exam season',
      ],
      correctIndex: 1,
      explanation: 'Strict privacy builds trust and aligns with DPDP Act data-minimisation principles.',
    },
  },
  {
    id: 'path-volunteers',
    audience: 'Community Volunteers',
    title: 'Nasha Mukt Mitra Volunteer Readiness Path',
    summary: 'Essential safeguarding, ethical awareness, and event planning for campus and community volunteers.',
    lessons: [
      { id: 'vl-1', title: 'Role Boundaries: Awareness vs. Clinical Care', duration: '3 min', takeaway: 'Volunteers educate, encourage, and share helplines — they never diagnose or access private health logs.' },
      { id: 'vl-2', title: 'Running Stigma-Free Community & Campus Events', duration: '3 min', takeaway: 'Focus events on hope, health, sports, and accurate facts rather than fear-based slogans.' },
      { id: 'vl-3', title: 'Emergency Handover (112, 14446, 14416)', duration: '2 min', takeaway: 'Know when to immediately connect someone to emergency medical care (112) or trained counsellors.' },
    ],
    quizQuestion: {
      prompt: 'What should a Nasha Mukt Mitra volunteer do if a participant asks for medical withdrawal advice?',
      options: [
        'Suggest a home dosage plan',
        'Warmly connect them to qualified doctors, 14446, or 112 in an emergency — never give medical advice',
        'Ask to read their private recovery journal',
      ],
      correctIndex: 1,
      explanation: 'Respecting clinical boundaries keeps community members safe and ensures qualified care.',
    },
  },
];

export interface LocalVoiceTrack {
  id: string;
  languageLabel: 'Hindi' | 'Garhwali' | 'Kumaoni';
  reviewStatus: 'Live illustrative script' | 'Draft — awaiting native-speaker & clinical review';
  title: string;
  duration: string;
  nativeScript: string;
  englishMeaning: string;
  speechLang: string;
}

export const LOCAL_VOICE_TRACKS: LocalVoiceTrack[] = [
  {
    id: 'voice-hi-1',
    languageLabel: 'Hindi',
    reviewStatus: 'Live illustrative script',
    title: 'मदद माँगना साहस है (Asking for help is strength)',
    duration: '1:15',
    nativeScript:
      'नमस्ते साथी। तनाव, अकेलापन या किसी आदत से जूझना किसी भी इंसान के साथ हो सकता है। आप अकेले नहीं हैं। बिना किसी झिझक के 14446 या 14416 पर निःशुल्क और गोपनीय बात की जा सकती है।',
    englishMeaning:
      'Hello friend. Struggling with stress, loneliness, or a habit can happen to anyone. You are not alone. Free, confidential support is available anytime on 14446 or 14416.',
    speechLang: 'hi-IN',
  },
  {
    id: 'voice-gar-1',
    languageLabel: 'Garhwali',
    reviewStatus: 'Draft — awaiting native-speaker & clinical review',
    title: 'दगड़िया, तुम अकेला नी छा (Friend, you are not alone)',
    duration: '1:10',
    nativeScript:
      'नमस्कार दगड़िया। अगर कभै मन भारी हो या कोइ आदत परेशान करणी हो, त चुप नी रैण। अपण घरवालों, भरोसेमंद मित्र या 14446 अर 14416 हेल्पलाइन पर गोपनीय बात करा। हर नानू कदम भलो भविष्य बनांद।',
    englishMeaning:
      'Greetings friend. If your mind ever feels heavy or a habit troubles you, do not stay silent. Talk confidentially with family, a trusted friend, or helplines 14446 and 14416. Every small step builds a healthier tomorrow.',
    speechLang: 'hi-IN',
  },
  {
    id: 'voice-kum-1',
    languageLabel: 'Kumaoni',
    reviewStatus: 'Draft — awaiting native-speaker & clinical review',
    title: 'नयो सवेरो, साथ मिलिक (A new morning, together)',
    duration: '1:10',
    nativeScript:
      'पैलाग दगड़िया। नशा या तनाव से बाहर निकलण मा कोइ शर्म न्हैं। समय पर सही सलाह अर अपणों को साथ सबकुछ आसान बणै दींछ। आपात स्थिति में 112 और सलाह लै 14446 या 14416 पर फोन करिया।',
    englishMeaning:
      'Warm greetings friend. There is no shame in stepping away from stress or substance habits. Timely advice and support make the path lighter. Call 112 in an emergency, or 14446 / 14416 for support.',
    speechLang: 'hi-IN',
  },
];

export interface SituationScenario {
  id: string;
  title: string;
  theme: string;
  context: string;
  choices: Array<{
    id: string;
    label: string;
    outcome: string;
    takeaway: string;
    supportive: boolean;
  }>;
}

export const SITUATION_SCENARIOS: SituationScenario[] = [
  {
    id: 'sim-peer',
    title: 'Evening hostel pressure before exams',
    theme: 'Responding to peer pressure',
    context:
      'A senior outside the hostel offers you a substance saying it helps everyone relax before viva week. You want to protect your sleep and focus without starting an argument.',
    choices: [
      {
        id: 'c1',
        label: 'Use a calm, brief boundary: “I’m skipping tonight — early lab tomorrow. Catch you later!” and walk back.',
        outcome: 'Keeping your response relaxed and brief avoids debate and protects your energy.',
        takeaway: 'You never owe a long explanation for declining.',
        supportive: true,
      },
      {
        id: 'c2',
        label: 'Stay in the circle hoping they stop offering.',
        outcome: 'Repeated offers while you are tired make saying no harder as the evening wears on.',
        takeaway: 'Changing your physical space early is one of the strongest everyday coping skills.',
        supportive: false,
      },
    ],
  },
  {
    id: 'sim-friend',
    title: 'A close roommate seems withdrawn and exhausted',
    theme: 'Supporting a friend',
    context:
      'Your roommate has missed classes all week, looks anxious, and quietly hints they feel stuck with a drinking or pill habit.',
    choices: [
      {
        id: 'c1',
        label: 'Listen quietly in private, thank them for opening up, and offer to look at 14446 / 14416 together.',
        outcome: 'Your friend feels respected rather than judged and agrees to read about confidential counselling.',
        takeaway: 'Warm listening plus gentle connection to qualified professionals works far better than lectures.',
        supportive: true,
      },
      {
        id: 'c2',
        label: 'Tell the hostel group chat so everyone pressures them to stop.',
        outcome: 'Your friend feels betrayed and withdraws further from people who care.',
        takeaway: 'Breaking someone’s trust creates stigma and delays real help.',
        supportive: false,
      },
    ],
  },
  {
    id: 'sim-adult',
    title: 'Reaching out to a trusted adult or family mentor',
    theme: 'Approaching a trusted adult',
    context:
      'You have been feeling overwhelmed for weeks and want to tell an elder sibling or faculty mentor, but worry they will react angrily.',
    choices: [
      {
        id: 'c1',
        label: 'Pick a quiet time and start with: “I trust you and want to share something personal so I can get healthy support.”',
        outcome: 'Setting a calm frame helps the adult listen thoughtfully and focus on solutions with you.',
        takeaway: 'You can also call Tele-MANAS (14416) first to rehearse the conversation.',
        supportive: true,
      },
      {
        id: 'c2',
        label: 'Wait until a crisis forces the conversation.',
        outcome: 'Delaying makes stress heavier to carry alone.',
        takeaway: 'Early conversations are almost always easier and safer than emergency ones.',
        supportive: false,
      },
    ],
  },
  {
    id: 'sim-stigma',
    title: 'Responding to harsh stigma in a campus discussion',
    theme: 'Responding to stigma',
    context:
      'During a college club meeting, someone jokes that people who seek de-addiction counselling are “hopeless cases.”',
    choices: [
      {
        id: 'c1',
        label: 'Calmly reframe: “Actually, seeking help early takes real courage — just like seeing a doctor for any other health issue.”',
        outcome: 'Others nod in agreement, and a quieter student later feels safer knowing the group is respectful.',
        takeaway: 'One calm voice shifts campus culture toward dignity and early care.',
        supportive: true,
      },
      {
        id: 'c2',
        label: 'Laugh along to fit in.',
        outcome: 'Stigma stays normalised, making peers less likely to reach out when they need care.',
        takeaway: 'Small words shape whether a campus feels safe.',
        supportive: false,
      },
    ],
  },
];

export const GRATITUDE_WALL_SAMPLES = [
  {
    id: 'gw-1',
    message: 'Thank you to the campus volunteers who hosted Saturday badminton — having a fun evening plan made my whole week brighter.',
    context: 'Student community · Dehradun',
    category: 'Volunteer appreciation',
  },
  {
    id: 'gw-2',
    message: 'Learning how to listen calmly without lecturing helped our family have our most honest talk in months.',
    context: 'Family reader · Haldwani',
    category: 'Supportive relationships',
  },
  {
    id: 'gw-3',
    message: 'Reminder to anyone reading this during exam stress: one slow breath and a short walk can reset a tough evening.',
    context: 'Peer encouragement · Pauri Garhwal',
    category: 'Hope & learning',
  },
  {
    id: 'gw-4',
    message: 'Grateful for counsellors who treat every question with dignity and zero judgement.',
    context: 'Community supporter · Almora',
    category: 'Appreciation',
  },
  {
    id: 'gw-5',
    message: 'Small steady steps really do add up. Wishing everyone on the Sahyog Trail a peaceful week ahead.',
    context: 'Youth volunteer · Haridwar',
    category: 'Positive step',
  },
];

export interface CampusCampaign {
  id: string;
  title: string;
  district: string;
  campus: string;
  dateLabel: string;
  participantsCount: number;
  description: string;
  isDemoData: boolean;
}

export const DEMO_CAMPAIGNS: CampusCampaign[] = [
  {
    id: 'camp-1',
    title: '#NashaMuktYuva Morning Run & Pledge Drive',
    district: 'Dehradun',
    campus: 'VMSBUTU Dehradun Campus Circle (DEMO)',
    dateLabel: '15 Dec 2026',
    participantsCount: 164,
    description: 'Student-led awareness walk, Myth vs Fact booth, and anonymous pledge campaign.',
    isDemoData: true,
  },
  {
    id: 'camp-2',
    title: 'Kumaon Youth Sports & Calm Evening Festival',
    district: 'Nainital',
    campus: 'Haldwani & Nainital Student Collective (DEMO)',
    dateLabel: '22 Dec 2026',
    participantsCount: 128,
    description: 'Substance-free evening volleyball, local music, and family resource distribution.',
    isDemoData: true,
  },
  {
    id: 'camp-3',
    title: 'Garhwal Hill Colleges Awareness Week',
    district: 'Pauri Garhwal',
    campus: 'Srinagar Garhwal NSS Volunteers (DEMO)',
    dateLabel: '10 Jan 2027',
    participantsCount: 94,
    description: 'Peer-pressure workshops and offline Garhwali audio awareness sessions.',
    isDemoData: true,
  },
  {
    id: 'camp-4',
    title: 'Roorkee & Haridwar Tobacco-Free Campus Pledge',
    district: 'Haridwar',
    campus: 'Roorkee Engineering & Polytechnic Circle (DEMO)',
    dateLabel: '18 Jan 2027',
    participantsCount: 112,
    description: 'Interactive nicotine facts stall and support-helpline awareness cards.',
    isDemoData: true,
  },
];

export interface FeatureMatrixRow {
  feature: string;
  module: string;
  status: ImplementationStatus;
  screen: string;
  dataSource: string;
  testPerformed: string;
  limitation: string;
}

export const FEATURE_STATUS_MATRIX: FeatureMatrixRow[] = [
  {
    feature: 'Sahyog Trail, Sahyog Points & 6 Positive Badges',
    module: 'Core Engagement & Home',
    status: 'FUNCTIONAL MVP',
    screen: 'Home (/)',
    dataSource: 'Local IndexedDB (Dexie.js)',
    testPerformed: 'Verified points award, stage progression & offline persistence',
    limitation: 'Device-local only; no cross-device sync',
  },
  {
    feature: 'Multilingual Learn Hub (6 substance categories + quizzes + offline audio)',
    module: 'Phase 1 Mandatory',
    status: 'FUNCTIONAL MVP',
    screen: 'Learn Hub (/learn, /learn/:topic)',
    dataSource: 'Locally bundled offline TypeScript datasets',
    testPerformed: 'Verified 6 modules, quizzes, language switch & Web Audio fallback',
    limitation: 'Garhwali/Kumaoni full medical review pending native-speaker sign-off',
  },
  {
    feature: 'Private Self-Check (WHO ASSIST / AUDIT Safeguarded Pathway)',
    module: 'Phase 1 Mandatory',
    status: 'SIMULATED DEMONSTRATION',
    screen: 'Self-Check (/check)',
    dataSource: 'Fictional demo walkthrough only (not clinically active)',
    testPerformed: 'Verified non-diagnostic disclaimers, age notice & helpline routing',
    limitation: 'Official WHO ASSIST/AUDIT wording & clinical sign-off required before clinical activation',
  },
  {
    feature: 'Helpline & Emergency Connect (112, 14446, 14416, 1933)',
    module: 'Phase 1 Mandatory',
    status: 'FUNCTIONAL MVP',
    screen: 'Get Help (/help)',
    dataSource: 'Bundled offline public numbers & tel:/sms: intents',
    testPerformed: 'Verified tel: links, crisis grounding & clear 1933 separation',
    limitation: 'Device dialler handles actual calls; confirm current availability before production',
  },
  {
    feature: 'Treatment Centre Finder + OpenStreetMap + 13 Uttarakhand Districts',
    module: 'Phase 1 Mandatory & Module D',
    status: 'SIMULATED DEMONSTRATION',
    screen: 'Finder (/finder) & Districts (/districts)',
    dataSource: '15 DEMO DATA / UNVERIFIED sample entries + offline SVG map + user-triggered OSM Leaflet tiles',
    testPerformed: 'Verified multi-filter, offline SVG map & online OSM toggle',
    limitation: 'Directory entries are DEMO DATA; OSM tiles require internet and are not accreditation',
  },
  {
    feature: 'Recovery, Nicotine & Movement Trackers',
    module: 'Phase 1 Mandatory & Module B',
    status: 'FUNCTIONAL MVP',
    screen: 'Tracker (/tracker), Nicotine (/nicotine), Movement (/movement)',
    dataSource: 'Local IndexedDB (Dexie.js)',
    testPerformed: 'Verified slip compassion (no zero reset), nicotine trend & refresh persistence',
    limitation: 'Self-reported local tracking only; non-clinical',
  },
  {
    feature: 'Digital Pledge, Campaigns & Safe Aggregate Campus Leaderboard',
    module: 'Phase 1 Mandatory',
    status: 'FUNCTIONAL MVP',
    screen: 'Pledge (/pledge) & Campaigns (/campaigns)',
    dataSource: 'Local IndexedDB + DEMO baseline campus totals',
    testPerformed: 'Verified anonymous ID certificate & aggregate-only ranking',
    limitation: 'Baseline campus totals are DEMO DATA until backend sync exists',
  },
  {
    feature: 'Myth vs Fact, Learning Paths, Local Voice, Situation Simulator & Naloxone Education',
    module: 'Module A Innovation',
    status: 'FUNCTIONAL MVP',
    screen: 'Discover (/discover & sub-routes)',
    dataSource: 'Locally bundled offline educational content',
    testPerformed: 'Verified quiz explanations, path certificates, branching scenarios & naloxone safety copy',
    limitation: 'Requires formal medical & native-speaker validation prior to state rollout',
  },
  {
    feature: 'Private Reflection Journal with Optional PBKDF2 + AES-GCM Encryption',
    module: 'Module B & Security',
    status: 'FUNCTIONAL MVP',
    screen: 'Journal (/journal)',
    dataSource: 'Local IndexedDB + browser Web Crypto API',
    testPerformed: 'Verified encrypt/decrypt round-trip, wrong-passphrase handling & JSON export',
    limitation: 'Forgotten passphrase cannot be recovered (zero-knowledge local design)',
  },
  {
    feature: 'Stealth Mode / Discreet Interface & Optional Local PIN Lock',
    module: 'Module B & Reference Innovation',
    status: 'FUNCTIONAL MVP',
    screen: 'Stealth Mode (/stealth)',
    dataSource: 'Local IndexedDB + SHA-256 PIN hash',
    testPerformed: 'Verified neutral UI toggle, PIN lock/unlock & persistent Get Help access',
    limitation: 'Does not hide the app from OS launcher or device administrators',
  },
  {
    feature: 'Gratitude Wall',
    module: 'Module B & Reference Innovation',
    status: 'SIMULATED DEMONSTRATION',
    screen: 'Gratitude Wall (/gratitude)',
    dataSource: 'Pre-moderated static sample entries (DEMO CONTENT)',
    testPerformed: 'Verified local hide/report controls & zero-PII display',
    limitation: 'Live user posting is FUTURE SCOPE pending human moderation & safeguarding',
  },
  {
    feature: 'Care Continuity Calendar, Family Corner & Doctor Collaboration Demo',
    module: 'Module C Innovation',
    status: 'SIMULATED DEMONSTRATION',
    screen: 'Calendar (/calendar), Family (/family), Collaboration (/collaboration)',
    dataSource: 'Local IndexedDB (Calendar) + simulated consent summary (Collaboration)',
    testPerformed: 'Verified missed-appointment supportive rescheduling & consent revocation',
    limitation: 'No real hospital/doctor network connected in prototype',
  },
  {
    feature: 'Nasha Mukt Mitra Volunteer Hub, Community Observatory & Offline Help Passport',
    module: 'Module D Innovation',
    status: 'FUNCTIONAL MVP',
    screen: 'Uttarakhand Connect (/uttarakhand & sub-routes)',
    dataSource: 'Local IndexedDB + DEMO baseline aggregates with <5 suppression',
    testPerformed: 'Verified event creation, <5 suppression ("Too few responses to display.") & printable passport',
    limitation: 'Observatory combines local actions with DEMO baseline counts',
  },
  {
    feature: 'NavChetna Explainable Patterns vs. LSTM / Sentiment / Tip Channel / Selfie Check',
    module: 'Phase 2 AI/ML Showcase',
    status: 'FUTURE SCOPE',
    screen: 'NavChetna (/navchetna) & AI Prototypes (/ai-prototypes)',
    dataSource: 'Rule-based local summary (MVP) + simulated demo & conceptual architecture (Future)',
    testPerformed: 'Verified opt-out toggle, transparent explanations & zero hidden analysis',
    limitation: 'No trained LSTM model, no facial analysis, no live tip moderation server',
  },
  {
    feature: 'Geofencing Alerts',
    module: 'Module D & Reference Innovation',
    status: 'FUTURE SCOPE',
    screen: 'Geofencing (/geofencing)',
    dataSource: 'Not implemented — manual 13-district selection used in MVP',
    testPerformed: 'Verified zero GPS/location permissions requested',
    limitation: 'Requires independent privacy/safety assessment before future consideration',
  },
  {
    feature: 'Android APK Packaging (Capacitor Ready)',
    module: 'Android Delivery',
    status: 'FUTURE SCOPE',
    screen: 'capacitor.config.ts & PROJECT_REPORT.md',
    dataSource: 'Capacitor configuration & build guide prepared in repo',
    testPerformed: 'Web production build & PWA offline mode verified; Android SDK unavailable in cloud sandbox',
    limitation: 'APK compilation & physical Android device testing must be executed in local Android Studio/Gradle environment',
  },
];
