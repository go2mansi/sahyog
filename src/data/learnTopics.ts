export interface MythFactQuestion {
  id: string;
  statement: string;
  isFact: boolean;
  explanation: string;
}

export interface LearnTopic {
  slug: string;
  title: string;
  hindiTitle: string;
  summary: string;
  readingTime: string;
  overview: string;
  knowTheRisks: string[];
  signsToSeekSupport: string[];
  safeNextSteps: string[];
  quiz: MythFactQuestion[];
  lastReviewed: string;
  sourceAttribution: string;
  audioDurationLabel: string;
  audioSummaryScript: string;
}

const STANDARD_ATTRIBUTION =
  'Educational content is illustrative and must be reviewed by qualified professionals before deployment.';

export const LEARN_TOPICS: LearnTopic[] = [
  {
    slug: 'alcohol',
    title: 'Alcohol',
    hindiTitle: 'शराब (Alcohol)',
    summary: 'How alcohol affects sleep, mood, focus, and liver health — and ways to cut back safely.',
    readingTime: '4 min read',
    overview:
      'Alcohol slows down communication between the brain and body. While occasional social drinking is common in some settings, regular or heavy drinking can gradually build tolerance, disrupt deep sleep, increase anxiety the next day, and strain relationships or studies.',
    knowTheRisks: [
      'Even short bursts of heavy drinking impair judgment, coordination, and road safety.',
      'Regular use disrupts restorative sleep and can worsen stress or low mood over time.',
      'Long-term heavy use places strain on the liver, stomach lining, heart, and blood pressure.',
      'Stopping suddenly after prolonged heavy daily drinking can cause medical withdrawal symptoms — medical guidance makes cutting down safer.',
    ],
    signsToSeekSupport: [
      'Needing more drinks than before to feel the same relaxation.',
      'Planning evenings or weekends mainly around drinking or recovering the next morning.',
      'Missing classes, work shifts, or family commitments after drinking.',
      'Feeling shaky, anxious, or unable to sleep when skipping a usual drink.',
    ],
    safeNextSteps: [
      'Try the private AUDIT self-check on this device to understand your current pattern.',
      'Set clear alcohol-free days each week and plan non-alcoholic evening routines with friends.',
      'If you experience physical discomfort when stopping, speak with a doctor or call 14446 before stopping abruptly.',
    ],
    quiz: [
      {
        id: 'alc-1',
        statement: 'Alcohol improves deep, restful sleep.',
        isFact: false,
        explanation:
          'Myth. Although alcohol may make you feel drowsy at first, it fragments sleep cycles later in the night and often leaves you more tired.',
      },
      {
        id: 'alc-2',
        statement: 'Cutting back gradually or seeking medical support is safer if someone drinks heavily every day.',
        isFact: true,
        explanation:
          'Fact. Abruptly stopping heavy daily alcohol use can trigger serious withdrawal symptoms; qualified clinicians can help make recovery safe.',
      },
      {
        id: 'alc-3',
        statement: 'Drinking coffee or taking a cold shower quickly removes alcohol from the bloodstream.',
        isFact: false,
        explanation:
          'Myth. Only time allows the liver to process alcohol. Coffee may make someone feel awake without restoring reaction speed or judgment.',
      },
    ],
    lastReviewed: 'Last reviewed: DEMO DATA (2026)',
    sourceAttribution: STANDARD_ATTRIBUTION,
    audioDurationLabel: '1:45 calm summary',
    audioSummaryScript:
      'Key reminder: Alcohol affects sleep, focus, and mood more than most people notice. Small, steady changes and professional support are always available.',
  },
  {
    slug: 'tobacco-nicotine',
    title: 'Tobacco and nicotine',
    hindiTitle: 'तंबाकू और निकोटीन',
    summary: 'Understanding cigarettes, bidis, gutkha, khaini, and vapes — and practical steps to step down.',
    readingTime: '4 min read',
    overview:
      'Nicotine in cigarettes, bidis, smokeless tobacco (gutkha, khaini, pan masala with tobacco), and e-cigarettes reaches the brain within seconds. It creates brief stimulation followed quickly by restlessness, which drives repeat cravings throughout the day.',
    knowTheRisks: [
      'Smoked tobacco damages lung airways, stamina, and cardiovascular health.',
      'Smokeless tobacco (gutkha, khaini) increases risk of oral ulcers, gum damage, and mouth cancers.',
      'Vapes and nicotine pouches still deliver concentrated nicotine that keeps dependence cycles active, especially in young brains.',
      'Second-hand smoke harms roommates, family members, and children nearby.',
    ],
    signsToSeekSupport: [
      'Reaching for tobacco within 30 minutes of waking up.',
      'Finding it hard to focus during lectures or travel without a nicotine break.',
      'Trying to quit several times and feeling strong irritability during stressful weeks.',
    ],
    safeNextSteps: [
      'Use Sahyog’s Recovery & Nicotine Tracker to log daily counts and notice which hours trigger cravings.',
      'Delay each craving by 10 minutes with cold water, a walk, or paced breathing — most intense urges peak and fade quickly.',
      'Speak with a doctor or call 14446 about evidence-based quit support.',
    ],
    quiz: [
      {
        id: 'tob-1',
        statement: 'Smokeless tobacco like khaini or gutkha is harmless because there is no smoke.',
        isFact: false,
        explanation:
          'Myth. Smokeless tobacco delivers high nicotine and harmful chemicals directly to the mouth and gums, carrying serious oral health risks.',
      },
      {
        id: 'tob-2',
        statement: 'Most intense nicotine cravings pass within 5 to 10 minutes if you pause and change activity.',
        isFact: true,
        explanation:
          'Fact. Urges rise like a wave and subside even when you do not use tobacco. Walking, water, and slow breathing help ride the wave.',
      },
      {
        id: 'tob-3',
        statement: 'Having one slip while quitting means all previous progress is lost.',
        isFact: false,
        explanation:
          'Myth. A slip is information about a trigger, not failure. Every tobacco-free hour still benefits your body and builds skill.',
      },
    ],
    lastReviewed: 'Last reviewed: DEMO DATA (2026)',
    sourceAttribution: STANDARD_ATTRIBUTION,
    audioDurationLabel: '1:50 calm summary',
    audioSummaryScript:
      'Key reminder: Nicotine cravings feel urgent, yet most peak and fade within ten minutes. Stepping down gradually or getting support works.',
  },
  {
    slug: 'cannabis',
    title: 'Cannabis',
    hindiTitle: 'भांग / गांजा (Cannabis)',
    summary: 'How regular cannabis use impacts memory, motivation, and emotional balance in students.',
    readingTime: '4 min read',
    overview:
      'Cannabis affects brain pathways involved in attention, short-term memory, perception, and stress regulation. Because brain development continues into the mid-20s, frequent use during college years can quietly interfere with study recall, motivation, and mood stability.',
    knowTheRisks: [
      'Frequent use can impair short-term memory, concentration, and exam performance.',
      'High-potency products can trigger sudden anxiety, panic, rapid heartbeat, or paranoia.',
      'Relying on cannabis to cope with boredom or stress can reduce natural coping confidence.',
      'Driving or riding a two-wheeler after use slows reaction time and raises accident risk.',
    ],
    signsToSeekSupport: [
      'Using more often or earlier in the day than you planned.',
      'Feeling irritable, restless, or struggling to sleep or eat when taking a break.',
      'Withdrawing from sports, hobbies, or friends who do not use.',
    ],
    safeNextSteps: [
      'Take a structured break and notice changes in morning clarity and sleep over two weeks.',
      'Plan evening activities like sports, walking, or music during your highest-craving hours.',
      'Reach out confidentially to Tele-MANAS (14416) or a counsellor if anxiety or low mood feels heavy.',
    ],
    quiz: [
      {
        id: 'can-1',
        statement: 'Because cannabis comes from a plant, it cannot lead to habit dependence.',
        isFact: false,
        explanation:
          'Myth. Regular cannabis use can build tolerance and uncomfortable withdrawal symptoms such as poor sleep and irritability.',
      },
      {
        id: 'can-2',
        statement: 'Brain areas for memory and decision-making are still maturing through the early twenties.',
        isFact: true,
        explanation:
          'Fact. Protecting attention and sleep during student years helps long-term learning and emotional steadiness.',
      },
      {
        id: 'can-3',
        statement: 'High-strength cannabis can sometimes worsen anxiety rather than relieve it.',
        isFact: true,
        explanation:
          'Fact. Especially in stressful environments, strong cannabis can trigger racing thoughts or panic.',
      },
    ],
    lastReviewed: 'Last reviewed: DEMO DATA (2026)',
    sourceAttribution: STANDARD_ATTRIBUTION,
    audioDurationLabel: '1:40 calm summary',
    audioSummaryScript:
      'Key reminder: Taking a calm break from cannabis often restores clearer morning focus and steadier sleep within a couple of weeks.',
  },
  {
    slug: 'opioids',
    title: 'Opioids',
    hindiTitle: 'ओपिओइड्स (Opioids)',
    summary: 'Understanding strong pain-relieving and street opioids, overdose warning signs, and compassionate medical care.',
    readingTime: '5 min read',
    overview:
      'Opioids include both certain prescription pain medicines and illicit substances. They act strongly on pain and breathing centres in the brain. Tolerance can develop rapidly, and medical care is especially important because stopping or restarting after a break carries high physical risk.',
    knowTheRisks: [
      'Opioids can slow or stop breathing dangerously, especially when mixed with alcohol or sedatives.',
      'After even a short break, tolerance drops quickly — returning to a prior amount can cause life-threatening overdose.',
      'Injection use carries additional risks of blood-borne infections and vein injury.',
      'Unregulated street supplies have unpredictable strength and contaminants.',
    ],
    signsToSeekSupport: [
      'Strong physical discomfort (aches, nausea, sweating, restlessness) when going without.',
      'Spending large amounts of money or time trying to avoid feeling unwell.',
      'Any history of needle or injection use — immediate, respectful medical support can protect your health.',
    ],
    safeNextSteps: [
      'Call 14446 (National De-addiction Helpline) to connect confidentially with qualified medical support.',
      'Never mix opioids with alcohol or sleeping pills.',
      'If someone is unresponsive, has very slow breathing, or bluish lips/nails, seek emergency medical care immediately.',
    ],
    quiz: [
      {
        id: 'opi-1',
        statement: 'After a period of not using opioids, a person’s body tolerance drops significantly.',
        isFact: true,
        explanation:
          'Fact. Lower tolerance means an amount used previously can overwhelm breathing and cause a medical emergency.',
      },
      {
        id: 'opi-2',
        statement: 'Medical clinics only offer judgment and punishment for opioid dependence.',
        isFact: false,
        explanation:
          'Myth. Qualified de-addiction clinicians treat opioid dependence as a health condition with compassionate, confidential care.',
      },
      {
        id: 'opi-3',
        statement: 'Mixing opioids with alcohol or sedative tablets increases breathing risks.',
        isFact: true,
        explanation:
          'Fact. Both depress the nervous system, making dangerous slowed breathing much more likely.',
      },
    ],
    lastReviewed: 'Last reviewed: DEMO DATA (2026)',
    sourceAttribution: STANDARD_ATTRIBUTION,
    audioDurationLabel: '2:00 calm summary',
    audioSummaryScript:
      'Key reminder: Opioid dependence is a medical health issue, never a moral failing. Confidential, qualified medical support is available through 14446.',
  },
  {
    slug: 'inhalants',
    title: 'Inhalants',
    hindiTitle: 'इनहेलेंट्स (Inhalants)',
    summary: 'Why household glues, thinners, and solvents pose immediate risks to brain and heart health.',
    readingTime: '3 min read',
    overview:
      'Inhalants are chemical vapours found in everyday products such as adhesives, correction fluids, or solvents. Because these chemicals rapidly displace oxygen and directly irritate delicate tissues, even a single episode can cause sudden harm.',
    knowTheRisks: [
      'Can cause sudden dizziness, fainting, confusion, or dangerous heart-rhythm disturbances even on first use.',
      'Repeated exposure can harm memory, coordination, hearing, and kidney or liver function.',
      'Chemical vapours are often flammable and can cause severe burns or accidents.',
    ],
    signsToSeekSupport: [
      'Frequent headaches, nausea, sores around the mouth/nose, or unexplained drowsiness.',
      'Using vapours to escape stress, loneliness, or peer pressure.',
      'Noticeable drop in school attendance, energy, or balance.',
    ],
    safeNextSteps: [
      'Move immediately into fresh air if you or someone else feels dizzy or unwell, and seek medical help if symptoms persist.',
      'Talk openly with a trusted adult, campus counsellor, or Tele-MANAS (14416).',
      'Explore Sahyog’s grounding exercises and support finder for safe local alternatives.',
    ],
    quiz: [
      {
        id: 'inh-1',
        statement: 'Everyday stationery or household glues are safe to inhale because they are sold in ordinary shops.',
        isFact: false,
        explanation:
          'Myth. Household solvents contain toxic chemicals never meant to enter the lungs or bloodstream and can cause sudden medical emergencies.',
      },
      {
        id: 'inh-2',
        statement: 'Fresh air and prompt medical attention matter if someone feels faint after vapour exposure.',
        isFact: true,
        explanation:
          'Fact. Moving to fresh air and getting qualified medical evaluation protects brain and heart safety.',
      },
      {
        id: 'inh-3',
        statement: 'Young people who turn to inhalants deserve calm, supportive help rather than shaming.',
        isFact: true,
        explanation:
          'Fact. Compassionate listening and early support make recovery far more likely.',
      },
    ],
    lastReviewed: 'Last reviewed: DEMO DATA (2026)',
    sourceAttribution: STANDARD_ATTRIBUTION,
    audioDurationLabel: '1:30 calm summary',
    audioSummaryScript:
      'Key reminder: Household solvents carry immediate health risks even on first use. Reaching out early to a trusted adult or 14416 keeps you safe.',
  },
  {
    slug: 'prescription-pills',
    title: 'Prescription pills',
    hindiTitle: 'प्रिस्क्रिप्शन दवाइयाँ (Prescription pills)',
    summary: 'Staying safe with sedatives, sleep tablets, and pain or focus medicines.',
    readingTime: '4 min read',
    overview:
      'Prescription medicines such as sedatives, anti-anxiety tablets, or strong painkillers help people when prescribed and monitored by a qualified doctor. Taking someone else’s prescription, taking extra tablets for exam stress or sleep, or mixing them with alcohol can quickly become unsafe.',
    knowTheRisks: [
      'Unprescribed sedatives or sleep pills can cause heavy drowsiness, memory gaps, and slowed breathing.',
      'Combining calming tablets with alcohol or painkillers multiplies breathing and overdose risks.',
      'Stopping regular sedative use suddenly without medical advice can cause rebound anxiety or serious physical symptoms.',
      'Counterfeit tablets bought outside licensed pharmacies may contain unknown, dangerous ingredients.',
    ],
    signsToSeekSupport: [
      'Taking a medicine in higher amounts or longer than prescribed.',
      'Borrowing or buying prescription tablets without seeing a doctor.',
      'Feeling unable to face exams, sleep, or social events without a tablet.',
    ],
    safeNextSteps: [
      'Never change or abruptly stop prescribed medication on your own — consult a qualified doctor for a safe plan.',
      'Use non-medicine stress tools such as paced breathing, sleep hygiene, and Tele-MANAS (14416) counselling.',
      'Store medicines safely and never share prescriptions with friends.',
    ],
    quiz: [
      {
        id: 'rx-1',
        statement: 'A doctor-prescribed pill is always safe for a friend with similar stress or sleep trouble.',
        isFact: false,
        explanation:
          'Myth. Prescriptions are tailored to an individual’s medical history and health checks. Sharing pills can be dangerous.',
      },
      {
        id: 'rx-2',
        statement: 'If you have been taking sedative tablets regularly, a doctor can guide you on stepping down safely.',
        isFact: true,
        explanation:
          'Fact. Medical supervision avoids uncomfortable or unsafe withdrawal effects.',
      },
      {
        id: 'rx-3',
        statement: 'Mixing sleeping pills with alcohol is safe as long as the amount is small.',
        isFact: false,
        explanation:
          'Myth. Both slow down the central nervous system and breathing, so combining them is unsafe.',
      },
    ],
    lastReviewed: 'Last reviewed: DEMO DATA (2026)',
    sourceAttribution: STANDARD_ATTRIBUTION,
    audioDurationLabel: '1:50 calm summary',
    audioSummaryScript:
      'Key reminder: Medicines work safely only under a doctor’s guidance. If you are leaning on tablets for sleep or stress, a clinician can help you step down safely.',
  },
];
