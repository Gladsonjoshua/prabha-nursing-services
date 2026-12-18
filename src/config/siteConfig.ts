export interface NursingServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  whatItIncludes: string[];
  benefits: string[];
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
    | "Activity";
  image: string;
  imageAlt: string;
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
     * Activated using India country code + confirmed contact number 8925420964.
     */
    whatsapp: {
      number: "918925420964",
      isConfirmed: true,
      pendingLabel: "Chat on WhatsApp",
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
          "Prabha Nursing Services brings dependable, attentive nursing care directly to your home in Chennai. Whether your loved one needs daytime assistance, overnight monitoring, or round-the-clock support, our team ensures consistent, respectful bedside care.",
        whatItIncludes: [
          "Daytime, night-shift, and 24-hour home nursing support",
          "Regular vital signs checking (temperature, pulse, B.P.)",
          "Timely medication reminders and routine care logs",
          "Personal hygiene, grooming, and daily comfort assistance",
        ],
        benefits: [
          "Patients rest and recover in familiar home surroundings",
          "Reduces the stress of frequent hospital visits for routine care",
          "Gives family members reliable peace of mind around the clock",
        ],
        iconName: "Home",
        image: "/images/hero-nurse-elderly.jpg",
        imageAlt: "Female home nurse caring for an elderly patient at home",
      },
      {
        id: "elderly-care",
        title: "Elderly Care",
        shortDescription:
          "Respectful daily assistance, companionship, and health monitoring for seniors.",
        fullDescription:
          "Warm, dignified home support tailored to senior citizens who benefit from steady assistance with everyday routines, gentle mobility support, routine health monitoring, and caring companionship.",
        whatItIncludes: [
          "Daily personal care, bathing, and dressing assistance",
          "Safe walking, transfer, and fall-prevention support",
          "Routine blood pressure, temperature, and sugar checking",
          "Friendly conversation, meal reminders, and attentive companionship",
        ],
        benefits: [
          "Preserves dignity and comfort in the senior's own home",
          "Helps prevent loneliness with calm, respectful companionship",
          "Supports working family members with dependable daytime or 24-hour care",
        ],
        iconName: "Users",
        image: "/images/elderly-home-care.jpg",
        imageAlt:
          "Nurse checking blood pressure and assisting an elderly person at home",
      },
      {
        id: "tracheostomy-care",
        title: "Tracheostomy Care",
        shortDescription:
          "Careful airway hygiene, suctioning support, and attentive monitoring at home.",
        fullDescription:
          "Focused home nursing assistance for patients with a tracheostomy, centered on clean airway hygiene, gentle site dressing, oxygen-saturation observation, and calm comfort support at home.",
        whatItIncludes: [
          "Clean tracheostomy tube site care and dressing changes",
          "Gentle secretion management and suctioning assistance",
          "Nebulization support and oxygen-level monitoring",
          "Continuous comfort observation and prompt family updates",
        ],
        benefits: [
          "Helps keep the airway clean and comfortable at home",
          "Reduces anxiety for families managing airway care routines",
          "Consistent monitoring supports calmer rest day and night",
        ],
        iconName: "HeartPulse",
        image: "/images/tracheostomy-care.jpg",
        imageAlt:
          "Clinical pulse oximeter and airway comfort monitoring equipment",
      },
      {
        id: "bed-ridden-care",
        title: "Bed Ridden Care",
        shortDescription:
          "Compassionate bedside care, turning schedules, hygiene, and comfort assistance.",
        fullDescription:
          "Gentle, full-time bedside support designed to keep bedridden patients clean, nourished, comfortable, and cared for with patience and dignity throughout the day and night.",
        whatItIncludes: [
          "Scheduled repositioning and turning for comfort",
          "Sponge bathing, linen changing, and diaper changing",
          "Feeding support including Ryles tube feeding routines",
          "Regular vital checks and attentive bedside presence",
        ],
        benefits: [
          "Supports skin comfort and hygiene for long-term bed rest",
          "Relieves physical strain on family caregivers at home",
          "Ensures gentle, patient-paced care with constant dignity",
        ],
        iconName: "BedDouble",
        image: "/images/bed-ridden-care.jpg",
        imageAlt:
          "Healthcare caregiver monitoring blood pressure and vitals at bedside",
      },
      {
        id: "baby-care",
        title: "Baby Care",
        shortDescription:
          "Gentle, attentive newborn and infant care support for families at home.",
        fullDescription:
          "Calm, caring home support for newborns, infants, and new mothers—helping families maintain hygienic baby routines, restful sleep habits, and attentive everyday infant care.",
        whatItIncludes: [
          "Gentle newborn sponge bathing and hygiene care",
          "Support with feeding routines and burping comfort",
          "Diaper changing, swaddling, and clean crib upkeep",
          "Attentive temperature checks and peaceful sleep observation",
        ],
        benefits: [
          "Helps new parents rest and recover with reliable home help",
          "Keeps infant routines clean, calm, and consistent",
          "Provides reassuring extra hands during the early months at home",
        ],
        iconName: "Baby",
        image: "/images/baby-care.jpg",
        imageAlt: "Female nurse gently caring for a peaceful newborn baby",
      },
      {
        id: "diabetes-care",
        title: "Diabetes Care",
        shortDescription:
          "Regular blood sugar tracking, timely medication reminders, and foot care support.",
        fullDescription:
          "Consistent at-home diabetes monitoring and daily lifestyle support to help patients stay on track with blood sugar checks, meal timing, medication reminders, and skin and foot care.",
        whatItIncludes: [
          "Scheduled blood sugar checking using glucometer logs",
          "Timely meal, hydration, and medication reminders",
          "Daily skin inspection and gentle foot hygiene care",
          "Blood pressure and general comfort monitoring",
        ],
        benefits: [
          "Keeps daily blood sugar readings organized for doctor reviews",
          "Helps seniors avoid missed doses or irregular routines",
          "Encourages steady, comfortable daily habits at home",
        ],
        iconName: "Droplets",
        image: "/images/diabetes-care.jpg",
        imageAlt: "Blood glucose meter testing for regular diabetes monitoring",
      },
      {
        id: "post-hospital-care",
        title: "Post-Hospital Care",
        shortDescription:
          "Smooth transition from hospital discharge to safe, attentive recovery at home.",
        fullDescription:
          "Structured home nursing support following hospital discharge or surgery, helping patients transition smoothly from hospital beds to restful, well-supported recovery at home.",
        whatItIncludes: [
          "Regular B.P., temperature, and vitals monitoring",
          "Clean wound dressing, injections, and catheter care",
          "Timely medication reminders and nutrition assistance",
          "Gentle assistance with sitting up and short walks",
        ],
        benefits: [
          "Bridges the gap between hospital discharge and independent living",
          "Supports steady recovery in a quiet, hygienic home setting",
          "Keeps family members informed about daily recovery progress",
        ],
        iconName: "Hospital",
        image: "/images/post-hospital-care.jpg",
        imageAlt:
          "Nurse checking blood pressure and supporting a recovering patient",
      },
      {
        id: "disability-care",
        title: "Disability Care",
        shortDescription:
          "Respectful, patient-centered daily living assistance tailored to individual needs.",
        fullDescription:
          "Respectful, encouraging home support tailored to individuals living with mobility or physical challenges—helping make daily living safer, smoother, and more comfortable.",
        whatItIncludes: [
          "Safe wheelchair transfers and mobility assistance",
          "Bathing, dressing, toileting, and hygiene support",
          "Meal assistance and daily comfort routines",
          "Gentle range-of-motion encouragement as advised",
        ],
        benefits: [
          "Promotes independence and confidence at the patient's own pace",
          "Creates a safer daily home environment for mobility needs",
          "Supports family caregivers with dependable, respectful help",
        ],
        iconName: "Accessibility",
        image: "/images/disability-care.jpg",
        imageAlt: "Nurse safely assisting a patient in a wheelchair",
      },
      {
        id: "wound-management-care",
        title: "Wound Management Care",
        shortDescription:
          "Clean, attentive wound dressing and observation to support comfortable healing.",
        fullDescription:
          "Hygienic home wound dressing and skin care focused on keeping surgical incisions, pressure areas, and healing wounds clean, protected, and carefully observed.",
        whatItIncludes: [
          "Clean, gentle sterile dressing and bandage changes",
          "Careful inspection of dressing cleanliness and skin comfort",
          "Surgical stitch-site and bedsore hygiene routines",
          "Coordination with family for follow-up updates",
        ],
        benefits: [
          "Reduces uncomfortable travel to clinics just for dressing changes",
          "Maintains clean, consistent dressing schedules at home",
          "Supports comfortable, hygienic healing conditions",
        ],
        iconName: "Bandage",
        image: "/images/wound-management-care.jpg",
        imageAlt: "Clean sterile medical gauze for hygienic wound dressing care",
      },
      {
        id: "physiotherapy",
        title: "Physiotherapy",
        shortDescription:
          "Guided home mobility exercises to restore strength, balance, and flexibility.",
        fullDescription:
          "Supportive at-home mobility and physiotherapy sessions designed to help seniors and recovering patients improve joint flexibility, muscle strength, balance, and everyday movement confidence.",
        whatItIncludes: [
          "Gentle guided limb, shoulder, and knee mobility exercises",
          "Post-hospital and post-fracture movement recovery support",
          "Guided sitting, standing, and walking balance practice",
          "Comfort-paced stretching tailored to patient stamina",
        ],
        benefits: [
          "Eliminates tiring travel to outpatient therapy centers",
          "Encourages steady movement progress in a comfortable room",
          "Builds confidence for safer everyday mobility at home",
        ],
        iconName: "Activity",
        image: "/images/physiotherapy-care.jpg",
        imageAlt:
          "Physiotherapist guiding an elderly patient through gentle home exercises",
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
    subtitle:
      "Trusted home nursing built around comfort, dignity, and attentive support",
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
