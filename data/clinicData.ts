export type ServiceCategory =
  | "Implantology"
  | "Restorative"
  | "Surgical"
  | "Preventive & Diagnostics";

export interface ServiceItem {
  id: string;
  slug: string;
  category: ServiceCategory;
  title: string;
  shortDesc: string;
  fullDesc: string;
  duration: string;
  recovery: string;
  benefits: string[];
  image: string;
  featuredOnHome?: boolean;
}

export interface DentistProfile {
  id: string;
  name: string;
  qualification: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
  education: {
    degree: string;
    institution: string;
    label: string;
  }[];
  focusAreas: string[];
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  treatment: string;
  rating: number;
  quote: string;
  image?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  name: "Sanjeevni Dental Clinic & Implant Centre",
  shortName: "Sanjeevni Dental",
  tagline: "Advanced Dental Care. Healthy Smiles for Life.",
  demoNotice: "",

  doctorName: "Dr. Rohit Tomar",
  doctorQualification: "BDS | Implantologist | MPH",

  phoneDisplay: "+91 97587 90907",
  phoneHref: "tel:+919758790907",

  whatsappNumber: "919536005002",
  whatsappDisplay: "+91 95360 05002",

  email: "rohitotomar1116@gmail.com",

  address:
    "Hotel Prem Plaza, Main Road, Opposite SBI Bank, Punjabi Colony, Vikasnagar, Uttarakhand 248198, India",
  city: "Vikasnagar",
  state: "Uttarakhand",
  postalCode: "248198",
  country: "IN",

  facebookUrl:
    "https://www.facebook.com/Dr-Rohit-Tomar-sanjeeevni-dental-clinic-and-implant-centre-102673401417728/",
  instagramUrl: "https://www.instagram.com/dr_rohit_tomar/",

  hours: [] as { days: string; time: string }[],
};

export function getWhatsAppBookingUrl(treatmentName?: string): string {
  const message = treatmentName
    ? `Hello Dr. Rohit Tomar, I would like to book an appointment for *${treatmentName}* at Sanjeevni Dental Clinic & Implant Centre.`
    : "Hello, I would like to book an appointment at Sanjeevni Dental Clinic & Implant Centre.";
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function getClinicMapsUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CLINIC_INFO.address
  )}`;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "dental-implants",
    slug: "dental-implants",
    category: "Implantology",
    title: "Dental Implants",
    shortDesc:
      "Dental implant solutions for replacing missing teeth and restoring smile function.",
    fullDesc:
      "Dental implants are designed to replace missing tooth roots and support dental restorations. Treatment suitability and the appropriate procedure are determined after a thorough clinical examination.",
    duration: "Based on treatment plan",
    recovery: "Varies by individual",
    benefits: [
      "Long-term option for replacing missing teeth",
      "Designed to support natural chewing function",
      "Treatment planned according to individual needs",
    ],
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
    featuredOnHome: true,
  },
  {
    id: "root-canal-treatment",
    slug: "root-canal-treatment",
    category: "Restorative",
    title: "Root Canal Treatment",
    shortDesc:
      "Treatment for infected or damaged dental pulp to help preserve natural teeth.",
    fullDesc:
      "Root canal treatment addresses infection or damage inside a tooth. The dentist examines the tooth and recommends an appropriate treatment plan to save the natural tooth structure.",
    duration: "Based on treatment plan",
    recovery: "Varies by individual",
    benefits: [
      "Aims to preserve the natural tooth",
      "Addresses infection inside the tooth",
      "Restores the tooth with appropriate dental restoration",
    ],
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
    featuredOnHome: true,
  },
  {
    id: "ceramic-crowns-bridges",
    slug: "ceramic-crowns-bridges",
    category: "Restorative",
    title: "Ceramic Crowns & Bridges",
    shortDesc:
      "Dental restorations for damaged teeth and selected cases of missing teeth.",
    fullDesc:
      "Ceramic crowns and bridges are restorative options used to improve the structure, appearance, and function of teeth. The suitable restoration depends on the patient's dental condition.",
    duration: "Based on treatment plan",
    recovery: "Varies by individual",
    benefits: [
      "Strengthens and restores damaged teeth",
      "Reliable option for replacing missing teeth",
      "Designed to complement natural-looking smiles",
    ],
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80",
    featuredOnHome: true,
  },
  {
    id: "laser-dentistry",
    slug: "laser-dentistry",
    category: "Surgical",
    title: "Laser Dentistry",
    shortDesc:
      "Dental procedures using laser technology where clinically appropriate.",
    fullDesc:
      "Laser dentistry may be used for selected dental and soft-tissue procedures. The dentist determines whether laser treatment is suitable after clinical examination.",
    duration: "Depends on procedure",
    recovery: "Varies by procedure",
    benefits: [
      "Technology-assisted dental procedures",
      "May be suitable for selected soft-tissue treatments",
      "Treatment selected according to clinical needs",
    ],
    image:
      "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=80",
    featuredOnHome: true,
  },
  {
    id: "composite-bonding",
    slug: "composite-bonding",
    category: "Restorative",
    title: "Composite Bonding",
    shortDesc:
      "Tooth-coloured composite restorations for selected cosmetic and restorative needs.",
    fullDesc:
      "Composite bonding uses tooth-coloured restorative material to address selected chips, gaps, and minor tooth-shape concerns. Suitability is assessed individually.",
    duration: "Depends on treatment",
    recovery: "Usually minimal downtime",
    benefits: [
      "Tooth-coloured restorative material",
      "Can address selected minor tooth imperfections",
      "Treatment planned for individual dental needs",
    ],
    image:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80",
    featuredOnHome: true,
  },
  {
    id: "tooth-wisdom-tooth-extraction",
    slug: "tooth-wisdom-tooth-extraction",
    category: "Surgical",
    title: "Tooth & Wisdom Tooth Extraction",
    shortDesc:
      "Assessment and removal of teeth when extraction is clinically recommended.",
    fullDesc:
      "Tooth extraction may be recommended for severely damaged, infected, or problematic teeth. Wisdom tooth cases are assessed carefully to determine the appropriate approach.",
    duration: "Depends on case complexity",
    recovery: "Varies by individual",
    benefits: [
      "Thorough clinical assessment before extraction",
      "Treatment based on tooth condition",
      "Clear post-treatment care guidance",
    ],
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80",
    featuredOnHome: true,
  },
  {
    id: "oral-maxillofacial-surgery",
    slug: "oral-maxillofacial-surgery",
    category: "Surgical",
    title: "Oral & Maxillofacial Surgery",
    shortDesc:
      "Consultation and surgical care for appropriate oral and maxillofacial conditions.",
    fullDesc:
      "Oral and maxillofacial procedures require individual assessment. The recommended treatment depends on the patient's condition and clinical findings.",
    duration: "Depends on procedure",
    recovery: "Varies by procedure",
    benefits: [
      "Individual clinical assessment",
      "Procedure-specific treatment planning",
      "Guidance on post-procedure aftercare",
    ],
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
    featuredOnHome: false,
  },
  {
    id: "dental-x-rays",
    slug: "dental-x-rays",
    category: "Preventive & Diagnostics",
    title: "Dental & Oral X-rays",
    shortDesc:
      "Dental imaging to assist examination and treatment planning when required.",
    fullDesc:
      "Dental X-rays help the dentist assess areas that cannot be fully examined visually. Imaging is recommended according to clinical requirements.",
    duration: "As required",
    recovery: "Not applicable",
    benefits: [
      "Supports accurate dental assessment",
      "Helps identify hidden dental problems early",
      "Assists precise treatment planning",
    ],
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80",
    featuredOnHome: false,
  },
  {
    id: "oral-cleaning",
    slug: "oral-cleaning",
    category: "Preventive & Diagnostics",
    title: "Oral Cleaning",
    shortDesc:
      "Professional dental cleaning to help maintain oral hygiene and gum health.",
    fullDesc:
      "Professional oral cleaning helps remove plaque and hardened deposits that accumulate on teeth. The dentist advises on an appropriate preventive cleaning schedule.",
    duration: "Depends on oral condition",
    recovery: "Usually minimal downtime",
    benefits: [
      "Helps maintain daily oral hygiene",
      "Removes accumulated plaque and deposits",
      "Supports long-term gum-health maintenance",
    ],
    image:
      "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=900&q=80",
    featuredOnHome: true,
  },
];

export const DENTISTS: DentistProfile[] = [
  {
    id: "d1",
    name: "Dr. Rohit Tomar",
    qualification: "BDS | Master of Public Health (MPH)",
    specialty: "Implantologist",
    experience: "15+ Years Experience",
    bio: "Dr. Rohit Tomar is associated with Sanjeevni Dental Clinic & Implant Centre in Vikasnagar, Uttarakhand. His professional profile combines clinical dental practice and implantology with public health education and research-oriented patient care.",
    image: "",
    education: [
      {
        label: "Postgraduate Qualification",
        degree: "Master of Public Health (MPH)",
        institution: "Academy of Scientific & Innovative Research (AcSIR)",
      },
      {
        label: "Dental Degree",
        degree: "Bachelor of Dental Surgery (BDS)",
        institution: "Dr. Bhimrao Ambedkar University, Agra",
      },
    ],
    focusAreas: [
      "Dental Implantology & Tooth Replacement",
      "Restorative & Endodontic Care",
      "Preventive Oral Health & Patient Education",
      "Evidence-Based Clinical Dentistry",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [];

export const FAQS: FaqItem[] = [
  {
    question: "Where is Sanjeevni Dental Clinic located?",
    answer:
      "The clinic is located at Hotel Prem Plaza, Main Road, opposite SBI Bank, Punjabi Colony, Vikasnagar, Uttarakhand 248198.",
  },
  {
    question: "How can I book an appointment?",
    answer:
      "You can contact the clinic by phone (+91 97587 90907) or WhatsApp (+91 95360 05002) to enquire about an appointment.",
  },
  {
    question: "What dental treatments are available?",
    answer:
      "The clinic's listed services include dental implants, root canal treatment, ceramic crowns and bridges, laser dentistry, composite bonding, tooth extraction, oral and maxillofacial surgery, dental X-rays, and oral cleaning.",
  },
  {
    question: "Are dental implants suitable for everyone?",
    answer:
      "Dental implant suitability depends on individual oral health, bone condition, and other clinical factors. A dental examination is necessary before deciding on treatment.",
  },
  {
    question: "How can I enquire about treatment costs?",
    answer:
      "Treatment costs depend on the procedure and individual clinical requirements. Please contact the clinic for consultation and cost information.",
  },
];