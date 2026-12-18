export interface NursingServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  careFocus: string[];
  iconName:
    | "Home"
    | "Users"
    | "HeartPulse"
    | "BedDouble"
    | "Baby"
    | "Droplets"
    | "Hospital"
    | "Accessibility"
    | "Bandage"
    | "Activity"
    | "Ambulance";
  image: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  location: string;
  rating: number;
  isPlaceholder?: boolean;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  url: string;
  enabled: boolean;
}

export const siteConfig = {
  brand: {
    name: "Prabha Nursing Services",
    shortName: "Prabha",
    tagline: "Care Today... Comfort Always...",
    footerTagline: "Your Health... Our Priority",
    copyrightYear: 2026,
    city: "Chennai, Tamil Nadu",
  },
  contact: {
    phones: [
      {
        display: "8925420964",
        href: "tel:8925420964",
        isPrimary: true,
      },
      {
        display: "7010918488",
        href: "tel:7010918488",
        isPrimary: false,
      },
    ],
    primaryCallHref: "tel:8925420964",
    email: {
      display: "prabhasabith@gmail.com",
      href: "mailto:prabhasabith@gmail.com",
    },
    address: {
      fullSingleLine:
        "Indira Illam, No. A/4, Postal Colony, Senthil Nagar, Chrompet, Chennai – 600044",
      lines: [
        "Indira Illam,",
        "No. A/4, Postal Colony,",
        "Senthil Nagar,",
        "Chrompet,",
        "Chennai – 600044.",
      ],
      mapSearchQuery:
        "Indira Illam, No. A/4, Postal Colony, Senthil Nagar, Chrompet, Chennai 600044",
    },
    /**
     * WhatsApp Configuration:
     * Leave `isConfirmed: false` and `number: ""` until the intended WhatsApp
     * number (e.g. "91925420964" or "918925420964") is confirmed.
     * Setting `isConfirmed: true` with a valid country-prefixed digits-only
     * number automatically activates all WhatsApp buttons site-wide.
     */
    whatsapp: {
      number: "",
      isConfirmed: false,
      pendingLabel: "WhatsApp (Number pending confirmation)",
      defaultMessage:
        "Hello Prabha Nursing Services, I would like to inquire about home nursing care.",
    },
  },
  navigation: [
    { id: "home", label: "Home", href: "#home" },
    { id: "services", label: "Services", href: "#services" },
    { id: "procedures", label: "Procedures", href: "#procedures" },
    { id: "about", label: "About Us", href: "#about" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "PROFESSIONAL & COMPASSIONATE CARE",
    titlePrefix: "Home Nursing Service @",
    badgeText: "24",
    badgeSubtext: "HOUR",
    subtitle: "Complete Care for a Healthier & Happier Life",
    highlights: ["Experienced Staff", "With Compassion"],
    primaryCta: { label: "Our Services", href: "#services" },
    secondaryCta: { label: "Contact Us", href: "#contact" },
    image: "/images/hero-nurse-elderly.jpg",
    imageAlt:
      "Compassionate female nurse caring for an elderly woman in a bright home setting",
  },
  servicesSection: {
    heading: "Our Nursing Services",
    subtitle: "Professional care at your doorstep",
    services: [
      {
        id: "home-nursing-service",
        title: "Home Nursing Service",
        shortDescription:
          "Dedicated 24-hour and shift-based nursing support in the comfort of your home.",
        fullDescription:
          "Reliable, attentive nursing care delivered right at home in Chennai so patients can recover and rest comfortably surrounded by family.",
        careFocus: [
          "Day, night, and 24-hour shift care",
          "Vital signs and medication reminders",
          "Daily hygiene and comfort support",
        ],
        iconName: "Home",
        image: "/images/hero-nurse-elderly.jpg",
      },
      {
        id: "elderly-care",
        title: "Elderly Care",
        shortDescription:
          "Respectful daily assistance, companionship, and health monitoring for seniors.",
        fullDescription:
          "Gentle, dignified support tailored to older adults who need help with daily routines, mobility, meals, and routine health checks at home.",
        careFocus: [
          "Mobility and fall-prevention support",
          "Routine blood pressure & sugar checks",
          "Warm companionship and daily assistance",
        ],
        iconName: "Users",
        image: "/images/elderly-home-care.jpg",
      },
      {
        id: "tracheostomy-care",
        title: "Tracheostomy Care",
        shortDescription:
          "Careful airway hygiene, suctioning support, and attentive monitoring at home.",
        fullDescription:
          "Attentive home nursing support focused on keeping tracheostomy sites clean, comfortable, and closely observed around the clock.",
        careFocus: [
          "Tube site cleaning and dressing care",
          "Airway hygiene and secretion management",
          "Continuous comfort observation",
        ],
        iconName: "HeartPulse",
        image: "/images/about-nursing-hands.jpg",
      },
      {
        id: "bed-ridden-care",
        title: "Bed Ridden Care",
        shortDescription:
          "Compassionate bedside care, turning schedules, hygiene, and comfort assistance.",
        fullDescription:
          "Full-time bedside nursing assistance designed to keep bedridden patients comfortable, clean, well-nourished, and cared for with dignity.",
        careFocus: [
          "Regular repositioning and pressure care",
          "Sponge bath, grooming & diaper changing",
          "Feeding support and daily comfort routines",
        ],
        iconName: "BedDouble",
        image: "/images/elderly-home-care.jpg",
      },
      {
        id: "baby-care",
        title: "Baby Care",
        shortDescription:
          "Gentle, attentive newborn and infant care support for families at home.",
        fullDescription:
          "Supportive home care for newborns and infants, helping parents with feeding routines, hygiene, bathing, and peaceful rest.",
        careFocus: [
          "Newborn bathing and hygiene routines",
          "Feeding schedule support",
          "Calm, attentive infant monitoring",
        ],
        iconName: "Baby",
        image: "/images/baby-care.jpg",
      },
      {
        id: "diabetes-care",
        title: "Diabetes Care",
        shortDescription:
          "Regular blood sugar tracking, timely medication reminders, and foot care support.",
        fullDescription:
          "Consistent at-home diabetes monitoring and daily routine guidance to help patients maintain steady comfort and healthy habits.",
        careFocus: [
          "Regular blood sugar checking",
          "Timely insulin & medication reminders",
          "Daily diet and foot-care assistance",
        ],
        iconName: "Droplets",
        image: "/images/elderly-home-care.jpg",
      },
      {
        id: "post-hospital-care",
        title: "Post-Hospital Care",
        shortDescription:
          "Smooth transition from hospital discharge to safe, attentive recovery at home.",
        fullDescription:
          "Structured post-discharge nursing care at home to help patients follow recovery plans, manage dressings, and regain strength peacefully.",
        careFocus: [
          "Post-discharge recovery monitoring",
          "Dressing, injections & vitals checks",
          "Comfortable rest and mobility assistance",
        ],
        iconName: "Hospital",
        image: "/images/about-nursing-hands.jpg",
      },
      {
        id: "disability-care",
        title: "Disability Care",
        shortDescription:
          "Respectful, patient-centered daily living assistance tailored to individual needs.",
        fullDescription:
          "Supportive home care focused on preserving independence, safety, and everyday comfort for individuals living with physical disabilities.",
        careFocus: [
          "Safe transfer and mobility help",
          "Personal hygiene and daily living support",
          "Dignified, patient-paced assistance",
        ],
        iconName: "Accessibility",
        image: "/images/elderly-home-care.jpg",
      },
      {
        id: "wound-management-care",
        title: "Wound Management Care",
        shortDescription:
          "Clean, attentive wound dressing and observation to support comfortable healing.",
        fullDescription:
          "Hygienic dressing changes and careful skin and wound observation at home to support clean healing and reduce discomfort.",
        careFocus: [
          "Hygienic sterile dressing changes",
          "Surgical and bedsore care routines",
          "Regular monitoring of healing progress",
        ],
        iconName: "Bandage",
        image: "/images/about-nursing-hands.jpg",
      },
      {
        id: "physiotherapy",
        title: "Physiotherapy",
        shortDescription:
          "Guided home mobility exercises to restore strength, balance, and flexibility.",
        fullDescription:
          "Supportive home physiotherapy sessions helping seniors and recovering patients rebuild strength, joint mobility, and everyday confidence.",
        careFocus: [
          "Gentle joint and muscle mobility work",
          "Post-surgery and stroke movement support",
          "Balance and walking confidence exercises",
        ],
        iconName: "Activity",
        image: "/images/physiotherapy-care.jpg",
      },
      {
        id: "ambulance-service",
        title: "Ambulance Service",
        shortDescription:
          "Prompt patient transport coordination for safe hospital visits and transfers.",
        fullDescription:
          "Coordinated ambulance support in Chennai to assist families with safe, timely medical transport between home and healthcare facilities.",
        careFocus: [
          "Home-to-hospital transport coordination",
          "Careful patient transfer support",
          "Quick phone coordination via 24-hour desk",
        ],
        iconName: "Ambulance",
        image: "/images/hero-nurse-elderly.jpg",
      },
    ] satisfies NursingServiceItem[],
  },
  proceduresSection: {
    heading: "Our Procedures",
    subtitle: "Essential clinical nursing procedures performed safely at home",
    procedures: [
      "Dressing",
      "Injections",
      "Catheter Care",
      "Catheter Insertion",
      "Ryles Tube Feeding",
      "B.P. Checking",
      "Blood Sugar Checking",
      "Temperature Checking",
      "Nebulization",
      "Diaper Changing",
    ],
  },
  aboutSection: {
    heading: "About Prabha Nursing Services",
    paragraphs: [
      "Prabha Nursing Services provides reliable and compassionate home nursing care for elderly, bedridden, and post-hospital patients. Our nursing team is dedicated to offering professional care and support in the comfort of your home.",
      "Our goal is to make quality healthcare accessible at home while ensuring comfort, dignity, and compassionate support for every patient.",
    ],
    highlights: [
      "Care delivered in the comfort and familiarity of home",
      "Focused on patient dignity, safety, and emotional warmth",
      "Supportive coordination for families across Chennai",
    ],
    image: "/images/about-nursing-hands.jpg",
    imageAlt:
      "Nurse gently holding an elderly patient's hands at home with warmth and care",
  },
  whyChooseUs: {
    heading: "Why Choose Us",
    subtitle: "Trusted home nursing built around comfort, dignity, and attentive support",
    features: [
      {
        id: "compassionate-care",
        title: "Compassionate Care",
        description:
          "Every patient is treated with patience, warmth, and respect in the comfort of their own home.",
        iconName: "Heart",
      },
      {
        id: "experienced-staff",
        title: "Experienced Staff",
        description:
          "Attentive nursing caregivers dedicated to dependable bedside support and daily health routines.",
        iconName: "ShieldCheck",
      },
      {
        id: "24-7-support",
        title: "24/7 Support",
        description:
          "Round-the-clock care availability and responsive phone support whenever your family needs assistance.",
        iconName: "Clock",
      },
      {
        id: "patient-centered-care",
        title: "Patient-Centered Care",
        description:
          "Personalized home care routines tailored to each patient's comfort, dignity, and recovery needs.",
        iconName: "Home",
      },
    ],
  },
  testimonialsSection: {
    heading: "What Our Clients Say",
    subtitle: "Kind words from families we care for",
    /**
     * Replace these placeholder entries with verified client testimonials
     * whenever genuine customer reviews are ready.
     */
    items: [
      {
        id: "testimonial-1",
        quote:
          "Excellent service and caring staff. Truly grateful for Prabha Nursing Services!",
        name: "Happy Client",
        location: "Chennai (Sample Review)",
        rating: 5,
        isPlaceholder: true,
      },
      {
        id: "testimonial-2",
        quote:
          "Compassionate, attentive home care that brought real peace of mind to our family while caring for our elderly parents.",
        name: "Happy Client",
        location: "Chrompet, Chennai (Sample Review)",
        rating: 5,
        isPlaceholder: true,
      },
      {
        id: "testimonial-3",
        quote:
          "Dependable 24-hour nursing support at home with patience, cleanliness, and genuine kindness every single day.",
        name: "Happy Client",
        location: "Chennai (Sample Review)",
        rating: 5,
        isPlaceholder: true,
      },
    ] satisfies TestimonialItem[],
  },
  socialLinks: [
    {
      id: "facebook",
      label: "Facebook",
      url: "",
      enabled: false,
    },
    {
      id: "instagram",
      label: "Instagram",
      url: "",
      enabled: false,
    },
    {
      id: "youtube",
      label: "YouTube",
      url: "",
      enabled: false,
    },
  ] satisfies SocialLinkItem[],
};

export function getWhatsAppHref(): string | null {
  const { whatsapp } = siteConfig.contact;
  if (!whatsapp.isConfirmed) return null;
  const digits = whatsapp.number.replace(/\D/g, "");
  if (!digits) return null;
  const text = encodeURIComponent(whatsapp.defaultMessage);
  return `https://wa.me/${digits}?text=${text}`;
}

export function getGoogleMapsEmbedUrl(): string {
  const q = encodeURIComponent(siteConfig.contact.address.mapSearchQuery);
  return `https://maps.google.com/maps?q=${q}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

export function getGoogleMapsExternalUrl(): string {
  const q = encodeURIComponent(siteConfig.contact.address.mapSearchQuery);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}
