import type { LanguageCode } from './translations';

interface ExtraLocaleLabels {
  themeTagline: string;
  heroIntro: {
    greeting: string;
    fullName: string;
    roles: string;
    summary: string;
  };
  projects: {
    viewAll: string;
    showFeatured: string;
    featuredBadge: string;
    viewMore: string;
    showLess: string;
    livePreview: string;
    githubSourceCode: string;
    screenshotsLabel: string;
  };
  currentlyLearning: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
  };
  githubActivity: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    totalRepos: string;
    publicRepos: string;
    privateRepos: string;
    totalContributions: string;
    contributionGraph: string;
    privateCountPendingNote: string;
    followers: string;
    totalStars: string;
    following: string;
    topLanguages: string;
    recentActivity: string;
    viewProfile: string;
    pushedTo: string;
    createdIn: string;
    updatedRepo: string;
    starredRepo: string;
    fallbackNote: string;
    loading: string;
    noRecentEvents: string;
  };
  educationAndResults: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    resultsHeading: string;
  };
  whatIDoList: Array<{
    id: 'web-dev' | 'ai-vibe' | 'graphic-design' | 'content';
    title: string;
    description: string;
  }>;
  skillTabs: {
    programming: string;
    web: string;
    tools: string;
    professional: string;
  };
}

export const EXTRA_LABELS: Record<LanguageCode, ExtraLocaleLabels> = {
  en: {
    themeTagline: 'From Kanchichak to Code',
    heroIntro: {
      greeting: "Hi, I'm",
      fullName: 'Sayan Kumar Patra',
      roles: 'Full-Stack Developer · AI-Powered Vibe Coder · Graphic Designer & Content Creator',
      summary:
        'I build modern, responsive web applications and digital experiences with clean design and reliable code.',
    },
    projects: {
      viewAll: 'View All',
      showFeatured: 'Show Featured',
      featuredBadge: 'Featured',
      viewMore: 'View More Projects',
      showLess: 'Show Less',
      livePreview: 'Live Preview',
      githubSourceCode: 'GitHub Source Code',
      screenshotsLabel: 'Screenshots',
    },
    currentlyLearning: {
      titlePrefix: 'Currently',
      titleAccent: 'Learning',
      subtitle: 'Topics and tools I am actively exploring right now',
    },
    githubActivity: {
      titlePrefix: 'GitHub',
      titleAccent: 'Activity',
      subtitle: 'Live public profile stats, languages, and recent coding activity',
      totalRepos: 'Total Repos',
      publicRepos: 'Public Repos',
      privateRepos: 'Private Repos',
      totalContributions: 'Contributions',
      contributionGraph: 'Contribution Graph',
      privateCountPendingNote: 'Add GITHUB_TOKEN in server environment to show live private repo count & contribution graph.',
      followers: 'Followers',
      totalStars: 'Stars',
      following: 'Following',
      topLanguages: 'Languages Used',
      recentActivity: 'Recent Public Activity',
      viewProfile: 'Open GitHub Profile',
      pushedTo: 'Pushed to',
      createdIn: 'Created',
      updatedRepo: 'Activity in',
      starredRepo: 'Starred',
      fallbackNote: 'Live GitHub stats are temporarily unavailable. Visit profile directly for latest activity.',
      loading: 'Loading live GitHub data…',
      noRecentEvents: 'No recent public events found.',
    },
    educationAndResults: {
      titlePrefix: 'Education &',
      titleAccent: 'Results',
      subtitle: 'Academic journey and verified progress',
      resultsHeading: 'Academic Status',
    },
    whatIDoList: [
      {
        id: 'web-dev',
        title: 'Web Development',
        description: 'Build responsive and modern web interfaces.',
      },
      {
        id: 'ai-vibe',
        title: 'AI-Powered Vibe Coding',
        description: 'Rapidly turn ideas into working full-stack apps.',
      },
      {
        id: 'graphic-design',
        title: 'Graphic Design',
        description: 'Clean visuals, posters, and brand-focused layouts.',
      },
      {
        id: 'content',
        title: 'Content Creation',
        description: 'Engaging tech and educational digital content.',
      },
    ],
    skillTabs: {
      programming: 'Programming',
      web: 'Web Development',
      tools: 'Tools',
      professional: 'Professional Skills',
    },
  },
  bn: {
    themeTagline: 'কাঁচিচক থেকে কোডের পথে',
    heroIntro: {
      greeting: 'হাই, আমি',
      fullName: 'সায়ন কুমার পাত্র',
      roles: 'ফুল-স্ট্যাক ডেভেলপার · এআই-পাওয়ারড ভাইব কোডার · গ্রাফিক ডিজাইনার ও কন্টেন্ট ক্রিয়েটর',
      summary:
        'আমি আধুনিক ও রেসপনসিভ ওয়েব অ্যাপ্লিকেশন এবং ডিজিটাল অভিজ্ঞতা তৈরি করি—সহজ ডিজাইন ও নির্ভরযোগ্য কোডের মাধ্যমে।',
    },
    projects: {
      viewAll: 'সব দেখুন',
      showFeatured: 'শুধু ফিচার্ড',
      featuredBadge: 'ফিচার্ড',
      viewMore: 'আরও প্রজেক্ট দেখুন',
      showLess: 'কম দেখুন',
      livePreview: 'লাইভ প্রিভিউ',
      githubSourceCode: 'গিটহাব সোর্স কোড',
      screenshotsLabel: 'স্ক্রিনশট',
    },
    currentlyLearning: {
      titlePrefix: 'বর্তমানে যা',
      titleAccent: 'শিখছি',
      subtitle: 'যেসব বিষয় ও প্রযুক্তি এখন নিয়মিত অনুশীলন করছি',
    },
    githubActivity: {
      titlePrefix: 'গিটহাব',
      titleAccent: 'অ্যাক্টিভিটি',
      subtitle: 'আমার গিটহাব প্রোফাইলের রিয়েল-টাইম তথ্য, ব্যবহৃত ভাষা ও সাম্প্রতিক কাজ',
      totalRepos: 'মোট রিপো',
      publicRepos: 'পাবলিক রিপো',
      privateRepos: 'প্রাইভেট রিপো',
      totalContributions: 'কন্ট্রিবিউশন',
      contributionGraph: 'কন্ট্রিবিউশন গ্রাফ',
      privateCountPendingNote: 'প্রাইভেট রিপো সংখ্যা ও কন্ট্রিবিউশন গ্রাফ দেখতে সার্ভার এনভায়রনমেন্টে GITHUB_TOKEN যুক্ত করুন।',
      followers: 'ফলোয়ার',
      totalStars: 'স্টার',
      following: 'ফলোয়িং',
      topLanguages: 'ব্যবহৃত ভাষা',
      recentActivity: 'সাম্প্রতিক অ্যাক্টিভিটি',
      viewProfile: 'গিটহাব প্রোফাইল দেখুন',
      pushedTo: 'পুশ করেছেন',
      createdIn: 'তৈরি করেছেন',
      updatedRepo: 'কাজ করেছেন',
      starredRepo: 'স্টার দিয়েছেন',
      fallbackNote: 'এই মুহূর্তে লাইভ গিটহাব তথ্য লোড করা যাচ্ছে না। সর্বশেষ কাজের জন্য প্রোফাইল দেখুন।',
      loading: 'লাইভ গিটহাব তথ্য লোড হচ্ছে…',
      noRecentEvents: 'সম্প্রতি কোনো পাবলিক অ্যাক্টিভিটি পাওয়া যায়নি।',
    },
    educationAndResults: {
      titlePrefix: 'শিক্ষা ও',
      titleAccent: 'ফলাফল',
      subtitle: 'আমার শিক্ষাজীবন ও বর্তমান অগ্রগতি',
      resultsHeading: 'বর্তমান শিক্ষাবর্ষ',
    },
    whatIDoList: [
      {
        id: 'web-dev',
        title: 'ওয়েব ডেভেলপমেন্ট',
        description: 'রেসপনসিভ ও আধুনিক ওয়েব ইন্টারফেস তৈরি করি।',
      },
      {
        id: 'ai-vibe',
        title: 'এআই-পাওয়ারড ভাইব কোডিং',
        description: 'দ্রুত নতুন আইডিয়াকে কার্যকর অ্যাপে রূপান্তর করি।',
      },
      {
        id: 'graphic-design',
        title: 'গ্রাফিক ডিজাইন',
        description: 'পরিষ্কার ভিজ্যুয়াল, পোস্টার ও ডিজাইন লেআউট তৈরি।',
      },
      {
        id: 'content',
        title: 'কন্টেন্ট ক্রিয়েশন',
        description: 'শিক্ষামূলক ও প্রযুক্তিনির্ভর ডিজিটাল কন্টেন্ট তৈরি।',
      },
    ],
    skillTabs: {
      programming: 'প্রোগ্রামিং',
      web: 'ওয়েব ডেভেলপমেন্ট',
      tools: 'টুলস',
      professional: 'প্রফেশনাল স্কিল',
    },
  },
  hi: {
    themeTagline: 'कांचीचक से कोड तक',
    heroIntro: {
      greeting: 'नमस्ते, मैं हूँ',
      fullName: 'सायन कुमार पात्र',
      roles: 'फुल-स्टैक डेवलपर · एआई-पावर्ड वाइब कोडर · ग्राफ़िक डिज़ाइनर एवं कंटेंट क्रिएटर',
      summary:
        'मैं आधुनिक और रेस्पॉन्सिव वेब एप्लिकेशन तथा डिजिटल अनुभव बनाता हूँ—साफ़ डिज़ाइन और भरोसेमंद कोड के साथ।',
    },
    projects: {
      viewAll: 'सभी देखें',
      showFeatured: 'केवल प्रमुख',
      featuredBadge: 'प्रमुख',
      viewMore: 'और प्रोजेक्ट देखें',
      showLess: 'कम देखें',
      livePreview: 'लाइव प्रीव्यू',
      githubSourceCode: 'गिटहब सोर्स कोड',
      screenshotsLabel: 'स्क्रीनशॉट',
    },
    currentlyLearning: {
      titlePrefix: 'वर्तमान में',
      titleAccent: 'सीख रहा हूँ',
      subtitle: 'वे विषय और तकनीकें जिनका मैं अभी सक्रिय रूप से अभ्यास कर रहा हूँ',
    },
    githubActivity: {
      titlePrefix: 'गिटहब',
      titleAccent: 'गतिविधि',
      subtitle: 'मेरे गिटहब प्रोफ़ाइल का वास्तविक लाइव डेटा, भाषाएँ और हाल की गतिविधि',
      totalRepos: 'कुल रिपो',
      publicRepos: 'पब्लिक रिपो',
      privateRepos: 'प्राइवेट रिपो',
      totalContributions: 'योगदान',
      contributionGraph: 'योगदान ग्राफ़',
      privateCountPendingNote: 'प्राइवेट रिपो संख्या और योगदान ग्राफ़ के लिए सर्वर एनवायरनमेंट में GITHUB_TOKEN जोड़ें।',
      followers: 'फ़ॉलोअर्स',
      totalStars: 'स्टार्स',
      following: 'फ़ॉलोइंग',
      topLanguages: 'प्रयुक्त भाषाएँ',
      recentActivity: 'हाल की गतिविधि',
      viewProfile: 'गिटहब प्रोफ़ाइल खोलें',
      pushedTo: 'पुश किया',
      createdIn: 'बनाया',
      updatedRepo: 'गतिविधि',
      starredRepo: 'स्टार किया',
      fallbackNote: 'इस समय लाइव गिटहब डेटा उपलब्ध नहीं है। नवीनतम गतिविधि के लिए प्रोफ़ाइल देखें।',
      loading: 'लाइव गिटहब डेटा लोड हो रहा है…',
      noRecentEvents: 'हाल की कोई सार्वजनिक गतिविधि नहीं मिली।',
    },
    educationAndResults: {
      titlePrefix: 'शिक्षा एवं',
      titleAccent: 'परिणाम',
      subtitle: 'शैक्षणिक यात्रा और वर्तमान प्रगति',
      resultsHeading: 'वर्तमान स्थिति',
    },
    whatIDoList: [
      {
        id: 'web-dev',
        title: 'वेब डेवलपमेंट',
        description: 'रेस्पॉन्सिव और आधुनिक वेब इंटरफ़ेस बनाना।',
      },
      {
        id: 'ai-vibe',
        title: 'एआई-पावर्ड वाइब कोडिंग',
        description: 'नए विचारों को तेजी से कार्यशील ऐप में बदलना।',
      },
      {
        id: 'graphic-design',
        title: 'ग्राफिक डिज़ाइन',
        description: 'साफ़ विज़ुअल, पोस्टर और ब्रांड लेआउट डिज़ाइन।',
      },
      {
        id: 'content',
        title: 'कंटेंट क्रिएशन',
        description: 'रोचक तकनीकी और शैक्षणिक डिजिटल कंटेंट।',
      },
    ],
    skillTabs: {
      programming: 'प्रोग्रामिंग',
      web: 'वेब डेवलपमेंट',
      tools: 'टूल्स',
      professional: 'प्रोफेशनल स्किल्स',
    },
  },
};
