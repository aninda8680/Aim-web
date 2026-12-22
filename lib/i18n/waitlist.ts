import type { Locale } from "./types";

type WaitlistCopy = {
  launchStatus: string;
  title: string;
  description: string;
  join: string;
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  pending: string;
  joined: string;
  invalidName: string;
  invalid: string;
  unavailable: string;
};

export const waitlistCopy: Record<Locale, WaitlistCopy> = {
  en: {
    launchStatus: "The AIM device is currently in development.",
    title: "Get AIM launch updates",
    description: "Leave your name and email and we’ll let you know when AIM is ready.",
    join: "Join the waitlist",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email address",
    emailPlaceholder: "name@example.com",
    pending: "Joining…",
    joined: "You’re on the waitlist.",
    invalidName: "Enter your name.",
    invalid: "Enter a valid email address.",
    unavailable: "We couldn’t save your signup. Please try again.",
  },
  bn: {
    launchStatus: "AIM ডিভাইসটি এখনো তৈরির পর্যায়ে আছে।",
    title: "AIM চালুর খবর পান",
    description: "আপনার নাম ও ইমেইল দিন। AIM প্রস্তুত হলে আমরা আপনাকে জানাব।",
    join: "অপেক্ষমাণ তালিকায় যোগ দিন",
    name: "নাম",
    namePlaceholder: "আপনার নাম",
    email: "ইমেইল ঠিকানা",
    emailPlaceholder: "name@example.com",
    pending: "যোগ করা হচ্ছে…",
    joined: "আপনি অপেক্ষমাণ তালিকায় যুক্ত হয়েছেন।",
    invalidName: "আপনার নাম লিখুন।",
    invalid: "একটি সঠিক ইমেইল ঠিকানা লিখুন।",
    unavailable: "আপনার ইমেইল সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।",
  },
  hi: {
    launchStatus: "AIM डिवाइस अभी बनाया जा रहा है।",
    title: "AIM लॉन्च की जानकारी पाएं",
    description: "अपना नाम और ईमेल दें। AIM तैयार होने पर हम आपको बताएंगे।",
    join: "प्रतीक्षा सूची में जुड़ें",
    name: "नाम",
    namePlaceholder: "आपका नाम",
    email: "ईमेल पता",
    emailPlaceholder: "name@example.com",
    pending: "जोड़ा जा रहा है…",
    joined: "आप प्रतीक्षा सूची में जुड़ गए हैं।",
    invalidName: "कृपया अपना नाम दर्ज करें।",
    invalid: "सही ईमेल पता दर्ज करें।",
    unavailable: "आपका ईमेल सहेजा नहीं जा सका। फिर से कोशिश करें।",
  },
};
