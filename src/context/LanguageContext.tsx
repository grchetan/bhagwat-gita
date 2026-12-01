import React, { createContext, useContext, useState } from "react";

export type Language = "en" | "hi" | "te";

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navbar
    nav_home: "Home",
    nav_chapters: "Chapters",
    nav_about: "About",
    nav_contact: "Contact",
    nav_quick_read: "Quick Read",
    nav_available_chapters: "Available Chapters",
    nav_all_18_chapters: "View All 18 Chapters",
    logo_title: "Bhagavad Gita",
    logo_subtitle: "Sacred Wisdom of the Ages",
    nav_language: "Language",
    
    // Chapters Info in Quick Nav / Switcher
    ch1_title: "Arjuna Vishada Yoga",
    ch1_subtitle: "The Distress of Arjuna",
    ch2_title: "Sankhya Yoga",
    ch2_subtitle: "Transcendental Knowledge",
    ch3_title: "Karma Yoga",
    ch3_subtitle: "Path of Selfless Action",
    ch4_title: "Jnana Karma Sanyasa Yoga",
    ch4_subtitle: "Transcendental Knowledge",
    ch5_title: "Karma Sanyasa Yoga",
    ch5_subtitle: "Action and Renunciation",
    ch6_title: "Dhyana Yoga",
    ch6_subtitle: "The Science of Meditation",
    ch7_title: "Jnana Vijnana Yoga",
    ch7_subtitle: "Knowledge of the Ultimate Truth",
    ch8_title: "Akshara Brahma Yoga",
    ch8_subtitle: "Attaining the Supreme",
    ch9_title: "Raja Vidya Raja Guhya Yoga",
    ch9_subtitle: "The Sovereign Science and Sovereign Secret",
    ch10_title: "Vibhuti Yoga",
    ch10_subtitle: "The Yoga of Divine Glories",
    ch11_title: "Vishwaroopa Darshana Yoga",
    ch11_subtitle: "The Vision of the Universal Form",
    ch12_title: "Bhakti Yoga",
    ch12_subtitle: "The Path of Loving Devotion",
    ch13_title: "Kshetra Kshetragya Vibhaga Yoga",
    ch13_subtitle: "The Field and the Knower of the Field",
    ch14_title: "Gunatraya Vibhaga Yoga",
    ch14_subtitle: "The Three Modes of Material Nature",
    ch15_title: "Purushottama Yoga",
    ch15_subtitle: "The Yoga of the Supreme Divine Personality",
    ch16_title: "Daivasura Sampad Vibhaga Yoga",
    ch16_subtitle: "The Division Between Divine and Demoniac Natures",
    ch17_title: "Sraddhatraya Vibhaga Yoga",
    ch17_subtitle: "The Threefold Division of Faith",
    ch18_title: "Moksha Sanyasa Yoga",
    ch18_subtitle: "The Perfection of Renunciation and Surrender",
    
    // Chapter Pills & Switcher
    select_chapter: "Select Chapter:",
    all_chapters_btn: "All 18 Chapters",
    
    // Breadcrumbs
    breadcrumb_home: "Home",
    breadcrumb_chapters: "Chapters",
    breadcrumb_chapter: "Chapter",
    
    // Chapter Page Stats & Info
    verses_suffix: "Verses",
    stat_translations: "Hindi & English Commentary",
    stat_sanskrit: "Original Sanskrit & Meanings",
    core_insights: "Core Insights & Key Teachings",
    chapter_overview: "Chapter Overview",
    btn_hide: "Hide",
    btn_view: "View",
    
    // Reading Toolbar
    toolbar_meaning_lang: "Meaning View:",
    toolbar_lang_both: "🌐 Both",
    toolbar_lang_hindi: "🇮🇳 Hindi",
    toolbar_lang_english: "🇬🇧 English",
    toolbar_font_size: "Font Size:",
    toolbar_direct_jump: "Go to Shlok:",
    btn_go: "Go",
    
    // Sidebar & Navigation
    shlokas_list: "Shlokas List",
    shlok_prefix: "Shlok",
    search_shlok_placeholder: "Search Shlok (1-{total})...",
    quick_jump: "Quick Jump",
    select_shlok_dropdown: "Select Shlok...",
    no_shlok_found: "No shlok found",
    
    // Card Actions
    btn_copy: "Copy",
    btn_copied: "Copied!",
    
    // Chapter Footer
    prev_chapter: "← Previous Chapter",
    next_chapter: "Next Chapter →",
    all_18_chapters_footer: "All 18 Chapters",
    
    // Scroll To Top
    scroll_to_top_tooltip: "Back to Top",

    // Mobile Drawer
    mobile_nav_title: "Navigation",
    mobile_chapters_title: "Read Chapters",
  },
  hi: {
    // Navbar
    nav_home: "मुख्य पृष्ठ",
    nav_chapters: "अध्याय",
    nav_about: "परिचय",
    nav_contact: "संपर्क",
    nav_quick_read: "त्वरित पठन",
    nav_available_chapters: "उपलब्ध अध्याय",
    nav_all_18_chapters: "सभी 18 अध्याय देखें",
    logo_title: "भगवद्गीता",
    logo_subtitle: "श्रीमद्भगवद्गीता ज्ञान",
    nav_language: "भाषा",
    
    // Chapters Info in Quick Nav / Switcher
    ch1_title: "अर्जुन विषाद योग",
    ch1_subtitle: "कुरुक्षेत्र में अर्जुन का मोह एवं विषाद",
    ch2_title: "सांख्य योग",
    ch2_subtitle: "आत्मा का अमरत्व एवं निष्काम कर्म",
    ch3_title: "कर्म योग",
    ch3_subtitle: "सृष्टि का यज्ञ चक्र व लोक-संग्रह",
    ch4_title: "ज्ञान कर्म संन्यास योग",
    ch4_subtitle: "दिव्य ज्ञान एवं कर्म संन्यास",
    ch5_title: "कर्म संन्यास योग",
    ch5_subtitle: "कर्म एवं संन्यास का समन्वय",
    ch6_title: "आत्मसंयम योग",
    ch6_subtitle: "ध्यान एवं आत्मसंयम का विज्ञान",
    ch7_title: "ज्ञानविज्ञान योग",
    ch7_subtitle: "परम सत्य और दिव्य ज्ञान का विज्ञान",
    ch8_title: "अक्षरब्रह्म योग",
    ch8_subtitle: "परम अविनाशी ब्रह्म और मोक्ष का मार्ग",
    ch9_title: "राजविद्याराजगुह्य योग",
    ch9_subtitle: "परम गोपनीय ज्ञान और दिव्य विज्ञान का योग",
    ch10_title: "विभूति योग",
    ch10_subtitle: "भगवान के दिव्य ऐश्वर्यों और स्वरूपों का योग",
    ch11_title: "विश्वरूप दर्शन योग",
    ch11_subtitle: "परमात्मा के विराट विश्वरूप का साक्षात् दर्शन",
    ch12_title: "भक्ति योग",
    ch12_subtitle: "परम प्रेममयी भक्ति और समर्पण का पावन मार्ग",
    ch13_title: "क्षेत्र-क्षेत्रज्ञ विभाग योग",
    ch13_subtitle: "प्रकृति, पुरुष तथा क्षेत्र और क्षेत्रज्ञ का विवेक",
    ch14_title: "गुणत्रय विभाग योग",
    ch14_subtitle: "प्रकृति के तीन गुणों (सत्त्व, रज और तम) का रहस्य एवं गुणातीत अवस्था",
    ch15_title: "पुरुषोत्तम योग",
    ch15_subtitle: "संसार-वृक्ष का स्वरूप, क्षर-अक्षर से परे पुरुषोत्तम तत्त्व का रहस्य",
    ch16_title: "दैवासुरसम्पद्विभाग योग",
    ch16_subtitle: "दैवी और आसुरी प्रवृत्तियों तथा सम्पदा का विभाग और मोक्ष-बंधन का रहस्य",
    ch17_title: "श्रद्धात्रयविभाग योग",
    ch17_subtitle: "शास्त्रविधि से रहित स्वाभाविक श्रद्धा, आहार, यज्ञ, तप और दान का त्रिविध भेद",
    ch18_title: "मोक्षसंन्यास योग",
    ch18_subtitle: "संन्यास व त्याग का मर्म, कर्म-तत्त्व, तथा परम शरणागति और गीता-उपसंहार",
    
    // Chapter Pills & Switcher
    select_chapter: "अध्याय चुनें:",
    all_chapters_btn: "सभी 18 अध्याय",
    
    // Breadcrumbs
    breadcrumb_home: "मुख्य",
    breadcrumb_chapters: "अध्याय",
    breadcrumb_chapter: "अध्याय",
    
    // Chapter Page Stats & Info
    verses_suffix: "श्लोक",
    stat_translations: "हिंदी व English व्याख्या",
    stat_sanskrit: "मूल संस्कृत व शब्दार्थ",
    core_insights: "अध्याय सार एवं प्रमुख सूत्र",
    chapter_overview: "अध्याय परिचय",
    btn_hide: "छिपाएं",
    btn_view: "विस्तार",
    
    // Reading Toolbar
    toolbar_meaning_lang: "व्याख्या भाषा:",
    toolbar_lang_both: "🌐 दोनों",
    toolbar_lang_hindi: "🇮🇳 हिंदी",
    toolbar_lang_english: "🇬🇧 English",
    toolbar_font_size: "फ़ॉन्ट आकार:",
    toolbar_direct_jump: "सीधा श्लोक:",
    btn_go: "जाएं",
    
    // Sidebar & Navigation
    shlokas_list: "श्लोक सूची",
    shlok_prefix: "श्लोक",
    search_shlok_placeholder: "श्लोक खोजें (1-{total})...",
    quick_jump: "सीधा चयन",
    select_shlok_dropdown: "श्लोक चुनें...",
    no_shlok_found: "कोई श्लोक नहीं मिला",
    
    // Card Actions
    btn_copy: "कॉपी करें",
    btn_copied: "कॉपी हो गया!",
    
    // Chapter Footer
    prev_chapter: "← पिछला अध्याय",
    next_chapter: "अगला अध्याय →",
    all_18_chapters_footer: "सभी 18 अध्याय",
    
    // Scroll To Top
    scroll_to_top_tooltip: "शीर्ष पर जाएं",

    // Mobile Drawer
    mobile_nav_title: "नेविगेशन",
    mobile_chapters_title: "अध्याय पढ़ें",
  },
  te: {
    // Navbar
    nav_home: "హోమ్",
    nav_chapters: "అధ్యాయాలు",
    nav_about: "గురించి",
    nav_contact: "సంప్రదించండి",
    nav_quick_read: "త్వరిత పఠనం",
    nav_available_chapters: "అందుబాటులో ఉన్న అధ్యాయాలు",
    nav_all_18_chapters: "అన్ని 18 అధ్యాయాలు చూడండి",
    logo_title: "భగవద్గీత",
    logo_subtitle: "శ్రీమద్భగవద్గీత జ్ఞానము",
    nav_language: "భాష",
    
    // Chapters Info in Quick Nav / Switcher
    ch1_title: "అర్జున విషాద యోగము",
    ch1_subtitle: "అర్జునుడి విషాదం మరియు శరణాగతి",
    ch2_title: "సాంఖ్య యోగము",
    ch2_subtitle: "ఆత్మ అమరత్వం మరియు నిష్కామ కర్మ",
    ch3_title: "కర్మ యోగము",
    ch3_subtitle: "నిష్కామ కర్మ మార్గం మరియు లోకసంగ్రహం",
    ch4_title: "జ్ఞాన కర్మ సన్యాస యోగము",
    ch4_subtitle: "దివ్య జ్ఞానము మరియు కర్మ సన్యాసము",
    ch5_title: "కర్మ సన్న్యాస యోగము",
    ch5_subtitle: "కర్మ మరియు సన్న్యాస సమన్వయము",
    ch6_title: "ఆత్మసంయమ యోగము",
    ch6_subtitle: "ధ్యానము మరియు ఆత్మనిగ్రహము",
    ch7_title: "జ్ఞానవిజ్ఞాన యోగము",
    ch7_subtitle: "పరమ సత్యము మరియు దివ్య జ్ఞానము",
    ch8_title: "అక్షరబ్రహ్మ యోగము",
    ch8_subtitle: "పరమ పద ప్రాప్తి మార్గము",
    ch9_title: "రాజవిద్యా రాజగుహ్య యోగము",
    ch9_subtitle: "పరమ రహస్యమైన మరియు శ్రేష్ఠమైన జ్ఞాన యోగము",
    ch10_title: "విభూతి యోగము",
    ch10_subtitle: "పరమాత్మ యొక్క దివ్య విభూతులు",
    ch11_title: "విశ్వరూప దర్శన యోగము",
    ch11_subtitle: "పరమాత్మ యొక్క విరాట్ విశ్వరూప దర్శనము",
    ch12_title: "భక్తి యోగము",
    ch12_subtitle: "పరమ ప్రేమ పూర్వక భక్తి మార్గము",
    ch13_title: "క్షేత్ర క్షేత్రజ్ఞ విభాగ యోగము",
    ch13_subtitle: "ప్రకృతి మరియు పురుషుల వివేకము",
    ch14_title: "గుణత్రయ విభాగ యోగము",
    ch14_subtitle: "ప్రకృతి యొక్క మూడు గుణముల విచారణ",
    ch15_title: "పురుషోత్తమ యోగము",
    ch15_subtitle: "క్షరాక్షరాతీతుడైన పరమోత్కృష్ట పురుషోత్తమ తత్వము",
    ch16_title: "దైవాసుర సంపద్విభాగ యోగము",
    ch16_subtitle: "దైవీ మరియు ఆసురీ సంపదల విభాగము",
    ch17_title: "శ్రద్ధాత్రయ విభాగ యోగము",
    ch17_subtitle: "త్రివిధ శ్రద్ధల మరియు త్రివిధ ఆహార యజ్ఞ తపస్సుల వివేకము",
    ch18_title: "మోక్ష సన్న్యాస యోగము",
    ch18_subtitle: "సన్న్యాస త్యాగ తత్వము, కర్మ వివేకము మరియు పరమ శరణాగతి",
    
    // Chapter Pills & Switcher
    select_chapter: "అధ్యాయం ఎంచుకోండి:",
    all_chapters_btn: "అన్ని 18 అధ్యాయాలు",
    
    // Breadcrumbs
    breadcrumb_home: "హోమ్",
    breadcrumb_chapters: "అధ్యాయాలు",
    breadcrumb_chapter: "అధ్యాయం",
    
    // Chapter Page Stats & Info
    verses_suffix: "శ్లోకాలు",
    stat_translations: "హిందీ & ఇంగ్లీష్ వివరణ",
    stat_sanskrit: "సంస్కృత మూలం & పదాల అర్థాలు",
    core_insights: "అధ్యాయ సారాంశం మరియు ముఖ్యాంశాలు",
    chapter_overview: "అధ్యాయం పరిచయం",
    btn_hide: "దాచు",
    btn_view: "చూడు",
    
    // Reading Toolbar
    toolbar_meaning_lang: "వివరణ భాష:",
    toolbar_lang_both: "🌐 రెండూ",
    toolbar_lang_hindi: "🇮🇳 హిందీ",
    toolbar_lang_english: "🇬🇧 English",
    toolbar_font_size: "ఫాంట్ పరిమాణం:",
    toolbar_direct_jump: "నేరుగా శ్లోకం:",
    btn_go: "వెళ్ళు",
    
    // Sidebar & Navigation
    shlokas_list: "శ్లోకాల జాబితా",
    shlok_prefix: "శ్లోకం",
    search_shlok_placeholder: "శ్లోకం శోధించండి (1-{total})...",
    quick_jump: "త్వరిత ఎంపిక",
    select_shlok_dropdown: "శ్లోకం ఎంచుకోండి...",
    no_shlok_found: "శ్లోకం కనుగొనబడలేదు",
    
    // Card Actions
    btn_copy: "కాపీ చేయి",
    btn_copied: "కాపీ అయ్యింది!",
    
    // Chapter Footer
    prev_chapter: "← మునుపటి అధ్యాయం",
    next_chapter: "తరువాతి అధ్యాయం →",
    all_18_chapters_footer: "అన్ని 18 అధ్యాయాలు",
    
    // Scroll To Top
    scroll_to_top_tooltip: "పైకి వెళ్ళండి",

    // Mobile Drawer
    mobile_nav_title: "నావిగేషన్",
    mobile_chapters_title: "అధ్యాయాలు చదవండి",
  }
};

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: (key) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("gita_ui_language") as Language;
    if (saved && (saved === "en" || saved === "hi" || saved === "te")) {
      return saved;
    }
    return "en"; // Default to English as requested
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("gita_ui_language", lang);
  };

  const t = (key: string, params?: Record<string, string | number>): string => {
    const langDict = translations[language] || translations.en;
    let str = langDict[key] || translations.en[key] || key;
    if (params) {
      Object.keys(params).forEach((p) => {
        str = str.replace(new RegExp(`\\{${p}\\}`, "g"), String(params[p]));
      });
    }
    return str;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
