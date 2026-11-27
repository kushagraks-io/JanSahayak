import { Scheme } from '../types/app';

export const SCHEMES: Scheme[] = [
  {
    id: 'pm-kisan',
    category: 'agriculture',
    featured: true,
    code: 'PM-KISAN',
    title: {
      hi: 'पीएम-किसान सम्मान निधि',
      en: 'PM-KISAN Samman Nidhi',
      mr: 'पीएम-किसान सन्मान निधी',
    },
    department: {
      hi: 'कृषि एवं किसान कल्याण (उदाहरण योजना)',
      en: 'Agriculture & Farmers Welfare (Demo Scheme)',
      mr: 'कृषी व शेतकरी कल्याण (नमुना योजना)',
    },
    benefitHighlight: {
      hi: '₹6,000 प्रति वर्ष सीधे बैंक खाते में',
      en: '₹6,000 per year directly to bank account',
      mr: '₹6,000 प्रति वर्ष थेट बँक खात्यात',
    },
    description: {
      hi: 'छोटे और सीमांत किसान परिवारों को खेती की ज़रूरतों के लिए तीन समान किस्तों (₹2,000 प्रत्येक) में वार्षिक आर्थिक सहायता।',
      en: 'Annual income support of ₹6,000 in three equal installments of ₹2,000 to support agricultural input needs of eligible farmer families.',
      mr: 'पात्र शेतकरी कुटुंबांना शेती खर्चासाठी तीन समान हप्त्यांत (प्रत्येकी ₹2,000) वार्षिक ₹6,000 आर्थिक मदत.',
    },
    simpleSummary: {
      hi: 'हर 4 महीने में ₹2,000 (साल में ₹6,000) सीधे किसान के बैंक खाते में।',
      en: 'Get ₹2,000 every 4 months (₹6,000/year) directly in your bank account.',
      mr: 'दर 4 महिन्यांनी ₹2,000 (वर्षाकाठी ₹6,000) थेट शेतकऱ्याच्या खात्यात.',
    },
    benefits: {
      hi: [
        '₹6,000 वार्षिक सहायता तीन किस्तों में',
        'आधार से जुड़े बैंक खाते में सीधा डीबीटी ट्रांसफर',
        'बीज, खाद और कृषि सामग्री खरीदने में मदद',
      ],
      en: [
        '₹6,000 yearly support in 3 installments of ₹2,000',
        'Direct Benefit Transfer (DBT) to Aadhaar-linked bank account',
        'Supports seasonal seeds, fertilizer, and farm input costs',
      ],
      mr: [
        'तीन हप्त्यांत वार्षिक ₹6,000 आर्थिक मदत',
        'आधार-लिंक्ड बँक खात्यात थेट डीबीटी हस्तांतरण',
        'बियाणे, खते आणि शेतीच्या खर्चासाठी उपयुक्त',
      ],
    },
    requirements: {
      hi: [
        'आवेदक भारतीय नागरिक होना चाहिए',
        'पात्र किसान परिवार से संबंधित होना चाहिए',
        'खेती योग्य कृषि भूमि का स्वामित्व होना चाहिए',
        'अयोग्य श्रेणी के सरकारी लाभ/पेंशन प्राप्त न हों',
      ],
      en: [
        'Applicant must be an Indian citizen',
        'Must belong to an eligible landholding farmer household',
        'Must hold cultivable agricultural land records',
        'Must not fall under exclusion criteria (e.g. income tax payer / institutional landholder)',
      ],
      mr: [
        'अर्जदार भारतीय नागरिक असावा',
        'पात्र शेतकरी कुटुंबातील असावा',
        'लागवडीयोग्य शेतजमिनीची मालकी असावी',
        'अपवर्जन निकषांखालील इतर शासकीय लाभ/पेन्शन घेणारे नसावेत',
      ],
    },
    estimatedTime: {
      hi: '15–21 कार्य दिवस (उदाहरण समय)',
      en: '15–21 working days (illustrative)',
      mr: '15–21 कामकाजाचे दिवस (नमुना कालावधी)',
    },
  },
  {
    id: 'pmfby',
    category: 'agriculture',
    code: 'PMFBY',
    title: {
      hi: 'प्रधानमंत्री फसल बीमा योजना',
      en: 'PM Fasal Bima Yojana',
      mr: 'प्रधानमंत्री पीक विमा योजना',
    },
    department: {
      hi: 'फसल सुरक्षा एवं बीमा (उदाहरण)',
      en: 'Crop Insurance & Risk Cover (Sample)',
      mr: 'पीक संरक्षण व विमा (नमुना)',
    },
    benefitHighlight: {
      hi: 'प्राकृतिक आपदा से फसल नुकसान पर बीमा सुरक्षा',
      en: 'Crop loss protection against natural calamities',
      mr: 'नैसर्गिक आपत्तीमुळे पीक नुकसानीस विमा संरक्षण',
    },
    description: {
      hi: 'सूखा, बाढ़, ओलावृष्टि और कीटों से होने वाले फसल नुकसान से किसानों को किफायती प्रीमियम पर सुरक्षा।',
      en: 'Affordable crop insurance protecting farmers against yield losses from drought, flood, hailstorm, and unseasonal rain.',
      mr: 'दुष्काळ, पूर, गारपीट आणि अवकाळी पावसामुळे होणाऱ्या पीक नुकसानीपासून शेतकऱ्यांना कमी प्रीमियमवर संरक्षण.',
    },
    simpleSummary: {
      hi: 'बारिश, सूखे या ओलों से फसल खराब होने पर बीमा सहायता।',
      en: 'Insurance payout if rain, drought, or hail damages your crops.',
      mr: 'पाऊस, दुष्काळ किंवा गारपिटीने पिकाचे नुकसान झाल्यास विमा संरक्षण.',
    },
    benefits: {
      hi: [
        'खरीफ फसलों के लिए केवल 2% और रबी के लिए 1.5% प्रीमियम',
        'बुवाई से कटाई के बाद तक सुरक्षा कवच',
        'सीधे बैंक खाते में दावा निपटान',
      ],
      en: [
        'Low farmer premium share (2% Kharif, 1.5% Rabi)',
        'Covers pre-sowing to post-harvest weather risks',
        'Direct claim settlement to bank account',
      ],
      mr: [
        'खरीप पिकांसाठी 2% आणि रब्बीसाठी 1.5% प्रीमियम',
        'पेरणीपासून कापणीपर्यंत हवामान जोखमीपासून संरक्षण',
        'थेट बँक खात्यात नुकसानभरपाई जमा',
      ],
    },
    requirements: {
      hi: [
        'भारतीय नागरिक और अधिसूचित क्षेत्र में खेती',
        'कृषि भूमि या बटाईदार प्रमाण पत्र',
        'सक्रिय बैंक खाता और बुवाई विवरण',
      ],
      en: [
        'Indian citizen cultivating notified crops',
        'Land ownership or valid tenant farmer record',
        'Active bank account and seasonal sowing details',
      ],
      mr: [
        'भारतीय नागरिक आणि अधिसूचित क्षेत्रात शेती',
        'जमीन मालकी किंवा वैध कुळ हक्क नोंद',
        'सक्रिय बँक खाते व पेरणी तपशील',
      ],
    },
    estimatedTime: {
      hi: '20–30 कार्य दिवस (उदाहरण समय)',
      en: '20–30 working days (illustrative)',
      mr: '20–30 कामकाजाचे दिवस (नमुना कालावधी)',
    },
  },
  {
    id: 'ayushman',
    category: 'health',
    code: 'PM-JAY',
    title: {
      hi: 'आयुष्मान भारत (PM-JAY)',
      en: 'Ayushman Bharat (PM-JAY)',
      mr: 'आयुष्मान भारत (PM-JAY)',
    },
    department: {
      hi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण (उदाहरण)',
      en: 'Public Health Assurance (Sample)',
      mr: 'राष्ट्रीय आरोग्य प्राधिकरण (नमुना)',
    },
    benefitHighlight: {
      hi: '₹5 लाख प्रति परिवार प्रति वर्ष कैशलेस उपचार',
      en: '₹5 Lakh cashless hospital cover per family/year',
      mr: 'प्रति कुटुंब प्रति वर्ष ₹5 लाख कॅशलेस उपचार',
    },
    description: {
      hi: 'सूचीबद्ध सरकारी और निजी अस्पतालों में गंभीर बीमारियों के इलाज के लिए कैशलेस स्वास्थ्य सुरक्षा।',
      en: 'Cashless secondary and tertiary hospitalization coverage across empanelled public and private hospitals.',
      mr: 'नोंदणीकृत सरकारी व खाजगी रुग्णालयांत गंभीर आजारांच्या उपचारासाठी मोफत कॅशलेस आरोग्य कवच.',
    },
    simpleSummary: {
      hi: 'पूरे परिवार के लिए साल में ₹5 लाख तक का मुफ्त अस्पताल इलाज।',
      en: 'Up to ₹5 Lakh/year free hospital treatment for the whole family.',
      mr: 'संपूर्ण कुटुंबासाठी वर्षाला ₹5 लाखांपर्यंत मोफत रुग्णालय उपचार.',
    },
    benefits: {
      hi: [
        'प्रति वर्ष ₹5 लाख तक का निःशुल्क अस्पताल उपचार',
        'दवाइयां, जांच और भर्ती खर्च शामिल',
        'देश भर में पोर्टेबिलिटी की सुविधा',
      ],
      en: [
        'Up to ₹5 Lakh annual hospitalization coverage',
        'Includes diagnostics, medicines, and follow-up care',
        'Portable across empanelled hospitals nationwide',
      ],
      mr: [
        'दरवर्षी ₹5 लाखांपर्यंत मोफत रुग्णालय उपचार',
        'औषधे, तपासण्या आणि शस्त्रक्रिया खर्च समाविष्ट',
        'देशभरातील संलग्न रुग्णालयांत सेवा उपलब्ध',
      ],
    },
    requirements: {
      hi: [
        'भारतीय नागरिक और पात्र परिवार सूची में नाम',
        'राशन कार्ड या आधार पहचान सत्यापन',
      ],
      en: [
        'Indian citizen listed under eligible household criteria',
        'Valid identity and family linkage verification',
      ],
      mr: [
        'भारतीय नागरिक आणि पात्र कुटुंब यादीत नाव',
        'रेशन कार्ड किंवा आधार ओळख पडताळणी',
      ],
    },
    estimatedTime: {
      hi: '10–14 कार्य दिवस (उदाहरण समय)',
      en: '10–14 working days (illustrative)',
      mr: '10–14 कामकाजाचे दिवस (नमुना कालावधी)',
    },
  },
  {
    id: 'pmay-g',
    category: 'housing',
    code: 'PMAY-G',
    title: {
      hi: 'प्रधानमंत्री आवास योजना (ग्रामीण)',
      en: 'PM Awas Yojana (Gramin)',
      mr: 'प्रधानमंत्री आवास योजना (ग्रामीण)',
    },
    department: {
      hi: 'ग्रामीण विकास (उदाहरण)',
      en: 'Rural Housing Mission (Sample)',
      mr: 'ग्रामीण विकास (नमुना)',
    },
    benefitHighlight: {
      hi: 'पक्के घर के निर्माण के लिए आर्थिक सहायता',
      en: 'Financial grant for building a pucca rural home',
      mr: 'पक्के घर बांधकामासाठी आर्थिक अनुदान',
    },
    description: {
      hi: 'बेघर या कच्चे मकान में रहने वाले ग्रामीण परिवारों को बुनियादी सुविधाओं के साथ पक्का घर बनाने के लिए सहायता।',
      en: 'Housing assistance for rural households living in kutcha or dilapidated houses to construct a durable home with basic amenities.',
      mr: 'बेघर किंवा कच्च्या घरात राहणाऱ्या ग्रामीण कुटुंबांना मूलभूत सुविधांसह पक्के घर बांधण्यासाठी अर्थसहाय्य.',
    },
    simpleSummary: {
      hi: 'गांव में पक्का घर बनाने के लिए सीधे बैंक खाते में सरकारी सहायता।',
      en: 'Direct financial support to build a durable home in rural areas.',
      mr: 'गावात पक्के घर बांधण्यासाठी थेट खात्यात सरकारी मदत.',
    },
    benefits: {
      hi: [
        'किस्तों में सीधे बैंक खाते में निर्माण अनुदान',
        'शौचालय, बिजली और स्वच्छ रसोई से जुड़ाव',
        'मनरेगा के तहत 90 दिन का रोजगार सहायता',
      ],
      en: [
        'Stage-wise construction grant via DBT',
        'Convergence with sanitation, electricity, and clean fuel',
        '90 days of unskilled wage support under MGNREGA',
      ],
      mr: [
        'बांधकामाच्या टप्प्यानुसार थेट खात्यात अनुदान',
        'शौचालय, वीज आणि स्वच्छ इंधन सुविधांचा लाभ',
        'मनरेगा अंतर्गत 90 दिवसांचे रोजगार सहाय्य',
      ],
    },
    requirements: {
      hi: [
        'भारतीय नागरिक और ग्रामीण निवास',
        'पास में पहले से पक्का मकान न होना',
      ],
      en: [
        'Indian citizen residing in rural area',
        'Household must not own an existing pucca house',
      ],
      mr: [
        'भारतीय नागरिक आणि ग्रामीण रहिवासी',
        'कुटुंबाच्या नावे आधीपासून पक्के घर नसावे',
      ],
    },
    estimatedTime: {
      hi: '21–30 कार्य दिवस (उदाहरण समय)',
      en: '21–30 working days (illustrative)',
      mr: '21–30 कामकाजाचे दिवस (नमुना कालावधी)',
    },
  },
];
