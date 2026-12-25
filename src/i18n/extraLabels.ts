import type { LanguageCode } from './translations';

interface ExtraLocaleLabels {
  themeTagline: string;
  projects: {
    viewAll: string;
    showFeatured: string;
    featuredBadge: string;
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
    publicRepos: string;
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
}

export const EXTRA_LABELS: Record<LanguageCode, ExtraLocaleLabels> = {
  en: {
    themeTagline: 'From Kanchichak to Code',
    projects: {
      viewAll: 'View All',
      showFeatured: 'Show Featured',
      featuredBadge: 'Featured',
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
      publicRepos: 'Public Repos',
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
  },
  bn: {
    themeTagline: 'কাঁচিচক থেকে কোডের পথে',
    projects: {
      viewAll: 'সব দেখুন',
      showFeatured: 'শুধু ফিচার্ড',
      featuredBadge: 'ফিচার্ড',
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
      publicRepos: 'পাবলিক রিপো',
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
  },
  hi: {
    themeTagline: 'कांचीचक से कोड तक',
    projects: {
      viewAll: 'सभी देखें',
      showFeatured: 'केवल प्रमुख',
      featuredBadge: 'प्रमुख',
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
      publicRepos: 'पब्लिक रिपो',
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
  },
};
