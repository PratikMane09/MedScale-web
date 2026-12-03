// ─── Home Page Data ───────────────────────────────────────────────────────────
// Single source of truth for all home-page sections.
// When the project grows, swap these static arrays for API calls or CMS queries.

export const TREATMENTS = [
  {
    id: "cardiology",
    name: "Cardiac Surgery",
    img: "/treatment_cardiology.png",
    accentFrom: "from-sky-500",
    accentTo: "to-blue-600",
    badgeBg: "bg-sky-100",
    badgeText: "text-sky-700",
    border: "border-sky-100 hover:border-sky-300",
    tag: "High Success Rate",
    patients: "12,400+",
    desc: "Advanced heart bypass, valve replacement & TAVR by India's top cardiologists.",
    icon: "❤️",
  },
  {
    id: "oncology",
    name: "Cancer Treatment",
    img: "/treatment_oncology.png",
    accentFrom: "from-violet-500",
    accentTo: "to-purple-600",
    badgeBg: "bg-violet-100",
    badgeText: "text-violet-700",
    border: "border-violet-100 hover:border-violet-300",
    tag: "Latest Protocols",
    patients: "8,200+",
    desc: "Immunotherapy, CAR-T cell therapy, Proton Beam & targeted oncology treatments.",
    icon: "🔬",
  },
  {
    id: "orthopedic",
    name: "Orthopedics",
    img: "/treatment_orthopedic.png",
    accentFrom: "from-amber-500",
    accentTo: "to-orange-600",
    badgeBg: "bg-amber-100",
    badgeText: "text-amber-700",
    border: "border-amber-100 hover:border-amber-300",
    tag: "Minimally Invasive",
    patients: "18,600+",
    desc: "Robotic knee & hip replacement, spinal fusion, and sports injury rehabilitation.",
    icon: "🦴",
  },
  {
    id: "neurology",
    name: "Neurology",
    img: "/treatment_neurology.png",
    accentFrom: "from-cyan-500",
    accentTo: "to-teal-600",
    badgeBg: "bg-cyan-100",
    badgeText: "text-cyan-700",
    border: "border-cyan-100 hover:border-cyan-300",
    tag: "AI-Assisted",
    patients: "6,800+",
    desc: "Brain tumor resection, deep brain stimulation, stroke rehab & epilepsy surgery.",
    icon: "🧠",
  },
  {
    id: "transplant",
    name: "Organ Transplant",
    accentFrom: "from-rose-500",
    accentTo: "to-pink-600",
    badgeBg: "bg-rose-100",
    badgeText: "text-rose-700",
    border: "border-rose-100 hover:border-rose-300",
    tag: "High Survival Rate",
    patients: "3,100+",
    desc: "Kidney, liver, heart & lung transplants with world-class post-op care.",
    icon: "🏥",
  },
  {
    id: "ivf",
    name: "Fertility & IVF",
    accentFrom: "from-emerald-500",
    accentTo: "to-green-600",
    badgeBg: "bg-emerald-100",
    badgeText: "text-emerald-700",
    border: "border-emerald-100 hover:border-emerald-300",
    tag: "70%+ Success Rate",
    patients: "9,400+",
    desc: "IVF, ICSI, egg freezing, surrogacy & advanced reproductive endocrinology.",
    icon: "🌱",
  },
];

export const HOSPITALS = [
  {
    id: "aiims",
    name: "AIIMS New Delhi",
    location: "New Delhi, India",
    beds: "2,478",
    accreditation: "JCI & NABH",
    specialty: "Multi-Specialty",
    rating: 4.9,
    reviews: 3820,
    accent: "bg-gradient-to-br from-sky-500 to-blue-600",
    bar: "from-sky-400 to-blue-600",
    img: "/hospital_aiims.png",
  },
  {
    id: "medanta",
    name: "Medanta – The Medicity",
    location: "Gurugram, India",
    beds: "1,600",
    accreditation: "JCI Accredited",
    specialty: "Cardiac Excellence",
    rating: 4.8,
    reviews: 5210,
    accent: "bg-gradient-to-br from-violet-500 to-purple-600",
    bar: "from-violet-400 to-purple-600",
    img: "/hospital_medanta.png",
  },
  {
    id: "apollo",
    name: "Apollo Hospitals",
    location: "Chennai, India",
    beds: "3,000",
    accreditation: "JCI & ISO 9001",
    specialty: "Oncology Leader",
    rating: 4.9,
    reviews: 7640,
    accent: "bg-gradient-to-br from-emerald-500 to-teal-600",
    bar: "from-emerald-400 to-teal-600",
    img: "/hospital_apollo.png",
  },
  {
    id: "fortis",
    name: "Fortis Memorial",
    location: "Gurugram, India",
    beds: "1,000",
    accreditation: "JCI Accredited",
    specialty: "Neuro & Spine",
    rating: 4.7,
    reviews: 4110,
    accent: "bg-gradient-to-br from-amber-500 to-orange-600",
    bar: "from-amber-400 to-orange-600",
    img: "/hospital_fortis.png",
  },
];

export const DOCTORS = [
  { id: "sharma", name: "Dr. Priya Sharma",  specialty: "Cardiac Surgeon", exp: "22 Years", hospital: "AIIMS New Delhi",  rating: 4.9, ops: "5,400+", initials: "PS", gradient: "from-sky-500 to-blue-600", img: "/doctor_sharma.png" },
  { id: "mehta",  name: "Dr. Rajiv Mehta",   specialty: "Neuro Surgeon",   exp: "18 Years", hospital: "Medanta",          rating: 4.8, ops: "3,200+", initials: "RM", gradient: "from-violet-500 to-purple-600", img: "/doctor_mehta.jpg" },
  { id: "kapoor", name: "Dr. Anika Kapoor",  specialty: "Oncologist",      exp: "15 Years", hospital: "Apollo Hospitals", rating: 4.9, ops: "2,800+", initials: "AK", gradient: "from-emerald-500 to-teal-600", img: "/doctor_kapoor.jpg" },
  { id: "singh",  name: "Dr. Vikram Singh",  specialty: "Orthopedic",      exp: "20 Years", hospital: "Fortis Memorial",  rating: 4.7, ops: "6,100+", initials: "VS", gradient: "from-amber-500 to-orange-600", img: "/doctor_singh.jpg" },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Mitchell",
    country: "🇺🇸 United States",
    treatment: "Cardiac Bypass",
    rating: 5,
    savings: "74%",
    text: "MedScale coordinated everything — from visa assistance to post-op physio. My surgeon at Medanta was phenomenal. Saved 74% compared to US costs. I'm back hiking!",
  },
  {
    id: 2,
    name: "James Okonkwo",
    country: "🇬🇧 United Kingdom",
    treatment: "Knee Replacement",
    rating: 5,
    savings: "68%",
    text: "I was sceptical about medical tourism, but MedScale's end-to-end support gave me total confidence. Apollo's robotic surgery was flawless. Zero complications.",
  },
  {
    id: 3,
    name: "Maria Santos",
    country: "🇧🇷 Brazil",
    treatment: "IVF Treatment",
    rating: 5,
    savings: "60%",
    text: "After 3 failed IVF cycles at home, I came to India through MedScale. The fertility specialist was incredibly thorough. I'm now 6 months pregnant — life-changing!",
  },
];

export const COUNTRIES = [
  { flag: "🇮🇳", name: "India",     hospitals: "450+", tag: "Most Popular",    bgFrom: "from-orange-50", bgTo: "to-amber-50",   border: "border-orange-200" },
  { flag: "🇹🇭", name: "Thailand",  hospitals: "180+", tag: "Wellness Hub",    bgFrom: "from-sky-50",    bgTo: "to-cyan-50",    border: "border-sky-200" },
  { flag: "🇸🇬", name: "Singapore", hospitals: "120+", tag: "Premium Care",    bgFrom: "from-red-50",    bgTo: "to-rose-50",    border: "border-red-200" },
  { flag: "🇲🇾", name: "Malaysia",  hospitals: "95+",  tag: "Cost Effective",  bgFrom: "from-emerald-50",bgTo: "to-teal-50",    border: "border-emerald-200" },
  { flag: "🇹🇷", name: "Turkey",    hospitals: "210+", tag: "Aesthetics Hub",  bgFrom: "from-red-50",    bgTo: "to-pink-50",    border: "border-red-200" },
  { flag: "🇩🇪", name: "Germany",   hospitals: "300+", tag: "High-Tech",       bgFrom: "from-slate-50",  bgTo: "to-gray-50",    border: "border-slate-200" },
];

export const STATS = [
  { value: "97,000+", label: "Patients Treated",  icon: "👤" },
  { value: "850+",    label: "Partner Hospitals",  icon: "🏥" },
  { value: "122",     label: "Countries Served",   icon: "🌍" },
  { value: "65%",     label: "Average Savings",    icon: "💰" },
];

export const HOW_IT_WORKS = [
  { step: "01", icon: "📋", title: "Share Medical Reports",  desc: "Upload your diagnosis, scans, and history. Our specialists review within 24 hours." },
  { step: "02", icon: "🩺", title: "Free Doctor Opinion",    desc: "Get personalised treatment plans from top specialists — completely free." },
  { step: "03", icon: "✈️", title: "We Arrange Everything", desc: "Visa, flights, accommodation & hospital appointments — your coordinator handles all." },
  { step: "04", icon: "💊", title: "Get Treated & Recover", desc: "World-class treatment with our team on-ground. Post-care follow-ups included." },
];

export const NAV_LINKS = [
  { label: "Treatments",   href: "/#treatments" },
  { label: "Hospitals",    href: "/hospitals" },
  { label: "Doctors",      href: "/doctors" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About",        href: "/#about" },
];

export const TRUST_BADGES = [
  { icon: "✅", text: "Free Medical Opinion" },
  { icon: "✈️", text: "Visa & Travel Support" },
  { icon: "🌐", text: "100+ Languages" },
  { icon: "📞", text: "24/7 Support" },
];

export const SEARCH_SUGGESTIONS = [
  "Heart Bypass", "Knee Replacement", "IVF", "Brain Tumor", "Liver Transplant", "Cancer Treatment",
];

export const FOOTER_LINKS = {
  treatments: ["Cardiac Surgery", "Cancer Treatment", "Orthopedics", "Neurology", "Organ Transplant", "IVF & Fertility"],
  quickLinks: ["Find a Hospital", "Find a Doctor", "Patient Stories", "Cost Calculator", "Medical Visa", "Blog"],
  contact: [
    { icon: "📞", label: "+91 98765 43210" },
    { icon: "📧", label: "care@medscale.com" },
    { icon: "🕐", label: "24/7 Patient Support" },
    { icon: "🌐", label: "100+ Languages" },
  ],
};
