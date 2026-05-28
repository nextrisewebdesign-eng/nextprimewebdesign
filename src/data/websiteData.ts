export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatarClass: string;
}

export interface PainPoint {
  id: number;
  text: string;
}

export interface Stat {
  id: number;
  value: number;
  text: string;
}

export interface Feature {
  id: number;
  title: string;
  body: string;
  iconName: 'clock' | 'shield' | 'magnet';
}

export interface ProcessStep {
  id: string;
  title: string;
  body: string;
}

export interface Service {
  id: number;
  title: string;
  body: string;
  iconName: 'code' | 'message' | 'strategy' | 'growth';
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export const BRANDS: string[] = [
  'Serena Hotels',
  'VMX Fitness',
  'Absa',
  'Peach Cars',
  'BasiGO',
  'Food4Education',
  'Mahali Mzuri',
  'Mascardi'
];

export const PAIN_POINTS: PainPoint[] = [
  { id: 1, text: "You look less credible to high-ticket clients" },
  { id: 2, text: "You lose trust instantly vs modern competitors" },
  { id: 3, text: "You miss out on higher-value project opportunities" },
  { id: 4, text: "You remain stuck relying ONLY on word-of-mouth" }
];

export const STATS: Stat[] = [
  { id: 1, value: 87, text: "check websites before buying anything" },
  { id: 2, value: 64, text: "won't trust a business without a site" }
];

export const FEATURES: Feature[] = [
  {
    id: 1,
    iconName: 'clock',
    title: '24/7 SALESPERSON',
    body: 'Your website never sleeps and pitches your value perfectly every single time to every visitor.'
  },
  {
    id: 2,
    iconName: 'shield',
    title: 'INSTANT CREDIBILITY',
    body: 'Professional design that screams authority so you can command premium prices effortlessly.'
  },
  {
    id: 3,
    iconName: 'magnet',
    title: 'CLIENT MAGNET',
    body: 'Built-in conversion paths that guide visitors naturally from curiosity to \'I need to work with them\'.'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: '01',
    title: 'STRATEGY FIRST',
    body: 'We don\'t draw pixels until we understand your business goals and exactly who we are selling to.'
  },
  {
    id: '02',
    title: 'CONVERSION DESIGN',
    body: 'We build a visual identity that doesn\'t just look pretty—it builds deep psychological trust.'
  },
  {
    id: '03',
    title: 'LAUNCH & SUPPORT',
    body: 'We deploy your high-performance machine and ensure it stays running at peak efficiency 24/7.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: "Big shout out to NextPrime for our new site — it's live and we love it! It perfectly captures the experience we offer here at the camp. Really happy with how it turned out.",
    author: "Wilson Odhiambo",
    role: "General Manager, Mahali Mzuri Safari Camp",
    avatarClass: "avatar-wo"
  },
  {
    id: 't2',
    quote: "Honestly had a great experience through the whole process. They just got our vision immediately. The site fits our brand perfectly and we've had so many compliments since launch.",
    author: "Newton Kimani",
    role: "Mascardi Luxury Cars",
    avatarClass: "avatar-nk"
  },
  {
    id: 't3',
    quote: "We are super happy with the final result. NextPrime delivered a beautifully designed website that perfectly reflects who we are. Couldn't recommend them more highly.",
    author: "Daniel Kang'u",
    role: "General Manager, Nairobi Serena Hotel",
    avatarClass: "avatar-dk"
  },
  {
    id: 't4',
    quote: "By far the easiest team I've worked with. They made the whole process smooth and stress-free — and the website they delivered is sleek, clean, and exactly what we were looking for.",
    author: "Vallarine Akinyi",
    role: "VMX Fitness, The Village Market",
    avatarClass: "avatar-va"
  },
  {
    id: 't5',
    quote: "NextPrime completely understood the mission behind what we do — feeding over 600,000 children daily deserves a website that tells that story with impact. They delivered exactly that. The site is clean, purposeful, and truly represents who we are. The team is genuinely talented and the work they produce shows it. We're really proud of what they built for us.",
    author: "Wawira Njiru",
    role: "Founder & Executive Director, Food4Education (Tap2Eat)",
    avatarClass: "avatar-wn"
  },
  {
    id: 't6',
    quote: "NextPrime completely nailed it. They got our vision straight away and built us a website that looks sharp, feels premium, and truly represents our brand. The process was seamless and the results speak for themselves. Without a doubt the best web designers in the country — we're really proud of what they delivered.",
    author: "Kaoru Kaganoi",
    role: "CEO, Peach Cars",
    avatarClass: "avatar-kk"
  }
];

export const SERVICES: Service[] = [
  {
    id: 1,
    iconName: 'code',
    title: 'Design & Development',
    body: 'Elite-level visuals combined with high-performance code. Fast, responsive, and pixel-perfect for every device.'
  },
  {
    id: 2,
    iconName: 'message',
    title: 'Messaging & Copy',
    body: 'Psychology-driven copy that turns passive readers into active leads. We write words that generate revenue.'
  },
  {
    id: 3,
    iconName: 'strategy',
    title: 'Conversion Strategy',
    body: 'Building the path of least resistance. Optimizing user flows to maximize your booking and retention rates.'
  },
  {
    id: 4,
    iconName: 'growth',
    title: 'Ongoing Growth',
    body: 'Continuous security, updates, and optimization to ensure your asset stays at peak performance.'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    question: "DO I REALLY NEED A WEBSITE IF I GET REFERRALS?",
    answer: "Referrals are gold, but they have a ceiling. A professional website multiplies your referral network by giving every referred client an immediate, powerful reason to trust you before they even make contact. It also opens you to clients who were never referred — people who found you through search, social, or ads. A website doesn't replace referrals; it makes them 10x more effective."
  },
  {
    id: 2,
    question: "HOW LONG DOES IT TAKE?",
    answer: "From kickoff to launch, most projects are complete in 3–4 weeks. Our streamlined process, strategy-first approach, and dedicated team mean no delays, no chasing, and no guesswork. You'll know exactly where we are at every step."
  },
  {
    id: 3,
    question: "WHAT IF I DON'T KNOW WHAT TO SAY ON THE SITE?",
    answer: "That's exactly what we're here for. Our team handles all copywriting, messaging strategy, and content architecture. We interview you, understand your business deeply, and craft words that convert — you don't write a single word if you don't want to."
  },
  {
    id: 4,
    question: "IS THIS ONLY FOR CERTAIN INDUSTRIES?",
    answer: "Not at all. We've built high-performing websites for safari camps, luxury car dealers, hotel chains, fitness studios, car financing platforms, NGOs, and more. If you have clients you want to win online, we can build the system to make it happen."
  }
];
