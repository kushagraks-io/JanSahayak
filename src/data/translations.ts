import { ApplicationStatus, DocumentId, Language, SchemeCategory } from '../types/app';

export interface TranslationContent {
  nav: {
    welcome: string;
    schemes: string;
    eligibility: string;
    documents: string;
    review: string;
    tracker: string;
    caseStudy: string;
    back: string;
    home: string;
    next: string;
  };
  common: {
    demoNotice: string;
    trustBadgeDemo: string;
    illustrativeLabel: string;
    yes: string;
    no: string;
    required: string;
    optional: string;
    close: string;
    save: string;
    cancel: string;
    edit: string;
    stepOf: string;
    journeyProgress: string;
    simpleModeLabel: string;
    simpleModeDesc: string;
    languageSwitchedToast: string;
    languageName: Record<Language, string>;
  };
  welcome: {
    tagline: string;
    bilingualLeadHi: string;
    bilingualLeadEn: string;
    heroTitle: string;
    heroSubtitle: string;
    selectLanguageLabel: string;
    findMySchemeCta: string;
    trackApplicationCta: string;
    viewCaseStudy: string;
    howItWorksTitle: string;
    steps: {
      title: string;
      desc: string;
    }[];
    floatingCard1Title: string;
    floatingCard1Sub: string;
    floatingCard2Title: string;
    floatingCard2Sub: string;
    citizenStoryCaption: string;
  };
  schemes: {
    pageTitle: string;
    pageSubtitle: string;
    searchPlaceholder: string;
    categories: Record<SchemeCategory, string>;
    emptySearchTitle: string;
    emptySearchReset: string;
    recommendedTag: string;
    selectedLabel: string;
    selectButton: string;
    benefitsTitle: string;
    requirementsTitle: string;
    startEligibilityCta: string;
    eligibilityBannerTitle: string;
    eligibilityBannerDone: string;
    eligibilityBannerPending: string;
  };
  eligibility: {
    pageTitle: string;
    pageSubtitle: string;
    stepCounter: string;
    guideLabel: string;
    prevQuestionBtn: string;
    nextQuestionBtn: string;
    finishCheckBtn: string;
    questions: {
      key: 'indianCitizen' | 'farmerHousehold' | 'cultivableLand' | 'disqualifyingBenefit';
      question: string;
      simpleQuestion: string;
      hint: string;
      simpleHint: string;
      guideTip: string;
      expectedAnswer: boolean;
    }[];
    incompleteError: string;
    resultEligibleTitle: string;
    resultEligibleDesc: string;
    resultNotEligibleTitle: string;
    resultNotEligibleDesc: string;
    smartMatchTitle: string;
    smartMatchEligibleNote: string;
    smartMatchAltNote: string;
    reasonsTitle: string;
    disclaimer: string;
    proceedToDocs: string;
    resetCheck: string;
    switchToMatchedScheme: string;
  };
  documents: {
    pageTitle: string;
    pageSubtitle: string;
    privacyWarning: string;
    checklistTitle: string;
    completionLabel: string;
    uploadedCount: string;
    pendingLabel: string;
    uploadedLabel: string;
    uploadingLabel: string;
    dragPrompt: string;
    browseBtn: string;
    sampleBtn: string;
    loadAllSamplesBtn: string;
    replaceBtn: string;
    removeBtn: string;
    formatsHint: string;
    invalidFormatError: string;
    fileTooLargeError: string;
    missingDocsWarning: string;
    proceedToReview: string;
    uploadSuccessToast: string;
    items: Record<
      DocumentId,
      {
        title: string;
        instructionHiEn: string;
        simpleInstruction: string;
        acceptedNote: string;
      }
    >;
  };
  review: {
    pageTitle: string;
    pageSubtitle: string;
    simulationBanner: string;
    applicantSectionTitle: string;
    editInfoBtn: string;
    fields: {
      name: string;
      location: string;
      village: string;
      phone: string;
      preferredLanguage: string;
      selectedScheme: string;
    };
    validationError: string;
    docsSectionTitle: string;
    editDocsBtn: string;
    missingDocAlert: string;
    consentText: string;
    consentError: string;
    submitBtn: string;
    successTitle: string;
    successSubtitle: string;
    refNumberLabel: string;
    submittedOnLabel: string;
    trackStatusBtn: string;
    downloadAckBtn: string;
    returnHomeBtn: string;
    submittedToast: string;
  };
  tracker: {
    pageTitle: string;
    pageSubtitle: string;
    noAppTitle: string;
    noAppDesc: string;
    startApplicationBtn: string;
    refLabel: string;
    copyRefBtn: string;
    copiedLabel: string;
    copiedToast: string;
    schemeLabel: string;
    submittedDateLabel: string;
    docStatusLabel: string;
    docVerifiedCount: string;
    currentStatusLabel: string;
    estTimeLabel: string;
    timelineTitle: string;
    celebrationBanner: string;
    stages: {
      submitted: { title: string; subtitle: string };
      verification: { title: string; subtitle: string };
      decision: { title: string; subtitle: string };
    };
    demoSimulatorTitle: string;
    demoSimulatorDesc: string;
    statuses: Record<
      ApplicationStatus,
      {
        label: string;
        meaning: string;
        nextAction: string;
      }
    >;
    actions: {
      viewDetails: string;
      downloadAck: string;
      contactSupport: string;
      returnHome: string;
      startNewDemo: string;
    };
    detailsModalTitle: string;
    supportModalTitle: string;
    supportModalDesc: string;
    supportHelpline: string;
    supportHours: string;
    supportCscNote: string;
    supportCallbackPlaceholder: string;
    supportCallbackBtn: string;
    supportCallbackSuccess: string;
  };
  assistant: {
    buttonLabel: string;
    panelTitle: string;
    panelSubtitle: string;
    screenTips: Record<string, string>;
    faqTitle: string;
    faqs: { q: string; a: string }[];
  };
  caseStudy: {
    kicker: string;
    title: string;
    subtitle: string;
    backToApp: string;
    sections: {
      number: string;
      heading: string;
      summary: string;
      points: string[];
    }[];
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  hi: {
    nav: {
      welcome: 'स्वागत',
      schemes: 'योजनाएं',
      eligibility: 'पात्रता',
      documents: 'दस्तावेज़',
      review: 'समीक्षा',
      tracker: 'स्थिति ट्रैक',
      caseStudy: 'केस स्टडी',
      back: 'पीछे',
      home: 'होम',
      next: 'आगे बढ़ें',
    },
    common: {
      demoNotice: 'यह एक हैकाथॉन डेमो है — वास्तविक सरकारी पोर्टल नहीं है। केवल नमूना जानकारी का उपयोग करें।',
      trustBadgeDemo: 'सिम्युलेटेड डेमो मोड · ब्राउज़र में लोकल डेटा',
      illustrativeLabel: 'उदाहरण के लिए',
      yes: 'हाँ',
      no: 'नहीं',
      required: 'आवश्यक',
      optional: 'वैकल्पिक',
      close: 'बंद करें',
      save: 'सहेजें',
      cancel: 'रद्द करें',
      edit: 'बदलें',
      stepOf: 'चरण {current} / {total}',
      journeyProgress: 'आवेदन प्रगति: {percent}% पूर्ण',
      simpleModeLabel: 'सरल भाषा मोड',
      simpleModeDesc: 'छोटे और आसान वाक्य',
      languageSwitchedToast: 'भाषा हिंदी में बदल दी गई है',
      languageName: {
        hi: 'हिंदी',
        en: 'English',
        mr: 'मराठी',
      },
    },
    welcome: {
      tagline: 'सरकारी योजनाएं, अब आपकी भाषा में।',
      bilingualLeadHi: 'सरकारी योजनाएं, अब आपकी भाषा में।',
      bilingualLeadEn: 'Government benefits made simple, accessible and personal.',
      heroTitle: 'सरकारी योजनाएं, अब आपकी भाषा में।',
      heroSubtitle: 'अंग्रेजी के कठिन फॉर्म छोड़ें। अपनी भाषा में पात्रता जांचें, दस्तावेज़ तैयार करें और आवेदन की स्थिति आसानी से देखें।',
      selectLanguageLabel: 'अपनी भाषा चुनें',
      findMySchemeCta: 'मेरी योजना खोजें / Find My Scheme',
      trackApplicationCta: 'आवेदन ट्रैक करें',
      viewCaseStudy: 'डिज़ाइन केस स्टडी',
      howItWorksTitle: 'जनसहायक के 3 आसान चरण',
      steps: [
        {
          title: '1. सही योजना चुनें',
          desc: 'अपनी भाषा में योजना के लाभ देखें और 4 सरल हाँ/नहीं प्रश्नों से पात्रता जांचें।',
        },
        {
          title: '2. दस्तावेज़ सुरक्षित जांचें',
          desc: 'आधार, पासबुक, भूमि रिकॉर्ड और फोटो की स्पष्ट चेकलिस्ट (केवल लोकल डेमो)।',
        },
        {
          title: '3. स्थिति हर पल ट्रैक करें',
          desc: 'संदर्भ संख्या पाएं और साफ-सुथरे डैशबोर्ड पर अगले चरण की जानकारी देखें।',
        },
      ],
      floatingCard1Title: 'पीएम-किसान योजना',
      floatingCard1Sub: '₹6,000 / वर्ष सहायता (डेमो)',
      floatingCard2Title: 'आयुष्मान भारत',
      floatingCard2Sub: '₹5 लाख स्वास्थ्य सुरक्षा',
      citizenStoryCaption: 'डेमो प्रोफ़ाइल: राहुल पाटिल · पुणे, महाराष्ट्र · स्थानीय भाषा में सरल सेवा',
    },
    schemes: {
      pageTitle: 'योजना खोजें',
      pageSubtitle: 'अपनी ज़रूरत की योजना चुनें या खोजें, फिर एक-एक करके आसान पात्रता प्रश्न हल करें।',
      searchPlaceholder: 'योजना का नाम या लाभ खोजें (जैसे: किसान, स्वास्थ्य, आवास)...',
      categories: {
        all: 'सभी योजनाएं',
        agriculture: 'कृषि और किसान',
        health: 'स्वास्थ्य सुरक्षा',
        housing: 'ग्रामीण आवास',
      },
      emptySearchTitle: 'इस खोज से कोई योजना नहीं मिली।',
      emptySearchReset: 'सभी योजनाएं दिखाएं',
      recommendedTag: 'अनुशंसित डेमो योजना',
      selectedLabel: 'चयनित योजना',
      selectButton: 'योजना चुनें',
      benefitsTitle: 'प्रमुख लाभ',
      requirementsTitle: 'ज़रूरी योग्यता',
      startEligibilityCta: 'पात्रता जांच शुरू करें',
      eligibilityBannerTitle: 'आवेदन तैयारी प्रगति',
      eligibilityBannerDone: 'पात्रता जांच पूर्ण · अब दस्तावेज़ अपलोड करें',
      eligibilityBannerPending: 'चयनित योजना के लिए 4 सरल प्रश्नों की जांच करें',
    },
    eligibility: {
      pageTitle: 'आसान पात्रता जांच',
      pageSubtitle: 'एक समय में केवल एक प्रश्न का उत्तर दें। जनसहायक गाइड हर कदम पर आपकी मदद करेगा।',
      stepCounter: 'प्रश्न {current} / 4',
      guideLabel: 'जनसहायक गाइड',
      prevQuestionBtn: 'पिछला प्रश्न',
      nextQuestionBtn: 'अगला प्रश्न',
      finishCheckBtn: 'पात्रता परिणाम देखें',
      questions: [
        {
          key: 'indianCitizen',
          question: 'क्या आप भारतीय नागरिक हैं?',
          simpleQuestion: 'क्या आप भारत के नागरिक हैं?',
          hint: 'सभी केंद्रीय और राज्य कल्याणकारी योजनाओं के लिए भारतीय नागरिकता आवश्यक है।',
          simpleHint: 'यह योजना केवल भारत के नागरिकों के लिए है।',
          guideTip: 'यदि आपके पास भारतीय पहचान पत्र (जैसे आधार) है, तो "हाँ" चुनें।',
          expectedAnswer: true,
        },
        {
          key: 'farmerHousehold',
          question: 'क्या आप एक पात्र किसान परिवार से संबंधित हैं?',
          simpleQuestion: 'क्या आपका परिवार खेती करता है?',
          hint: 'किसान परिवार में पति, पत्नी और नाबालिग बच्चे शामिल होते हैं जो कृषि से जुड़े हैं।',
          simpleHint: 'आपके घर में खेती-किसानी का काम होता हो।',
          guideTip: 'यदि आपका परिवार खेती से आजीविका चलाता है, तो "हाँ" चुनें।',
          expectedAnswer: true,
        },
        {
          key: 'cultivableLand',
          question: 'क्या आपके पास खेती योग्य कृषि भूमि है?',
          simpleQuestion: 'क्या आपके नाम पर खेती की ज़मीन है?',
          hint: 'भूमि अभिलेख (जैसे 7/12 या खतौनी) के अनुसार कृषि भूमि का स्वामित्व होना चाहिए।',
          simpleHint: 'सरकारी कागज़ (7/12 या खतौनी) में खेत का नाम दर्ज हो।',
          guideTip: 'भूमि रिकॉर्ड (7/12 या खतौनी) होने पर "हाँ" चुनें। न होने पर भी हम आपके लिए अन्य योजनाएं दिखाएंगे।',
          expectedAnswer: true,
        },
        {
          key: 'disqualifyingBenefit',
          question: 'क्या आप कोई अयोग्य घोषित सरकारी लाभ या उच्च पेंशन प्राप्त कर रहे हैं?',
          simpleQuestion: 'क्या घर में कोई सरकारी नौकरी या टैक्स भरता है?',
          hint: 'उदाहरण: आयकर दाता होना, संवैधानिक पद या ₹10,000 से अधिक मासिक सरकारी पेंशन।',
          simpleHint: 'अगर कोई इनकम टैक्स देता है या बड़ी सरकारी पेंशन लेता है तो "हाँ" चुनें।',
          guideTip: 'अधिकांश छोटे किसानों के लिए इसका उत्तर "नहीं" होता है।',
          expectedAnswer: false,
        },
      ],
      incompleteError: 'कृपया इस प्रश्न का हाँ या नहीं उत्तर चुनें।',
      resultEligibleTitle: 'बधाई हो! आप नमूना मानदंडों के अनुसार पात्र हैं',
      resultEligibleDesc: 'आपके चारों उत्तर इस योजना के नमूना नियमों से पूरी तरह मेल खाते हैं। अब आप दस्तावेज़ अपलोड कर सकते हैं।',
      resultNotEligibleTitle: 'ध्यान दें: चयनित योजना के लिए समीक्षा आवश्यक',
      resultNotEligibleDesc: 'आपके एक या अधिक उत्तर चुनी गई योजना के नमूना नियमों से मेल नहीं खाते। नीचे विवरण और सुझाव देखें।',
      smartMatchTitle: 'स्मार्ट योजना सुझाव (Smart Match)',
      smartMatchEligibleNote: 'आपके उत्तरों के आधार पर पीएम-किसान (₹6,000/वर्ष) और फसल बीमा (PMFBY) आपके लिए सबसे उपयुक्त हैं।',
      smartMatchAltNote: 'यदि आपके पास कृषि भूमि या किसान श्रेणी लागू नहीं है, तो आप स्वास्थ्य (आयुष्मान भारत) या ग्रामीण आवास (PMAY-G) योजना देख सकते हैं।',
      reasonsTitle: 'आपके उत्तरों का विवरण',
      disclaimer: 'महत्वपूर्ण डेमो सूचना: यह जांच केवल उदाहरण के लिए है, आधिकारिक सरकारी निर्णय नहीं। अंतिम पात्रता सरकारी नियमों और सत्यापन पर निर्भर करती है।',
      proceedToDocs: 'दस्तावेज़ अपलोड पर जाएं',
      resetCheck: 'फिर से जांच करें',
      switchToMatchedScheme: 'यह योजना चुनें',
    },
    documents: {
      pageTitle: 'दस्तावेज़ अपलोड करें',
      pageSubtitle: 'प्रत्येक आवश्यक दस्तावेज़ की स्पष्ट प्रति (PDF, JPG या PNG, अधिकतम 5 MB) अपलोड करें।',
      privacyWarning: 'डेमो सुरक्षा सूचना: फाइलें केवल आपके ब्राउज़र में लोकल स्तर पर रहती हैं। कृपया वास्तविक आधार कार्ड या बैंक विवरण अपलोड न करें।',
      checklistTitle: 'दस्तावेज़ पूर्णता स्थिति',
      completionLabel: 'पूर्णता',
      uploadedCount: '{count} / 4 दस्तावेज़ अपलोड',
      pendingLabel: 'लंबित',
      uploadedLabel: 'अपलोड पूर्ण',
      uploadingLabel: 'लोकल जांच हो रही है...',
      dragPrompt: 'फ़ाइल यहाँ खींचकर छोड़ें या डिवाइस से चुनें',
      browseBtn: 'फ़ाइल चुनें',
      sampleBtn: 'नमूना फ़ाइल उपयोग करें',
      loadAllSamplesBtn: 'सभी 4 नमूना डेमो दस्तावेज़ भरें',
      replaceBtn: 'बदलें',
      removeBtn: 'हटाएं',
      formatsHint: 'PDF, JPG, PNG · अधिकतम 5 MB',
      invalidFormatError: 'अमान्य फ़ाइल प्रकार। कृपया केवल PDF, JPG या PNG फ़ाइल चुनें।',
      fileTooLargeError: 'फ़ाइल का आकार 5 MB से अधिक है। कृपया छोटी फ़ाइल अपलोड करें।',
      missingDocsWarning: 'आगे बढ़ने के लिए कृपया सभी 4 दस्तावेज़ अपलोड करें (या त्वरित डेमो के लिए "नमूना फ़ाइल" चुनें)।',
      proceedToReview: 'समीक्षा और सबमिट पर जाएं',
      uploadSuccessToast: 'दस्तावेज़ सफलतापूर्वक अपलोड हो गया',
      items: {
        aadhaar: {
          title: 'आधार कार्ड (केवल डेमो)',
          instructionHiEn: 'पहचान प्रमाण के लिए स्पष्ट फोटो या PDF अपलोड करें (Aadhaar Card — Demo only)।',
          simpleInstruction: 'आधार कार्ड की साफ फोटो या पीडीएफ (केवल डेमो)।',
          acceptedNote: 'नाम और संख्या स्पष्ट दिखनी चाहिए।',
        },
        passbook: {
          title: 'बैंक पासबुक (प्रथम पृष्ठ)',
          instructionHiEn: 'खाता संख्या और IFSC कोड वाला पहला पृष्ठ अपलोड करें (Bank Passbook)।',
          simpleInstruction: 'पासबुक के पहले पन्ने की साफ फोटो जिसमें खाता नंबर दिखे।',
          acceptedNote: 'डीबीटी लाभ के लिए बैंक खाता आधार से जुड़ा होना चाहिए।',
        },
        landRecord: {
          title: 'भूमि स्वामित्व दस्तावेज़ (7/12 / खतौनी)',
          instructionHiEn: 'कृषि भूमि स्वामित्व का प्रमाण अपलोड करें (Land Ownership Document)।',
          simpleInstruction: 'खेत की ज़मीन का 7/12 या खतौनी कागज़।',
          acceptedNote: 'ताज़ा 7/12 उतारा या खतौनी की स्पष्ट प्रति।',
        },
        photo: {
          title: 'पासपोर्ट आकार की फोटो',
          instructionHiEn: 'आवेदक की हाल की स्पष्ट रंगीन फोटो अपलोड करें (Passport Photograph)।',
          simpleInstruction: 'आपकी हाल की सीधी और साफ फोटो।',
          acceptedNote: 'हल्की पृष्ठभूमि वाली सीधी फोटो।',
        },
      },
    },
    review: {
      pageTitle: 'आवेदन समीक्षा और सबमिट',
      pageSubtitle: 'सबमिट करने से पहले आवेदक की जानकारी, योजना और दस्तावेज़ों की पुष्टि करें।',
      simulationBanner: 'सिम्युलेटेड आवेदन सूचना: यह एक प्रदर्शन (डेमो) आवेदन है। सबमिट करने पर केवल एक डेमो संदर्भ संख्या बनेगी — यह किसी सरकारी पोर्टल को नहीं भेजा जाता।',
      applicantSectionTitle: 'आवेदक की जानकारी',
      editInfoBtn: 'संपादित करें',
      fields: {
        name: 'पूरा नाम',
        location: 'जिला / राज्य',
        village: 'गांव / तालुका',
        phone: 'संपर्क नंबर (नमूना)',
        preferredLanguage: 'पसंदीदा भाषा',
        selectedScheme: 'चयनित योजना',
      },
      validationError: 'कृपया आवेदक का नाम और स्थान दर्ज करें।',
      docsSectionTitle: 'दस्तावेज़ चेकलिस्ट',
      editDocsBtn: 'दस्तावेज़ बदलें',
      missingDocAlert: 'कुछ दस्तावेज़ लंबित हैं। पूर्ण डेमो अनुभव के लिए दस्तावेज़ चरण पर जाकर अपलोड करें।',
      consentText: 'मैं समझता/समझती हूँ कि यह केवल एक हैकाथॉन डेमो है और यह वास्तविक सरकारी आवेदन नहीं है।',
      consentError: 'कृपया सबमिट करने से पहले सहमति बॉक्स पर टिक करें।',
      submitBtn: 'डेमो आवेदन सबमिट करें',
      successTitle: 'डेमो आवेदन सफलतापूर्वक सबमिट हो गया!',
      successSubtitle: 'आपका प्रदर्शन आवेदन दर्ज हो गया है। नीचे दी गई संदर्भ संख्या से स्थिति ट्रैक करें।',
      refNumberLabel: 'डेमो आवेदन संदर्भ संख्या',
      submittedOnLabel: 'सबमिट तिथि',
      trackStatusBtn: 'आवेदन स्थिति ट्रैक करें',
      downloadAckBtn: 'डेमो पावती डाउनलोड करें',
      returnHomeBtn: 'होम पर लौटें',
      submittedToast: 'डेमो आवेदन सफलतापूर्वक दर्ज किया गया',
    },
    tracker: {
      pageTitle: 'आवेदन स्थिति ट्रैकर',
      pageSubtitle: 'संदर्भ संख्या, सत्यापन समयरेखा और अगले कदम की स्पष्ट जानकारी यहाँ देखें।',
      noAppTitle: 'अभी कोई सक्रिय डेमो आवेदन नहीं है',
      noAppDesc: 'ट्रैकर देखने के लिए पहले योजना चुनें, पात्रता जांचें और डेमो आवेदन सबमिट करें।',
      startApplicationBtn: 'नया डेमो आवेदन शुरू करें',
      refLabel: 'संदर्भ संख्या',
      copyRefBtn: 'कॉपी करें',
      copiedLabel: 'कॉपी हो गया',
      copiedToast: 'संदर्भ संख्या कॉपी हो गई',
      schemeLabel: 'योजना',
      submittedDateLabel: 'आवेदन तिथि',
      docStatusLabel: 'दस्तावेज़ स्थिति',
      docVerifiedCount: '{count} / 4 संलग्न',
      currentStatusLabel: 'वर्तमान स्थिति',
      estTimeLabel: 'अनुमानित समय (उदाहरण)',
      timelineTitle: 'आवेदन प्रगति समयरेखा',
      celebrationBanner: 'सफलता! आपका डेमो आवेदन स्वीकृत चरण में है (केवल उदाहरण प्रदर्शन)।',
      stages: {
        submitted: {
          title: 'आवेदन सबमिट किया गया',
          subtitle: 'पोर्टल पर डेमो आवेदन सफलतापूर्वक दर्ज हुआ।',
        },
        verification: {
          title: 'दस्तावेज़ सत्यापन',
          subtitle: 'भूमि अभिलेख और बैंक विवरण की जांच।',
        },
        decision: {
          title: 'अंतिम निर्णय व अगला कदम',
          subtitle: 'अनुमोदन या आवश्यक सुधार की स्पष्ट सूचना।',
        },
      },
      demoSimulatorTitle: 'डेमो स्थिति सिम्युलेटर (हैकाथॉन प्रदर्शन के लिए)',
      demoSimulatorDesc: 'किसी भी स्थिति पर क्लिक करके देखें कि नागरिक को प्रत्येक अवस्था में क्या दिखाई देता है:',
      statuses: {
        submitted: {
          label: 'सबमिट किया गया (Submitted)',
          meaning: 'आपका डेमो आवेदन प्राप्त हो गया है और प्रारंभिक जांच की कतार में है।',
          nextAction: 'अभी किसी कार्रवाई की आवश्यकता नहीं है। संदर्भ संख्या सुरक्षित रखें।',
        },
        under_verification: {
          label: 'दस्तावेज़ सत्यापन अधीन',
          meaning: 'आपके भूमि रिकॉर्ड (7/12) और बैंक पासबुक विवरण का मिलान किया जा रहा है।',
          nextAction: 'सुनिश्चित करें कि आपका बैंक खाता आधार डीबीटी से जुड़ा हो।',
        },
        approved: {
          label: 'स्वीकृत (Approved)',
          meaning: 'दस्तावेज़ और पात्रता नमूना मानदंडों के अनुसार सत्यापित हो चुके हैं (उदाहरण)।',
          nextAction: 'अगली किस्त की सूचना के लिए एसएमएस अलर्ट पर ध्यान दें।',
        },
        additional_info: {
          label: 'अतिरिक्त जानकारी आवश्यक',
          meaning: 'भूमि स्वामित्व दस्तावेज़ (7/12) अस्पष्ट दिख रहा है। स्पष्ट प्रति पुनः अपलोड करें।',
          nextAction: 'दस्तावेज़ अनुभाग पर जाकर साफ प्रति अपलोड करें।',
        },
        rejected: {
          label: 'अस्वीकृत (Rejected)',
          meaning: 'नमूना पात्रता या दस्तावेज़ मिलान पूरा नहीं हुआ।',
          nextAction: 'पात्रता कारणों की समीक्षा करें या नागरिक सहायता केंद्र से संपर्क करें।',
        },
      },
      actions: {
        viewDetails: 'आवेदन विवरण देखें',
        downloadAck: 'डेमो पावती डाउनलोड करें',
        contactSupport: 'सहायता से संपर्क करें',
        returnHome: 'होम पर जाएं',
        startNewDemo: 'नया डेमो शुरू करें',
      },
      detailsModalTitle: 'संपूर्ण डेमो आवेदन विवरण',
      supportModalTitle: 'नागरिक सहायता केंद्र (डेमो)',
      supportModalDesc: 'फॉर्म या दस्तावेज़ में किसी भी सहायता के लिए आप अपनी भाषा में मदद ले सकते हैं।',
      supportHelpline: 'डेमो टोल-फ्री हेल्पलाइन: 1800-000-0100 (केवल उदाहरण)',
      supportHours: 'सोमवार–शनिवार · सुबह 8:00 – शाम 8:00',
      supportCscNote: 'नज़दीकी ग्राम पंचायत या सामान्य सेवा केंद्र (CSC) पर भी मदद उपलब्ध है।',
      supportCallbackPlaceholder: 'अपना प्रश्न लिखें (जैसे: 7/12 अपलोड में समस्या)',
      supportCallbackBtn: 'सहायता अनुरोध भेजें (डेमो)',
      supportCallbackSuccess: 'आपका डेमो सहायता अनुरोध दर्ज कर लिया गया है।',
    },
    assistant: {
      buttonLabel: 'सहायक मदद',
      panelTitle: 'जनसहायक डिजिटल गाइड',
      panelSubtitle: 'आपकी भाषा में सरल मार्गदर्शन (डेमो सहायक)',
      screenTips: {
        welcome: 'यहाँ से अपनी पसंदीदा भाषा (हिंदी, English, मराठी) चुनें और "मेरी योजना खोजें" दबाएं।',
        schemes: 'जिस योजना के बारे में जानना चाहते हैं उसे चुनें, फिर "पात्रता जांच शुरू करें" दबाएं।',
        eligibility: 'हर प्रश्न का केवल हाँ या नहीं में उत्तर दें। अंत में आपको तुरंत सही योजना का सुझाव मिलेगा।',
        documents: 'अपने ब्राउज़र में सुरक्षित रूप से दस्तावेज़ जोड़ें। त्वरित टेस्ट के लिए "नमूना फ़ाइल" बटन भी उपलब्ध है।',
        review: 'अपनी जानकारी जांचें, सहमति बॉक्स पर टिक करें और डेमो संदर्भ संख्या प्राप्त करें।',
        tracker: 'आप नीचे दिए गए 5 स्थिति बटनों से हर चरण का लाइव प्रीव्यू देख सकते हैं।',
        'case-study': 'यह केस स्टडी जनसहायक के यूज़र रिसर्च और डिज़ाइन निर्णयों को समझाती है।',
      },
      faqTitle: 'आम सवाल',
      faqs: [
        {
          q: 'क्या यह असली सरकारी पोर्टल है?',
          a: 'नहीं, यह हैकाथॉन के लिए बनाया गया एक सुरक्षित डेमो प्रोटोटाइप है। कोई डेटा सरकारी सर्वर पर नहीं जाता।',
        },
        {
          q: 'क्या मेरे दस्तावेज़ कहीं सेव होते हैं?',
          a: 'नहीं। सभी फाइलें केवल आपके ब्राउज़र में लोकल स्तर पर जांची जाती हैं।',
        },
        {
          q: 'अगर मुझे अंग्रेजी नहीं आती तो क्या मैं इसे उपयोग कर सकता हूँ?',
          a: 'हाँ! ऊपर भाषा बटन या सरल भाषा मोड से पूरा ऐप हिंदी या मराठी में बदल जाता है।',
        },
      ],
    },
    caseStudy: {
      kicker: 'डिज़ाइन और उत्पाद केस स्टडी · हैकाथॉन प्रस्तुति',
      title: 'JANSAHAYAK: अपनी भाषा में सरल सरकारी सेवाएं',
      subtitle: 'कैसे एक मोबाइल-प्रथम, बहुभाषी और कम-साक्षरता अनुकूल प्रवाह नागरिकों को सरकारी योजनाओं का आवेदन पूरा करने में सक्षम बनाता है।',
      backToApp: 'ऐप पर वापस जाएं',
      sections: [
        {
          number: '01',
          heading: 'समस्या (The Problem)',
          summary: 'लाखों पात्र नागरिक योजनाओं से केवल इसलिए वंचित रह जाते हैं क्योंकि पोर्टल जटिल, लंबे और मुख्यतः अंग्रेजी में होते हैं।',
          points: [
            'सरकारी नियम भारी कानूनी भाषा में लिखे होते हैं, जिससे नागरिक अपनी पात्रता नहीं समझ पाते।',
            'अंग्रेजी फॉर्म और अस्पष्ट दस्तावेज़ निर्देशों के कारण मध्यस्थों पर निर्भरता बढ़ती है।',
            'आवेदन सबमिट करने के बाद पारदर्शी ट्रैकिंग न मिलने से नागरिकों में अविश्वास पैदा होता है।',
          ],
        },
        {
          number: '02',
          heading: 'लक्षित उपयोगकर्ता (Target Users)',
          summary: 'ग्रामीण और शहरी भारत के वे नागरिक जो पहली बार डिजिटल सरकारी सेवाओं का उपयोग कर रहे हैं।',
          points: [
            'किसान और छोटे भू-धारक (जैसे राहुल पाटिल, पुणे, महाराष्ट्र — हिंदी/मराठी भाषी)।',
            'कम आय वाले परिवार जो स्वास्थ्य, आवास या कृषि सहायता के पात्र हैं।',
            'सीमित अंग्रेजी ज्ञान वाले मोबाइल उपयोगकर्ता जो सरल, बड़े बटन और स्पष्ट मार्गदर्शन चाहते हैं।',
          ],
        },
        {
          number: '03',
          heading: 'डिज़ाइन दृष्टिकोण (Design Approach)',
          summary: 'प्रगतिशील चरण (Progressive Disclosure) जो बड़ी समस्याओं को छोटे, आसान निर्णयों में तोड़ता है।',
          points: [
            'पहले ही कदम पर भाषा चयन और सरल भाषा मोड ताकि पूरा अनुभव तुरंत परिचित लगे।',
            'एक समय में एक सरल हाँ/नहीं प्रश्न और सहायक गाइड द्वारा तुरंत पात्रता मार्गदर्शन।',
            '360px–430px स्मार्टफोन के अंगूठे की पहुँच (Thumb-Zone) को प्राथमिकता देते हुए डेस्कटॉप पर भी स्वच्छ लेआउट।',
          ],
        },
        {
          number: '04',
          heading: 'प्रमुख डिज़ाइन निर्णय (Key Design Decisions)',
          summary: 'विश्वसनीय भारतीय डिजिटल पब्लिक इंफ्रास्ट्रक्चर (DPI) जैसा शांत, स्पष्ट और बिना शोर वाला इंटरफ़ेस।',
          points: [
            'रंग प्रणाली: मिडनाइट नेवी (विश्वास), रॉयल ब्लू (प्राथमिक कार्रवाई), केसरिया (हाइलाइट), सॉफ्ट क्रीम पृष्ठभूमि और हरा रंग (सफलता)।',
            'स्मार्ट योजना मिलान: पात्रता उत्तरों के आधार पर वैयक्तिकृत योजना सुझाव।',
            'स्पष्ट डेमो पारदर्शिता: प्रत्येक चरण पर साफ बताया गया है कि यह एक सिम्युलेटेड उदाहरण है।',
          ],
        },
        {
          number: '05',
          heading: 'पहुंच और बहुभाषी विशेषताएं (Accessibility & Multilingual UX)',
          summary: 'समावेशी डिजिटल डिज़ाइन जो धूप, धीमे नेटवर्क और छोटे स्क्रीन पर भी स्पष्ट रहे।',
          points: [
            'देवनागरी लिपि के लिए Noto Sans Devanagari फ़ॉन्ट का उपयोग जिससे हिंदी और मराठी शब्द बिल्कुल साफ दिखें।',
            'सभी बटन कम से कम 44px–56px ऊंचे और उच्च कंट्रास्ट (WCAG AA) अनुपात के साथ।',
            'स्थितियों को केवल रंग से नहीं, बल्कि आइकन और स्पष्ट पाठ दोनों के साथ दर्शाया गया है।',
          ],
        },
        {
          number: '06',
          heading: 'चुनौती का समाधान (Impact & Alignment)',
          summary: 'पात्रता जांच, दस्तावेज़ तैयारी, समीक्षा और ट्रैकिंग को एक ही निर्बाध यात्रा में जोड़ना।',
          points: [
            'फॉर्म छोड़ने की दर को कम करने के लिए जटिल फॉर्म को एक-एक प्रश्न और चेकलिस्ट में बदला गया।',
            'आवेदन से पहले ही दस्तावेज़ चेकलिस्ट दिखने से अस्वीकृति की संभावना घटती है।',
            '5 नमूना ट्रैकिंग स्थितियाँ नागरिकों को अगली सही कार्रवाई तुरंत समझाती हैं।',
          ],
        },
      ],
    },
  },
  en: {
    nav: {
      welcome: 'Welcome',
      schemes: 'Schemes',
      eligibility: 'Eligibility',
      documents: 'Documents',
      review: 'Review',
      tracker: 'Track Status',
      caseStudy: 'Case Study',
      back: 'Back',
      home: 'Home',
      next: 'Continue',
    },
    common: {
      demoNotice: 'Hackathon Prototype — Simulated flow only. Not connected to an official government portal.',
      trustBadgeDemo: 'Simulated Demo Mode · Local Browser Data Only',
      illustrativeLabel: 'Illustrative',
      yes: 'Yes',
      no: 'No',
      required: 'Required',
      optional: 'Optional',
      close: 'Close',
      save: 'Save',
      cancel: 'Cancel',
      edit: 'Edit',
      stepOf: 'Step {current} of {total}',
      journeyProgress: 'Application Progress: {percent}% complete',
      simpleModeLabel: 'Simple Language Mode',
      simpleModeDesc: 'Shorter, easier sentences',
      languageSwitchedToast: 'Interface switched to English',
      languageName: {
        hi: 'हिंदी',
        en: 'English',
        mr: 'मराठी',
      },
    },
    welcome: {
      tagline: 'सरकारी योजनाएं, अब आपकी भाषा में।',
      bilingualLeadHi: 'सरकारी योजनाएं, अब आपकी भाषा में।',
      bilingualLeadEn: 'Government benefits made simple, accessible and personal.',
      heroTitle: 'सरकारी योजनाएं, अब आपकी भाषा में।',
      heroSubtitle: 'Government benefits made simple, accessible and personal. Discover schemes, check eligibility one step at a time, and track applications in your own language.',
      selectLanguageLabel: 'Choose Your Language',
      findMySchemeCta: 'Find My Scheme',
      trackApplicationCta: 'Track Application',
      viewCaseStudy: 'Design Case Study',
      howItWorksTitle: 'How JanSahayak Works in 3 Simple Steps',
      steps: [
        {
          title: '1. Discover & Check Eligibility',
          desc: 'Browse schemes in your own language and answer 4 simple Yes/No questions one at a time.',
        },
        {
          title: '2. Organize Documents Locally',
          desc: 'Add Aadhaar, passbook, land record, and photo with instant browser-only validation.',
        },
        {
          title: '3. Submit & Track Clearly',
          desc: 'Receive a demo reference number and follow a transparent vertical timeline.',
        },
      ],
      floatingCard1Title: 'PM-KISAN Support',
      floatingCard1Sub: '₹6,000 / year benefit (Demo)',
      floatingCard2Title: 'Ayushman Bharat',
      floatingCard2Sub: '₹5 Lakh family health cover',
      citizenStoryCaption: 'Sample Citizen Journey: Rahul Patil · Pune, Maharashtra · Native-language mobile flow',
    },
    schemes: {
      pageTitle: 'Scheme Discovery',
      pageSubtitle: 'Search and filter welfare programs in plain language, then start a quick 4-step eligibility check.',
      searchPlaceholder: 'Search scheme name or benefit (e.g., Kisan, health, housing)...',
      categories: {
        all: 'All Schemes',
        agriculture: 'Agriculture',
        health: 'Healthcare',
        housing: 'Rural Housing',
      },
      emptySearchTitle: 'No schemes match your search.',
      emptySearchReset: 'Show All Schemes',
      recommendedTag: 'Recommended Demo Scheme',
      selectedLabel: 'Selected Scheme',
      selectButton: 'Select Scheme',
      benefitsTitle: 'Key Benefits',
      requirementsTitle: 'Eligibility Requirements',
      startEligibilityCta: 'Start Eligibility Check',
      eligibilityBannerTitle: 'Application Readiness',
      eligibilityBannerDone: 'Eligibility checked · Proceed to Documents',
      eligibilityBannerPending: 'Answer 4 simple questions for this scheme',
    },
    eligibility: {
      pageTitle: 'Guided Eligibility Assessment',
      pageSubtitle: 'One calm question at a time. Tap Yes or No to see how your answers match sample criteria.',
      stepCounter: 'Step {current} of 4',
      guideLabel: 'JanSahayak Guide',
      prevQuestionBtn: 'Previous',
      nextQuestionBtn: 'Next Question',
      finishCheckBtn: 'See Eligibility Result',
      questions: [
        {
          key: 'indianCitizen',
          question: 'Are you an Indian citizen?',
          simpleQuestion: 'Are you a citizen of India?',
          hint: 'Indian citizenship is required for central and state welfare programs.',
          simpleHint: 'This scheme is for residents who are Indian citizens.',
          guideTip: 'Tap Yes if you hold Indian citizenship or an Indian voter/Aadhaar ID.',
          expectedAnswer: true,
        },
        {
          key: 'farmerHousehold',
          question: 'Do you belong to an eligible farmer household?',
          simpleQuestion: 'Does your family do farming?',
          hint: 'A farmer household typically includes husband, wife, and minor children engaged in cultivation.',
          simpleHint: 'Your family earns or supports itself through farming.',
          guideTip: 'Select Yes if your household relies on agriculture.',
          expectedAnswer: true,
        },
        {
          key: 'cultivableLand',
          question: 'Do you own cultivable agricultural land?',
          simpleQuestion: 'Do you own farmland in official records?',
          hint: 'Cultivable landholding recorded in land revenue records (such as 7/12 extract or Khatauni).',
          simpleHint: 'Your name or family name appears on the 7/12 or Khatauni land paper.',
          guideTip: 'If you don’t own agricultural land, select No — we’ll suggest non-land schemes too.',
          expectedAnswer: true,
        },
        {
          key: 'disqualifyingBenefit',
          question: 'Are you receiving any disqualifying government benefit?',
          simpleQuestion: 'Does anyone in your home pay income tax or get a high government pension?',
          hint: 'Examples of exclusion criteria: income tax payer, institutional landholder, or pension above ₹10,000/month.',
          simpleHint: 'Tap Yes only if someone pays income tax or receives a large government pension.',
          guideTip: 'Most small and marginal farmer families select No here.',
          expectedAnswer: false,
        },
      ],
      incompleteError: 'Please choose Yes or No for this question to continue.',
      resultEligibleTitle: 'Great News! Likely Eligible Under Sample Criteria',
      resultEligibleDesc: 'All four answers align with the sample criteria for this scheme. You are ready to prepare your documents.',
      resultNotEligibleTitle: 'Review Needed Under Sample Scheme Criteria',
      resultNotEligibleDesc: 'One or more answers conflict with the sample requirements below. Review the breakdown or switch to a matching scheme.',
      smartMatchTitle: 'Smart Scheme Matching',
      smartMatchEligibleNote: 'Based on your answers, PM-KISAN (₹6,000/yr) and PM Fasal Bima Yojana (Crop Insurance) are strong matches.',
      smartMatchAltNote: 'Since farm landholding criteria didn’t match, explore Ayushman Bharat (₹5L Health Cover) or PM Awas Yojana (Rural Housing) below.',
      reasonsTitle: 'Answer Breakdown',
      disclaimer: 'Demonstration Disclaimer: Uses illustrative sample criteria and is NOT an official government determination. Final eligibility depends on official rules and verification.',
      proceedToDocs: 'Continue to Document Upload',
      resetCheck: 'Retake Check',
      switchToMatchedScheme: 'Select This Scheme',
    },
    documents: {
      pageTitle: 'Document Upload',
      pageSubtitle: 'Upload clear copies (PDF, JPG, or PNG up to 5 MB) for each required document.',
      privacyWarning: 'Demo Privacy Notice: Files are simulated locally in your browser only and never leave your device. Do not upload real Aadhaar or banking documents.',
      checklistTitle: 'Upload Completion',
      completionLabel: 'Completed',
      uploadedCount: '{count} of 4 documents uploaded',
      pendingLabel: 'Pending',
      uploadedLabel: 'Uploaded',
      uploadingLabel: 'Validating locally...',
      dragPrompt: 'Drag & drop file here, or choose from device',
      browseBtn: 'Browse Files',
      sampleBtn: 'Use Sample File',
      loadAllSamplesBtn: 'Auto-Fill All 4 Sample Demo Docs',
      replaceBtn: 'Replace',
      removeBtn: 'Remove',
      formatsHint: 'PDF, JPG, PNG · Max 5 MB',
      invalidFormatError: 'Unsupported file format. Please select a PDF, JPG, or PNG file.',
      fileTooLargeError: 'File exceeds the 5 MB limit. Please choose a smaller file.',
      missingDocsWarning: 'Please upload all 4 required documents (or click "Use Sample File" for quick testing) before continuing.',
      proceedToReview: 'Continue to Review & Submit',
      uploadSuccessToast: 'Document attached locally',
      items: {
        aadhaar: {
          title: 'Aadhaar Card (Sample / Demo)',
          instructionHiEn: 'आधार कार्ड की स्पष्ट प्रति अपलोड करें / Upload a clear sample identity document (demo only).',
          simpleInstruction: 'Clear photo or PDF of your ID card (demo file only).',
          acceptedNote: 'Ensure name and masked reference are legible in PDF/JPG/PNG.',
        },
        passbook: {
          title: 'Bank Passbook (Front Page)',
          instructionHiEn: 'बैंक पासबुक का पहला पृष्ठ / Upload front page showing account holder name and IFSC.',
          simpleInstruction: 'First page of your bank passbook showing account number & IFSC.',
          acceptedNote: 'Bank account should be linked for Direct Benefit Transfer (DBT).',
        },
        landRecord: {
          title: 'Land Ownership Document (7/12 / Khatauni)',
          instructionHiEn: 'भूमि स्वामित्व दस्तावेज़ / Upload cultivable land ownership extract.',
          simpleInstruction: 'Your farm land record paper (7/12 extract or Khatauni).',
          acceptedNote: 'Recent 7/12 extract, Khatauni, or Patta copy.',
        },
        photo: {
          title: 'Passport-Size Photograph',
          instructionHiEn: 'पासपोर्ट आकार की फोटो / Upload a recent clear portrait photograph.',
          simpleInstruction: 'A recent clear photo of your face on a light background.',
          acceptedNote: 'Light background, clear face visibility.',
        },
      },
    },
    review: {
      pageTitle: 'Application Review & Submission',
      pageSubtitle: 'Verify your applicant details, chosen scheme, and attached documents before submitting.',
      simulationBanner: 'Simulated Application Notice: This is a demonstration submission only. No personal data is transmitted to any government department.',
      applicantSectionTitle: 'Applicant Information',
      editInfoBtn: 'Edit Information',
      fields: {
        name: 'Full Name',
        location: 'District / State',
        village: 'Village / Taluka',
        phone: 'Sample Contact',
        preferredLanguage: 'Preferred Language',
        selectedScheme: 'Selected Scheme',
      },
      validationError: 'Applicant name and location cannot be empty.',
      docsSectionTitle: 'Uploaded Document Checklist',
      editDocsBtn: 'Manage Documents',
      missingDocAlert: 'Some documents are still pending. Return to Document Upload to attach or load sample files.',
      consentText: 'I understand that this is a simulated demonstration application and does not represent an official filing with any government authority.',
      consentError: 'Please check the consent confirmation box before submitting.',
      submitBtn: 'Submit Demo Application',
      successTitle: 'Demo Application Submitted Successfully!',
      successSubtitle: 'Your simulated application has been recorded locally. Use the reference number below to track progress.',
      refNumberLabel: 'Demo Application Reference Number',
      submittedOnLabel: 'Submitted On',
      trackStatusBtn: 'Track Application Status',
      downloadAckBtn: 'Download Demo Acknowledgement',
      returnHomeBtn: 'Return to Home',
      submittedToast: 'Demo application submitted',
    },
    tracker: {
      pageTitle: 'Application Status Dashboard',
      pageSubtitle: 'Track your demo reference number, verification timeline, and next steps in plain language.',
      noAppTitle: 'No Active Demo Application Yet',
      noAppDesc: 'Complete the eligibility check, upload sample documents, and submit an application to track its status here.',
      startApplicationBtn: 'Start Demo Application',
      refLabel: 'Reference Number',
      copyRefBtn: 'Copy',
      copiedLabel: 'Copied',
      copiedToast: 'Reference number copied to clipboard',
      schemeLabel: 'Scheme',
      submittedDateLabel: 'Submission Date',
      docStatusLabel: 'Document Verification',
      docVerifiedCount: '{count} of 4 attached',
      currentStatusLabel: 'Current Status',
      estTimeLabel: 'Estimated Processing Time (Illustrative)',
      timelineTitle: 'Application Progress Timeline',
      celebrationBanner: 'Milestone Reached: Sample Demo Application Approved!',
      stages: {
        submitted: {
          title: 'Application Submitted',
          subtitle: 'Demo application recorded with reference ID.',
        },
        verification: {
          title: 'Documents Under Verification',
          subtitle: 'Checking land records and bank linkage details.',
        },
        decision: {
          title: 'Final Decision & Next Steps',
          subtitle: 'Approval confirmation or requested citizen action.',
        },
      },
      demoSimulatorTitle: 'Demo Status Preview (For Live Judging)',
      demoSimulatorDesc: 'Switch between all 5 sample statuses to preview how JanSahayak communicates every outcome clearly:',
      statuses: {
        submitted: {
          label: 'Submitted',
          meaning: 'Your demonstration application has been received and queued for initial document review.',
          nextAction: 'No immediate action required. Keep your reference number saved.',
        },
        under_verification: {
          label: 'Under Document Verification',
          meaning: 'Land ownership records and bank linkage details are currently being verified.',
          nextAction: 'Ensure your bank account remains active for Direct Benefit Transfer.',
        },
        approved: {
          label: 'Approved',
          meaning: 'Eligibility and uploaded documents are verified under sample rules. Ready for installment release (illustrative).',
          nextAction: 'Watch for installment confirmation notifications.',
        },
        additional_info: {
          label: 'Additional Information Required',
          meaning: 'Land ownership document (7/12 extract) appears blurry or incomplete.',
          nextAction: 'Return to Document Upload and replace the land record with a clearer copy.',
        },
        rejected: {
          label: 'Rejected',
          meaning: 'Sample eligibility criteria or document verification checks were not satisfied.',
          nextAction: 'Review eligibility criteria or contact the Citizen Support Helpdesk.',
        },
      },
      actions: {
        viewDetails: 'View Application Details',
        downloadAck: 'Download Demo Acknowledgement',
        contactSupport: 'Contact Support',
        returnHome: 'Return to Home',
        startNewDemo: 'Start New Demo',
      },
      detailsModalTitle: 'Full Demo Application Summary',
      supportModalTitle: 'Citizen Helpdesk & Support (Demo)',
      supportModalDesc: 'Citizens receive assisted support in their own language via toll-free helpline or local centers.',
      supportHelpline: 'Demo Toll-Free Helpline: 1800-000-0100 (Illustrative)',
      supportHours: 'Hours: Monday–Saturday, 8:00 AM – 8:00 PM',
      supportCscNote: 'In-person assistance is also available at local Gram Panchayat or Common Service Centres (CSC).',
      supportCallbackPlaceholder: 'Describe your question (e.g., Need help with 7/12 upload)',
      supportCallbackBtn: 'Submit Support Request (Demo)',
      supportCallbackSuccess: 'Your demo support request has been logged. Assistance is available in your selected language.',
    },
    assistant: {
      buttonLabel: 'Help Guide',
      panelTitle: 'JanSahayak Digital Guide',
      panelSubtitle: 'Plain-language assistance (Demo Helper)',
      screenTips: {
        welcome: 'Pick your preferred language (हिंदी, English, or मराठी) and tap "Find My Scheme" to begin.',
        schemes: 'Compare benefits using the category filters, pick a scheme, and start the 4-step eligibility check.',
        eligibility: 'Answer one simple Yes/No question at a time. You’ll get personalized scheme matches at the end.',
        documents: 'Files stay safely on your device. Tap "Use Sample File" if you want to test immediately without local files.',
        review: 'Review or edit Rahul Patil’s sample details, tick the consent box, and generate your demo reference ID.',
        tracker: 'Use the 5 status buttons below the timeline to preview Submitted, Verification, Approved, Info Needed, and Rejected.',
        'case-study': 'Read the 1-page UX case study detailing the citizen research and accessibility choices.',
      },
      faqTitle: 'Quick Answers',
      faqs: [
        {
          q: 'Is this an official government website?',
          a: 'No. JanSahayak is a hackathon demonstration using sample criteria and local browser storage only.',
        },
        {
          q: 'Are uploaded files sent to any server?',
          a: 'Never. Document validation and previews run 100% locally inside your browser.',
        },
        {
          q: 'How does Simple Language Mode help?',
          a: 'It shortens questions and instructions into everyday phrasing for first-time smartphone users.',
        },
      ],
    },
    caseStudy: {
      kicker: 'UX & Product Case Study · Hackathon Deliverable',
      title: 'JANSAHAYAK: Inclusive Public Welfare in Every Citizen’s Language',
      subtitle: 'Redesigning government scheme discovery, guided eligibility, document readiness, and status tracking for first-time smartphone users across rural and urban India.',
      backToApp: 'Back to Interactive App',
      sections: [
        {
          number: '01',
          heading: 'The Problem',
          summary: 'Eligible citizens abandon government welfare applications because existing portals are dense, English-heavy, and opaque.',
          points: [
            'Official scheme guidelines are buried in legal PDFs, making it hard for citizens to know if they qualify before visiting a center.',
            'Long English-only forms force farmers and low-income families to rely on paid middlemen or give up mid-way.',
            'Lack of plain-language status updates causes repeated trips to block offices and anxiety over rejected documents.',
          ],
        },
        {
          number: '02',
          heading: 'Target Users',
          summary: 'Designed for rural and semi-urban citizens, small farmers, and low-English-proficiency smartphone users.',
          points: [
            'Primary Persona: Rahul Patil (Pune, Maharashtra) — farmer comfortable in Hindi/Marathi using an entry-level Android phone.',
            'Low-income households seeking healthcare, housing, or crop insurance without desktop computer access.',
            'First-time digital public service applicants who need reassurance, large touch targets, and clear feedback.',
          ],
        },
        {
          number: '03',
          heading: 'Design Approach',
          summary: 'A progressive mobile-first workflow that turns intimidating paperwork into calm, single-focus decisions.',
          points: [
            'Language Selection First + Simple Language Mode: Instant switching across हिंदी, English, and मराठी updates every label and guide.',
            'One-Question-at-a-Time Assessment: Large Yes/No cards with a friendly visual guide reduce cognitive overload.',
            'Thumb-Zone & Desktop Scalability: 44px+ touch targets for 360px–430px phones while scaling cleanly to desktop.',
          ],
        },
        {
          number: '04',
          heading: 'Key Design Decisions',
          summary: 'Civic-grade visual restraint inspired by Stripe, Linear, and trusted Indian Digital Public Infrastructure.',
          points: [
            'Color System: Midnight Navy (#10233F), Royal Blue (#2457D6), Saffron (#FF9933), Soft Cream (#FAF9F6), and Success Green (#159B62).',
            'Smart Scheme Matching: Recommends tailored welfare schemes directly from the citizen’s eligibility responses.',
            'Transparent Simulation Guardrails: Persistent trust banners clearly distinguish demo data from official portals.',
          ],
        },
        {
          number: '05',
          heading: 'Accessibility & Multilingual Features',
          summary: 'Built for outdoor legibility, Devanagari script precision, and color-blind-safe communication.',
          points: [
            'Typography: Noto Sans Devanagari paired with Plus Jakarta Sans and tabular numerals for reference IDs.',
            'No Hue-Only Statuses: Every eligibility and tracker status pairs semantic color with explicit icons and plain-language instructions.',
            'Persistent Local State: Browser localStorage preserves progress across accidental refreshes in low-connectivity areas.',
          ],
        },
        {
          number: '06',
          heading: 'How JANSAHAYAK Solves the Challenge',
          summary: 'Connects the entire citizen lifecycle—from "Am I eligible?" to "What happens next?"—in under 3 minutes.',
          points: [
            'Cuts drop-off by validating eligibility and document formats up front before final review.',
            'Generates a clear downloadable acknowledgement receipt and animated vertical 3-stage tracker.',
            'Models all 5 real-world outcomes (Submitted, Verification, Approved, Info Needed, Rejected) with actionable next steps.',
          ],
        },
      ],
    },
  },
  mr: {
    nav: {
      welcome: 'स्वागत',
      schemes: 'योजना',
      eligibility: 'पात्रता',
      documents: 'कागदपत्रे',
      review: 'पडताळणी',
      tracker: 'स्थिती पहा',
      caseStudy: 'केस स्टडी',
      back: 'मागे',
      home: 'मुख्यपृष्ठ',
      next: 'पुढे जा',
    },
    common: {
      demoNotice: 'हा एक हॅकॅथॉन डेमो आहे — अधिकृत सरकारी पोर्टल नाही. कृपया फक्त नमुना माहिती वापरा.',
      trustBadgeDemo: 'सिम्युलेटेड डेमो मोड · केवळ ब्राउझरमध्ये लोकल डेटा',
      illustrativeLabel: 'नमुना माहिती',
      yes: 'होय',
      no: 'नाही',
      required: 'आवश्यक',
      optional: 'ऐच्छिक',
      close: 'बंद करा',
      save: 'जतन करा',
      cancel: 'रद्द करा',
      edit: 'बदला',
      stepOf: 'टप्पा {current} / {total}',
      journeyProgress: 'अर्ज प्रगती: {percent}% पूर्ण',
      simpleModeLabel: 'सोपी भाषा मोड',
      simpleModeDesc: 'लहान आणि सोपी वाक्ये',
      languageSwitchedToast: 'भाषा मराठीत बदलली आहे',
      languageName: {
        hi: 'हिंदी',
        en: 'English',
        mr: 'मराठी',
      },
    },
    welcome: {
      tagline: 'सरकारी योजना, आता तुमच्या भाषेत.',
      bilingualLeadHi: 'सरकारी योजनाएं, अब आपकी भाषा में।',
      bilingualLeadEn: 'Government benefits made simple, accessible and personal.',
      heroTitle: 'सरकारी योजना, आता तुमच्या भाषेत.',
      heroSubtitle: 'अवघड इंग्रजी फॉर्मची चिंता सोडा. तुमच्या भाषेत पात्रता तपासा, कागदपत्रे तयार ठेवा आणि अर्जाची स्थिती सहज पहा.',
      selectLanguageLabel: 'तुमची भाषा निवडा',
      findMySchemeCta: 'माझी योजना शोधा / Find My Scheme',
      trackApplicationCta: 'अर्ज ट्रॅक करा',
      viewCaseStudy: 'डिझाइन केस स्टडी',
      howItWorksTitle: 'जनसहायकचे 3 सोपे टप्पे',
      steps: [
        {
          title: '1. योग्य योजना निवडा',
          desc: 'तुमच्या भाषेत फायदे पहा आणि 4 सोप्या होय/नाही प्रश्नांतून पात्रता तपासा.',
        },
        {
          title: '2. कागदपत्रे सुरक्षित तपासा',
          desc: 'आधार, पासबुक, सातबारा उतारा आणि फोटोची स्पष्ट यादी (केवळ लोकल डेमो).',
        },
        {
          title: '3. स्थिती सहज ट्रॅक करा',
          desc: 'संदर्भ क्रमांक मिळवा आणि स्वच्छ डॅशबोर्डवर पुढील टप्पा पहा.',
        },
      ],
      floatingCard1Title: 'पीएम-किसान योजना',
      floatingCard1Sub: '₹6,000 / वर्ष मदत (डेमो)',
      floatingCard2Title: 'आयुष्मान भारत',
      floatingCard2Sub: '₹5 लाख आरोग्य संरक्षण',
      citizenStoryCaption: 'नमुना प्रवास: राहुल पाटील · पुणे, महाराष्ट्र · स्वतःच्या भाषेत सोपी सेवा',
    },
    schemes: {
      pageTitle: 'योजना शोधा',
      pageSubtitle: 'तुमच्या गरजेनुसार योजना शोधा आणि 4 सोप्या प्रश्नांची पात्रता तपासणी सुरू करा.',
      searchPlaceholder: 'योजनेचे नाव किंवा लाभ शोधा (उदा. किसान, आरोग्य, घर)...',
      categories: {
        all: 'सर्व योजना',
        agriculture: 'शेती व शेतकरी',
        health: 'आरोग्य सेवा',
        housing: 'ग्रामीण घरकुल',
      },
      emptySearchTitle: 'या शोधाशी जुळणारी योजना सापडली नाही.',
      emptySearchReset: 'सर्व योजना दाखवा',
      recommendedTag: 'शिफारस केलेली डेमो योजना',
      selectedLabel: 'निवडलेली योजना',
      selectButton: 'योजना निवडा',
      benefitsTitle: 'प्रमुख फायदे',
      requirementsTitle: 'आवश्यक अटी',
      startEligibilityCta: 'पात्रता तपासणी सुरू करा',
      eligibilityBannerTitle: 'अर्ज तयारी प्रगती',
      eligibilityBannerDone: 'पात्रता तपासली · पुढे कागदपत्रे अपलोड करा',
      eligibilityBannerPending: 'निवडलेल्या योजनेसाठी 4 सोप्या प्रश्नांची उत्तरे द्या',
    },
    eligibility: {
      pageTitle: 'सोपी पात्रता तपासणी',
      pageSubtitle: 'एका वेळी फक्त एका प्रश्नाचे उत्तर द्या. जनसहायक गाइड प्रत्येक टप्प्यावर मदत करेल.',
      stepCounter: 'प्रश्न {current} / 4',
      guideLabel: 'जनसहायक गाइड',
      prevQuestionBtn: 'मागील प्रश्न',
      nextQuestionBtn: 'पुढील प्रश्न',
      finishCheckBtn: 'पात्रता निकाल पहा',
      questions: [
        {
          key: 'indianCitizen',
          question: 'तुम्ही भारतीय नागरिक आहात का?',
          simpleQuestion: 'तुम्ही भारताचे नागरिक आहात का?',
          hint: 'सर्व केंद्र आणि राज्य कल्याणकारी योजनांसाठी भारतीय नागरिकत्व आवश्यक आहे.',
          simpleHint: 'ही योजना फक्त भारताच्या नागरिकांसाठी आहे.',
          guideTip: 'तुमच्याकडे भारतीय ओळखपत्र (जसे आधार) असल्यास "होय" निवडा.',
          expectedAnswer: true,
        },
        {
          key: 'farmerHousehold',
          question: 'तुम्ही पात्र शेतकरी कुटुंबातील आहात का?',
          simpleQuestion: 'तुमचे कुटुंब शेती करते का?',
          hint: 'शेतकरी कुटुंबात पती, पत्नी आणि शेतीशी संबंधित अल्पवयीन मुलांचा समावेश असतो.',
          simpleHint: 'तुमच्या घरात शेतीचा व्यवसाय केला जातो का?',
          guideTip: 'कुटुंबाचा उदरनिर्वाह शेतीवर असल्यास "होय" निवडा.',
          expectedAnswer: true,
        },
        {
          key: 'cultivableLand',
          question: 'तुमच्याकडे लागवडीयोग्य शेतजमीन आहे का?',
          simpleQuestion: 'तुमच्या नावावर शेतीची जमीन आहे का?',
          hint: 'सातबारा (7/12) उताऱ्यानुसार शेतीयोग्य जमिनीची मालकी असणे आवश्यक आहे.',
          simpleHint: 'सरकारी कागदावर (7/12 उतारा) शेताचे नाव नोंदलेले असावे.',
          guideTip: '7/12 उतारा असल्यास "होय" निवडा. नसल्यास आम्ही इतर योजना सुचवू.',
          expectedAnswer: true,
        },
        {
          key: 'disqualifyingBenefit',
          question: 'तुम्ही इतर कोणतेही अपात्र ठरणारे सरकारी लाभ घेत आहात का?',
          simpleQuestion: 'घरात कोणी सरकारी नोकरीत आहे किंवा आयकर भरते का?',
          hint: 'उदा. आयकर भरणे, घटनात्मक पद किंवा ₹10,000 पेक्षा जास्त शासकीय पेन्शन.',
          simpleHint: 'घरातील कोणी इनकम टॅक्स भरत असल्यास किंवा मोठी सरकारी पेन्शन घेत असल्यास "होय" निवडा.',
          guideTip: 'बहुतांश लहान शेतकऱ्यांसाठी याचे उत्तर "नाही" असते.',
          expectedAnswer: false,
        },
      ],
      incompleteError: 'पुढे जाण्यासाठी कृपया होय किंवा नाही निवडा.',
      resultEligibleTitle: 'अभिनंदन! तुम्ही नमुना निकषांनुसार पात्र आहात',
      resultEligibleDesc: 'तुमची सर्व उत्तरे या योजनेच्या नमुना अटींशी जुळतात. आता तुम्ही कागदपत्रे अपलोड करू शकता.',
      resultNotEligibleTitle: 'लक्ष द्या: निवडलेल्या योजनेसाठी पडताळणी आवश्यक',
      resultNotEligibleDesc: 'तुमची एक किंवा अधिक उत्तरे नमुना निकषांशी जुळत नाहीत. खालील स्पष्टीकरण व पर्यायी योजना पहा.',
      smartMatchTitle: 'स्मार्ट योजना जुळणी (Smart Match)',
      smartMatchEligibleNote: 'तुमच्या उत्तरांनुसार पीएम-किसान (₹6,000/वर्ष) आणि पीक विमा (PMFBY) या सर्वोत्तम योजना आहेत.',
      smartMatchAltNote: 'शेतीजमीन निकष जुळला नसल्यास आरोग्य (आयुष्मान भारत) किंवा ग्रामीण घरकुल (PMAY-G) योजना पहा.',
      reasonsTitle: 'तुमच्या उत्तरांचा तपशील',
      disclaimer: 'महत्त्वाची डेमो सूचना: ही केवळ नमुना तपासणी आहे, अधिकृत सरकारी निर्णय नाही. अंतिम पात्रता शासकीय नियमांवर अवलंबून असते.',
      proceedToDocs: 'कागदपत्रे अपलोड करा',
      resetCheck: 'पुन्हा तपासा',
      switchToMatchedScheme: 'ही योजना निवडा',
    },
    documents: {
      pageTitle: 'कागदपत्रे अपलोड करा',
      pageSubtitle: 'प्रत्येक आवश्यक कागदपत्राची स्पष्ट प्रत (PDF, JPG किंवा PNG, कमाल 5 MB) अपलोड करा.',
      privacyWarning: 'डेमो गोपनीयता सूचना: फायली फक्त तुमच्या ब्राउझरमध्ये लोकल राहतात. कृपया खरे आधार किंवा बँक तपशील अपलोड करू नका.',
      checklistTitle: 'कागदपत्र पूर्णता स्थिती',
      completionLabel: 'पूर्ण',
      uploadedCount: '4 पैकी {count} कागदपत्रे अपलोड',
      pendingLabel: 'प्रलंबित',
      uploadedLabel: 'अपलोड पूर्ण',
      uploadingLabel: 'लोकल तपासणी सुरू आहे...',
      dragPrompt: 'फाईल येथे ड्रॅग करा किंवा डिव्हाइसमधून निवडा',
      browseBtn: 'फाईल निवडा',
      sampleBtn: 'नमुना फाईल वापरा',
      loadAllSamplesBtn: 'सर्व 4 नमुना डेमो कागदपत्रे भरा',
      replaceBtn: 'बदला',
      removeBtn: 'काढून टाका',
      formatsHint: 'PDF, JPG, PNG · कमाल 5 MB',
      invalidFormatError: 'अमान्य फाईल प्रकार. कृपया फक्त PDF, JPG किंवा PNG फाईल निवडा.',
      fileTooLargeError: 'फाईलचा आकार 5 MB पेक्षा जास्त आहे. कृपया लहान फाईल निवडा.',
      missingDocsWarning: 'पुढे जाण्यापूर्वी कृपया सर्व 4 कागदपत्रे अपलोड करा (किंवा "नमुना फाईल वापरा" क्लिक करा).',
      proceedToReview: 'पडताळणी आणि सबमिटकडे जा',
      uploadSuccessToast: 'कागदपत्र यशस्वीरित्या जोडले गेले',
      items: {
        aadhaar: {
          title: 'आधार कार्ड (केवळ नमुना / डेमो)',
          instructionHiEn: 'ओळखपत्रासाठी स्पष्ट नमुना प्रत अपलोड करा (Aadhaar Card — Demo only).',
          simpleInstruction: 'आधार कार्डची स्पष्ट फोटो किंवा पीडीएफ (फक्त डेमो).',
          acceptedNote: 'नाव आणि संदर्भ क्रमांक स्पष्ट दिसावा.',
        },
        passbook: {
          title: 'बँक पासबुक (पहिले पान)',
          instructionHiEn: 'खाते क्रमांक आणि IFSC कोड असलेले पहिले पान अपलोड करा (Bank Passbook).',
          simpleInstruction: 'पासबुकच्या पहिल्या पानाचा स्पष्ट फोटो ज्यात खाते नंबर दिसेल.',
          acceptedNote: 'डीबीटी लाभासाठी बँक खाते आधारशी संलग्न असावे.',
        },
        landRecord: {
          title: 'जमीन मालकी कागदपत्र (7/12 उतारा)',
          instructionHiEn: 'शेतीजमीन मालकीचा पुरावा अपलोड करा (Land Ownership Document).',
          simpleInstruction: 'तुमच्या शेताचा ताजा 7/12 उतारा.',
          acceptedNote: 'ताजा सातबारा (7/12) उतारा किंवा खाते उतारा.',
        },
        photo: {
          title: 'पासपोर्ट आकाराचा फोटो',
          instructionHiEn: 'अर्जदाराचा अलीकडील स्पष्ट रंगीत फोटो अपलोड करा (Passport Photo).',
          simpleInstruction: 'तुमचा अलीकडील सरळ व स्पष्ट फोटो.',
          acceptedNote: 'फिकट पार्श्वभूमी असलेला स्पष्ट फोटो.',
        },
      },
    },
    review: {
      pageTitle: 'अर्ज पडताळणी व सबमिशन',
      pageSubtitle: 'सबमिट करण्यापूर्वी तुमची माहिती, निवडलेली योजना आणि अपलोड केलेली कागदपत्रे तपासा.',
      simulationBanner: 'सिम्युलेटेड अर्ज सूचना: हा फक्त हॅकॅथॉन डेमो अर्ज आहे. सबमिट केल्यावर केवळ डेमो संदर्भ क्रमांक तयार होतो — कोणत्याही शासकीय विभागाकडे पाठवला जात नाही.',
      applicantSectionTitle: 'अर्जदाराची माहिती',
      editInfoBtn: 'माहिती बदला',
      fields: {
        name: 'पूर्ण नाव',
        location: 'जिल्हा / राज्य',
        village: 'गाव / तालुका',
        phone: 'संपर्क क्रमांक (नमुना)',
        preferredLanguage: 'पसंतीची भाषा',
        selectedScheme: 'निवडलेली योजना',
      },
      validationError: 'कृपया अर्जदाराचे नाव आणि ठिकाण भरा.',
      docsSectionTitle: 'कागदपत्रांची यादी',
      editDocsBtn: 'कागदपत्रे बदला',
      missingDocAlert: 'काही कागदपत्रे अजून अपलोड केलेली नाहीत. कागदपत्रे टप्प्यावर जाऊन ती जोडा.',
      consentText: 'मला समजते की हा फक्त एक नमुना (डेमो) अर्ज आहे आणि हा अधिकृत सरकारी अर्ज नाही.',
      consentError: 'कृपया अर्ज सबमिट करण्यापूर्वी संमती बॉक्सवर टिक करा.',
      submitBtn: 'डेमो अर्ज सबमिट करा',
      successTitle: 'डेमो अर्ज यशस्वीरित्या सबमिट झाला!',
      successSubtitle: 'तुमचा नमुना अर्ज जतन झाला आहे. खालील संदर्भ क्रमांकाचा वापर करून स्थिती पहा.',
      refNumberLabel: 'डेमो अर्ज संदर्भ क्रमांक',
      submittedOnLabel: 'सबमिट तारीख',
      trackStatusBtn: 'अर्जाची स्थिती पहा',
      downloadAckBtn: 'डेमो पोचपावती डाउनलोड करा',
      returnHomeBtn: 'मुख्यपृष्ठावर जा',
      submittedToast: 'डेमो अर्ज नोंदवला गेला',
    },
    tracker: {
      pageTitle: 'अर्ज स्थिती डॅशबोर्ड',
      pageSubtitle: 'तुमच्या डेमो अर्जाचा संदर्भ क्रमांक, तपासणी टप्पे आणि पुढील कृती सोप्या भाषेत पहा.',
      noAppTitle: 'सध्या कोणताही सक्रिय डेमो अर्ज नाही',
      noAppDesc: 'ट्रॅकर पाहण्यासाठी कृपया आधी योजना निवडा, पात्रता तपासा आणि डेमो अर्ज सबमिट करा.',
      startApplicationBtn: 'नवीन डेमो अर्ज सुरू करा',
      refLabel: 'संदर्भ क्रमांक',
      copyRefBtn: 'कॉपी करा',
      copiedLabel: 'कॉपी झाले',
      copiedToast: 'संदर्भ क्रमांक कॉपी केला गेला',
      schemeLabel: 'योजना',
      submittedDateLabel: 'अर्ज दिनांक',
      docStatusLabel: 'कागदपत्र पडताळणी',
      docVerifiedCount: '4 पैकी {count} जोडलेली',
      currentStatusLabel: 'सद्यस्थिती',
      estTimeLabel: 'अंदाजे कालावधी (नमुना)',
      timelineTitle: 'अर्ज प्रगती टाइमलाइन',
      celebrationBanner: 'यशस्वी! तुमचा डेमो अर्ज मंजूर झाला आहे (केवळ नमुना सादरीकरण).',
      stages: {
        submitted: {
          title: 'अर्ज सबमिट झाला',
          subtitle: 'डेमो अर्ज संदर्भ क्रमांकासह नोंदवला गेला.',
        },
        verification: {
          title: 'कागदपत्र पडताळणी',
          subtitle: '7/12 उतारा आणि बँक खाते तपासणी सुरू.',
        },
        decision: {
          title: 'अंतिम निर्णय व पुढील पाऊल',
          subtitle: 'मंजुरी किंवा आवश्यक सुधारणेची स्पष्ट माहिती.',
        },
      },
      demoSimulatorTitle: 'डेमो स्थिती सिम्युलेटर (सादरीकरणासाठी)',
      demoSimulatorDesc: 'प्रत्येक टप्प्यावर नागरिकाला कशी स्पष्ट माहिती मिळते हे पाहण्यासाठी नमुना स्थिती निवडा:',
      statuses: {
        submitted: {
          label: 'सबमिट (Submitted)',
          meaning: 'तुमचा नमुना अर्ज प्राप्त झाला असून प्राथमिक तपासणीच्या प्रतीक्षेत आहे.',
          nextAction: 'सध्या कोणत्याही कृतीची गरज नाही. पोचपावती जपून ठेवा.',
        },
        under_verification: {
          label: 'कागदपत्र पडताळणी सुरू',
          meaning: 'तुमचे जमीन मालकी कागदपत्र आणि बँक खाते तपशील तपासले जात आहेत.',
          nextAction: 'तुमचे बँक खाते आधार डीबीटीशी जोडलेले असल्याची खात्री करा.',
        },
        approved: {
          label: 'मंजूर (Approved)',
          meaning: 'तुमची पात्रता आणि कागदपत्रे नमुना अटींनुसार मंजूर झाली आहेत (नमुना).',
          nextAction: 'पुढील हप्त्याच्या संदेशासाठी प्रतीक्षा करा.',
        },
        additional_info: {
          label: 'अतिरिक्त माहिती आवश्यक',
          meaning: 'अपलोड केलेला सातबारा (7/12) उतारा अस्पष्ट आहे. कृपया स्पष्ट प्रत पुन्हा जोडा.',
          nextAction: 'कागदपत्रे टप्प्यावर जाऊन स्पष्ट प्रत अपलोड करा.',
        },
        rejected: {
          label: 'नाकारले (Rejected)',
          meaning: 'नमुना पात्रता अटी किंवा कागदपत्र पडताळणी पूर्ण होऊ शकली नाही.',
          nextAction: 'कृपया पात्रता निकष तपासा किंवा सहायता केंद्राशी संपर्क साधा.',
        },
      },
      actions: {
        viewDetails: 'अर्जाचा तपशील पहा',
        downloadAck: 'डेमो पोचपावती डाउनलोड करा',
        contactSupport: 'मदत केंद्राशी संपर्क',
        returnHome: 'मुख्यपृष्ठावर जा',
        startNewDemo: 'नवीन डेमो सुरू करा',
      },
      detailsModalTitle: 'संपूर्ण डेमो अर्ज तपशील',
      supportModalTitle: 'नागरिक मदत केंद्र (डेमो)',
      supportModalDesc: 'फॉर्म भरताना किंवा कागदपत्रांबाबत मदतीसाठी तुम्ही तुमच्या भाषेत संपर्क साधू शकता.',
      supportHelpline: 'डेमो टोल-फ्री हेल्पलाइन: 1800-000-0100 (केवळ नमुना)',
      supportHours: 'सोमवार–शनिवार · सकाळी 8:00 – रात्री 8:00',
      supportCscNote: 'जवळच्या ग्रामपंचायत किंवा आपले सरकार सेवा केंद्रात (CSC) मदत उपलब्ध आहे.',
      supportCallbackPlaceholder: 'तुमचा प्रश्न लिहा (उदा. 7/12 अपलोड करताना अडचण)',
      supportCallbackBtn: 'मदत विनंती पाठवा (डेमो)',
      supportCallbackSuccess: 'तुमची डेमो मदत विनंती नोंदवली गेली आहे.',
    },
    assistant: {
      buttonLabel: 'मदत गाइड',
      panelTitle: 'जनसहायक डिजिटल गाइड',
      panelSubtitle: 'तुमच्या भाषेत सोपे मार्गदर्शन (डेमो सहाय्यक)',
      screenTips: {
        welcome: 'येथून तुमची भाषा (हिंदी, English, मराठी) निवडा आणि "माझी योजना शोधा" बटण दाबा.',
        schemes: 'श्रेणीनुसार योजना पहा, एक योजना निवडा आणि 4 प्रश्नांची पात्रता तपासणी सुरू करा.',
        eligibility: 'एका वेळी फक्त एका सोप्या प्रश्नाचे उत्तर द्या. शेवटी तुम्हाला योग्य योजनेची शिफारस मिळेल.',
        documents: 'सर्व कागदपत्रे तुमच्या ब्राउझरमध्ये सुरक्षित राहतात. त्वरित चाचणीसाठी "नमुना फाईल" वापरा.',
        review: 'माहिती तपासा, संमती बॉक्सवर टिक करा आणि डेमो संदर्भ क्रमांक मिळवा.',
        tracker: 'खालील 5 स्थिती बटणांवर क्लिक करून अर्जाचे सर्व टप्पे तपासा.',
        'case-study': 'ही केस स्टडी जनसहायकची UX रचना आणि सुलभता निर्णय स्पष्ट करते.',
      },
      faqTitle: 'नेहमीचे प्रश्न',
      faqs: [
        {
          q: 'हे अधिकृत सरकारी पोर्टल आहे का?',
          a: 'नाही. हा हॅकॅथॉनसाठी बनवलेला नमुना डेमो आहे. कोणताही डेटा सरकारी सर्व्हरवर पाठवला जात नाही.',
        },
        {
          q: 'माझी कागदपत्रे कुठेही अपलोड होतात का?',
          a: 'नाही. सर्व तपासणी फक्त तुमच्या फोन किंवा संगणकाच्या ब्राउझरमध्ये लोकल होते.',
        },
        {
          q: 'सोपी भाषा मोडचा उपयोग काय?',
          a: 'तो सर्व प्रश्न आणि सूचना अगदी लहान आणि सोप्या शब्दांत दाखवतो.',
        },
      ],
    },
    caseStudy: {
      kicker: 'UX व उत्पादन केस स्टडी · हॅकॅथॉन सादरीकरण',
      title: 'JANSAHAYAK: प्रत्येक नागरिकाच्या भाषेत सोप्या सरकारी सेवा',
      subtitle: 'ग्रामीण व शहरी भारतातील पहिल्यांदाच स्मार्टफोन वापरणाऱ्या नागरिकांसाठी बहुभाषी पात्रता तपासणी, कागदपत्र अपलोड आणि अर्ज ट्रॅकिंगचा सुलभ प्रवास.',
      backToApp: 'अ‍ॅपवर परत जा',
      sections: [
        {
          number: '01',
          heading: 'समस्या (The Problem)',
          summary: 'अवघड, लांब आणि मुख्यतः इंग्रजी भाषेतील फॉर्ममुळे लाखो पात्र नागरिक सरकारी योजनांचे अर्ज अर्धवट सोडतात.',
          points: [
            'योजनांचे नियम क्लिष्ट भाषेत असल्याने सामान्य नागरिकांना आपण पात्र आहोत की नाही हे समजत नाही.',
            'इंग्रजी पोर्टलमुळे मध्यस्थांवर अवलंबित्व वाढते आणि चुकीची कागदपत्रे अपलोड होतात.',
            'अर्ज केल्यानंतर पुढे काय झाले याची स्पष्ट माहिती न मिळाल्याने नागरिक त्रस्त होतात.',
          ],
        },
        {
          number: '02',
          heading: 'लक्षित वापरकर्ते (Target Users)',
          summary: 'ग्रामीण व निमशहरी नागरिक, शेतकरी कुटुंबे आणि मर्यादित इंग्रजी ज्ञान असलेले स्मार्टफोन वापरकर्ते.',
          points: [
            'मुख्य उदाहरण: राहुल पाटील (पुणे, महाराष्ट्र) — मराठी/हिंदी भाषिक शेतकरी.',
            'आरोग्य, घरकुल आणि पीक विमा सहाय्याची गरज असलेली कमी उत्पन्न गटातील कुटुंबे.',
            'मोठे बटण, स्पष्ट सूचना आणि आत्मविश्वास देणारा अनुभव शोधणारे नवीन वापरकर्ते.',
          ],
        },
        {
          number: '03',
          heading: 'डिझाइन दृष्टिकोन (Design Approach)',
          summary: 'सुटसुटीत मोबाइल-प्रथम प्रवास जो गुंतागुंत कमी करून एका वेळी एक पाऊल पुढे नेतो.',
          points: [
            'पहिल्याच स्क्रीनवर भाषा निवड व सोपी भाषा मोड — संपूर्ण इंटरफेस त्वरित बदलतो.',
            'एका वेळी एक होय/नाही प्रश्न आणि जनसहायक गाइडमुळे गोंधळ टळतो.',
            '360px–430px फोनवर अंगठ्याच्या आवाक्यात (Thumb-Zone) बटणे, आणि डेस्कटॉपवर स्वच्छ मांडणी.',
          ],
        },
        {
          number: '04',
          heading: 'मुख्य डिझाइन निर्णय (Key Design Decisions)',
          summary: 'विश्वसनीय भारतीय डिजिटल पब्लिक इन्फ्रास्ट्रक्चर (DPI) सारखी स्वच्छ आणि शांत रचना.',
          points: [
            'रंगसंगती: मिडनाइट नेव्ही (#10233F), रॉयल ब्लू (#2457D6), केशरी (#FF9933), सॉफ्ट क्रीम (#FAF9F6) आणि हिरवा (#159B62).',
            'स्मार्ट योजना जुळणी: उत्तरांवर आधारित वैयक्तिकृत योजना शिफारस.',
            'स्पष्ट डेमो सूचना: हा अधिकृत सरकारी अर्ज नसून केवळ नमुना आहे हे सर्वत्र स्पष्ट केले आहे.',
          ],
        },
        {
          number: '05',
          heading: 'सुलभता आणि बहुभाषी वैशिष्ट्ये (Accessibility & Multilingual)',
          summary: 'दिवसाच्या उजेडात वाचता येणारे फॉन्ट, स्पष्ट कंट्रास्ट आणि चिन्हांसह स्थिती दर्शक.',
          points: [
            'Noto Sans Devanagari फॉन्टमुळे मराठी आणि हिंदी अक्षरे अत्यंत सुवाच्य दिसतात.',
            'WCAG AA कंट्रास्ट आणि किमान 44px–56px स्पर्श क्षेत्र (Touch Targets).',
            'ब्राउझर रिफ्रेश झाल्यासही डेमो प्रगती localStorage मध्ये सुरक्षित राहते.',
          ],
        },
        {
          number: '06',
          heading: 'आव्हानाचे निराकरण (How It Solves the Challenge)',
          summary: 'पात्रता, कागदपत्रे, पडताळणी आणि ट्रॅकिंग एकाच सोप्या साखळीत जोडले आहेत.',
          points: [
            'अर्जापूर्वीच अटी आणि कागदपत्रांची तपासणी होत असल्याने अर्ज नाकारले जाण्याचे प्रमाण कमी होते.',
            'डाउनलोड करण्यायोग्य डेमो पावती आणि अ‍ॅनिमेटेड 3-टप्प्यांचा ट्रॅकर नागरिकांना मानसिक शांतता देतो.',
            'सर्व 5 संभाव्य स्थिती (सबमिट, पडताळणी, मंजूर, माहिती हवी, नाकारले) स्पष्ट मार्गदर्शनासह दाखवल्या आहेत.',
          ],
        },
      ],
    },
  },
};
