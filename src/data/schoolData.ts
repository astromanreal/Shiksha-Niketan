import type { PageRoute } from '../types';

export const SCHOOL_INFO = {
  name: 'Shiksha Niketan',
  directoryName: 'Shiksha Niketan Pirtand',
  shortTagline:
    'A warm, safe, and joyful beginning for young learners near Chirki, Pirtand.',
  establishedYear: '2014',
  udiseCode: '20061014304',
  medium: 'English Medium',
  category: 'Co-Educational · Pre-Primary to Class 8',
  block: 'Pirtand Block',
  district: 'Giridih District',
  state: 'Jharkhand',
  pincode: '825108',
  fallbackAddress:
    'Near M.S. Chirki, Pirtand Block, Giridih District, Jharkhand – 825108',
  coordinates: {
    lat: 24.0489505,
    lng: 86.1577625,
  },
  googleMapsUrl:
    'https://www.google.com/maps/place/SHIKSHA+NIKETAN/@24.0480318,86.1592064,898m/data=!3m1!1e3!4m6!3m5!1s0x39f4072085eec35b:0x473f31066f864a67!8m2!3d24.0489505!4d86.1577625!16s%2Fg%2F11b808hch5',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=24.0489505,86.1577625',
  officeHoursNote: 'Monday – Saturday · Morning School Hours (confirm seasonal timing at school office)',
};

export const MEDIA = {
  heroCampus: '/src/assets/images/hero_campus_morning_1798607647523.jpg',
  classroom: '/src/assets/images/classroom_activity_learning_1798607647725.jpg',
  artCraft: '/src/assets/images/kids_art_craft_day_1798607645357.jpg',
  sports: '/src/assets/images/school_sports_morning_1798607649151.jpg',
  celebration: '/src/assets/images/annual_celebration_stage_1798607647598.jpg',
  readingCorner: '/src/assets/images/early_learning_corner_1798607649696.jpg',
};

export const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'About', route: 'about' },
  { label: 'Academics', route: 'academics' },
  { label: 'Events', route: 'events' },
  { label: 'Reviews', route: 'reviews' },
  { label: 'Contact', route: 'contact' },
];

export const HIGHLIGHTS = [
  {
    number: '01',
    title: 'Caring, Patient Teachers',
    description:
      'Small, approachable classrooms where every child is known by name and guided with gentle encouragement.',
    accent: 'royal' as const,
  },
  {
    number: '02',
    title: 'Activity-Based Learning',
    description:
      'Concepts are introduced through counting beads, storytelling, drawing, phonics games, and hands-on group work.',
    accent: 'sunshine' as const,
  },
  {
    number: '03',
    title: 'Safe, Welcoming Campus',
    description:
      'A calm neighborhood setting near Chirki with attentive supervision, clean drinking water, and child-friendly spaces.',
    accent: 'leaf' as const,
  },
  {
    number: '04',
    title: 'Strong Early Foundation',
    description:
      'Steady focus on reading confidence, neat handwriting, everyday English, Hindi, and core mathematics from day one.',
    accent: 'royal' as const,
  },
];

export interface AcademicStage {
  id: 'pre-primary' | 'primary' | 'upper-primary';
  label: string;
  classes: string;
  ageRange: string;
  summary: string;
  subjects: string[];
  methods: string[];
  outcome: string;
}

export const ACADEMIC_STAGES: AcademicStage[] = [
  {
    id: 'pre-primary',
    label: 'Pre-Primary',
    classes: 'Nursery, LKG & UKG',
    ageRange: 'Ages 3 – 5½ years',
    summary:
      'A gentle transition from home to school centered on spoken confidence, motor skills, curiosity, and joyful social habits.',
    subjects: [
      'Early English Phonics & Picture Vocabulary',
      'Hindi Swar & Vyanjan Introduction',
      'Pre-Number Concepts, Shapes & Counting',
      'Rhymes, Storytelling & Conversation',
      'Drawing, Colouring & Fine-Motor Play',
      'Good Habits, Sharing & Basic Hygiene',
    ],
    methods: [
      'Guided play with wooden blocks, flashcards, and sorting beads',
      'Daily circle-time songs and simple action rhymes',
      'Tracing patterns in sand, slate, and wide-ruled notebooks',
    ],
    outcome:
      'Children settle happily into school routines, recognize letters and numbers, express basic needs clearly, and love coming to class.',
  },
  {
    id: 'primary',
    label: 'Primary School',
    classes: 'Classes 1 to 5',
    ageRange: 'Ages 6 – 10 years',
    summary:
      'Building rock-solid foundational literacy, numeracy, and curiosity across core subjects with daily teacher feedback.',
    subjects: [
      'English Reading, Grammar & Spoken Practice',
      'Hindi Literature, Vyakaran & Comprehension',
      'Mathematics & Mental Arithmetic',
      'Environmental Studies (EVS) & General Knowledge',
      'Art, Craft & Handwriting Improvement',
      'Physical Education, Moral Values & Discipline',
    ],
    methods: [
      'Concept-first explanations supported by charts and classroom examples',
      'Daily reading aloud and guided notebook correction',
      'Weekly revision quizzes designed to build confidence without fear',
    ],
    outcome:
      'Students read fluently in English and Hindi, solve everyday math problems independently, and develop steady study habits.',
  },
  {
    id: 'upper-primary',
    label: 'Upper Primary',
    classes: 'Classes 6 to 8',
    ageRange: 'Ages 11 – 14 years',
    summary:
      'Strengthening analytical thinking, clear written expression, and readiness for high school board pathways.',
    subjects: [
      'English Language & Composition',
      'Hindi & Regional Language Foundation',
      'Mathematics (Algebra, Geometry & Word Problems)',
      'Science (Basic Physics, Chemistry & Biology)',
      'Social Science (History, Geography & Civics)',
      'General Knowledge, Debate & Co-Curriculars',
    ],
    methods: [
      'Structured note-making and regular chapter assessments',
      'Step-by-step problem solving with individual doubt clearing',
      'Class presentations and group projects for stage confidence',
    ],
    outcome:
      'Learners transition smoothly into secondary school with disciplined routines, strong fundamentals, and respectful character.',
  },
];

export const DAILY_ROUTINE = [
  {
    slot: 'Slot 1 · Morning Arrival',
    activity: 'Welcome Gate & Warm-Up',
    detail: 'Teachers greet children warmly at arrival; quiet reading or free drawing before the bell.',
  },
  {
    slot: 'Slot 2 · Assembly',
    activity: 'Morning Prayer, Pledge & Thought of the Day',
    detail: 'Short, uplifting assembly with national anthem, good habits reminder, and simple physical stretching.',
  },
  {
    slot: 'Slot 3 · Core Learning',
    activity: 'Literacy & Numeracy Sessions',
    detail: 'Fresh morning focus reserved for English reading, Hindi, and hands-on mathematics.',
  },
  {
    slot: 'Slot 4 · Mid-Morning Break',
    activity: 'Tiffin & Water Break',
    detail: 'Supervised healthy snack break where students practice handwashing and sharing with classmates.',
  },
  {
    slot: 'Slot 5 · Exploration',
    activity: 'EVS, Science, Art & Activity Period',
    detail: 'Creative drawing, storytelling, craft work, oral speaking practice, and outdoor movement.',
  },
  {
    slot: 'Slot 6 · Wrap-Up',
    activity: 'Homework Diary & Safe Dismissal',
    detail: 'Clear diary notes for parents, bag check, and calm supervised handover at the school gate.',
  },
];

export type EventCategory = 'All' | 'Annual & Cultural' | 'Festivals' | 'Creative & Sports' | 'Parents';

export interface SchoolEventCard {
  id: string;
  title: string;
  category: Exclude<EventCategory, 'All'>;
  seasonLabel: string;
  description: string;
  image?: string;
  placeholderTone: 'sunshine' | 'leaf' | 'royal';
  isPhotoPlaceholder: boolean;
}

export const SCHOOL_EVENTS: SchoolEventCard[] = [
  {
    id: 'annual-day',
    title: 'Annual Cultural Function',
    category: 'Annual & Cultural',
    seasonLabel: 'Annual Event · Date to be announced',
    description:
      'A joyful celebration where students present welcome songs, short skits, poetry recitations, and group dances for families.',
    image: MEDIA.celebration,
    placeholderTone: 'sunshine',
    isPhotoPlaceholder: false,
  },
  {
    id: 'art-craft-day',
    title: 'Art, Craft & Handwriting Day',
    category: 'Creative & Sports',
    seasonLabel: 'Term Activity · Photos slot ready',
    description:
      'Hands-on drawing, origami, clay modeling, and neat handwriting showcases encouraging patience and imagination.',
    image: MEDIA.artCraft,
    placeholderTone: 'royal',
    isPhotoPlaceholder: false,
  },
  {
    id: 'sports-morning',
    title: 'Annual Sports & Outdoor Games',
    category: 'Creative & Sports',
    seasonLabel: 'Winter Term · Date to be announced',
    description:
      'Friendly relay races, balancing games, morning PT drills, and team races designed for every child to participate.',
    image: MEDIA.sports,
    placeholderTone: 'leaf',
    isPhotoPlaceholder: false,
  },
  {
    id: 'independence-republic',
    title: 'Independence & Republic Day',
    category: 'Annual & Cultural',
    seasonLabel: '15 August & 26 January',
    description:
      'Flag hoisting ceremony, patriotic songs, inspiring student speeches, and sweet distribution with parents and elders.',
    placeholderTone: 'royal',
    isPhotoPlaceholder: true,
  },
  {
    id: 'saraswati-puja',
    title: 'Basant Panchami & Saraswati Puja',
    category: 'Festivals',
    seasonLabel: 'Spring Festival · Seasonal date',
    description:
      'Traditional campus gathering celebrating learning, music, and new beginnings with flowers and devotional singing.',
    placeholderTone: 'sunshine',
    isPhotoPlaceholder: true,
  },
  {
    id: 'diwali-holi-teachers',
    title: 'Teachers’ Day & Festival Celebrations',
    category: 'Festivals',
    seasonLabel: 'September & Festive Months',
    description:
      'Card making, diya decoration, and cultural warmth celebrating our teachers, Diwali, Holi, and regional Jharkhand festivals.',
    placeholderTone: 'leaf',
    isPhotoPlaceholder: true,
  },
  {
    id: 'ptm',
    title: 'Parent–Teacher Meetings (PTM)',
    category: 'Parents',
    seasonLabel: 'After Every Term Assessment',
    description:
      'Calm one-on-one conversations reviewing each child’s reading progress, classroom confidence, attendance, and home support.',
    placeholderTone: 'royal',
    isPhotoPlaceholder: true,
  },
  {
    id: 'science-story-fair',
    title: 'Storytelling & Show-and-Tell Week',
    category: 'Parents',
    seasonLabel: 'Monthly Classroom Showcase',
    description:
      'Young learners speak on a favorite story, plant, or drawing to overcome shyness and grow confident on stage.',
    placeholderTone: 'sunshine',
    isPhotoPlaceholder: true,
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Enquire or Visit the Campus',
    description:
      'Submit the short enquiry form below, call the office, or visit Shiksha Niketan near Chirki during morning school hours.',
  },
  {
    step: '02',
    title: 'Meet Teachers & Tour Classrooms',
    description:
      'Walk through the classrooms, discuss your child’s comfort level, and get clear answers on timings, routine, and fee structure.',
  },
  {
    step: '03',
    title: 'Submit Application & Documents',
    description:
      'Complete the admission form along with basic birth, residence, and previous school records listed in the checklist below.',
  },
  {
    step: '04',
    title: 'Confirmation & Welcome Day',
    description:
      'Receive class placement, booklist, and uniform details so your child starts the new term relaxed and ready.',
  },
];

export const DOCUMENT_CHECKLIST = [
  {
    id: 'birth-cert',
    label: 'Birth Certificate (photocopy)',
    note: 'Required for age verification in Pre-Primary and Class 1.',
  },
  {
    id: 'photos',
    label: 'Passport-size Photographs (2–4 copies)',
    note: 'Recent photographs of the student (and parent/guardian if requested).',
  },
  {
    id: 'student-aadhaar',
    label: 'Student Aadhaar Card (copy, if available)',
    note: 'Helpful for school records and future academic registrations.',
  },
  {
    id: 'parent-id',
    label: 'Parent / Guardian ID & Address Proof',
    note: 'Aadhaar card or valid local ID for contact verification.',
  },
  {
    id: 'tc-report',
    label: 'Previous School Report Card / Transfer Certificate (TC)',
    note: 'Applicable for students seeking admission to Class 2 and above.',
  },
];

export const AGE_GUIDELINES = [
  { stage: 'Nursery', age: '3 to 4 years', note: 'Editable guideline — confirm exact cut-off date at office' },
  { stage: 'LKG', age: '4 to 5 years', note: 'Basic comfort in group play and communication' },
  { stage: 'UKG', age: '5 to 6 years', note: 'Familiarity with letters, numbers, and pencil grip' },
  { stage: 'Class 1', age: '6 to 7 years', note: 'Aligned with NEP foundational age guidance' },
  { stage: 'Classes 2 – 8', age: '7 to 14 years', note: 'Simple friendly interaction based on previous class' },
];
