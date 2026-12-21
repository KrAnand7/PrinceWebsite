export interface SocietyInfo {
  nameEn: string;
  nameMr: string;
  shortNameEn: string;
  shortNameMr: string;
  regNo: string;
  establishedYear: number;
  taglineEn: string;
  taglineMr: string;
  quoteEn: string;
  quoteMr: string;
  loanHighlightEn: string;
  loanHighlightMr: string;
  email: string;
  whatsapp: string;
  phones: string[];
  phonesDisplay: string;
  addressEn: string;
  addressMr: string;
}

export const SOCIETY_INFO: SocietyInfo = {
  nameEn: 'Shivshahi Sahakari Patpedhi Maryadit, Mumbai',
  nameMr: 'शिवशाही सहकारी पतपेढी मर्यादित, मुंबई',
  shortNameEn: 'Shivshahi Sahakari Patpedhi',
  shortNameMr: 'शिवशाही सहकारी पतपेढी',
  regNo: 'BOM/WP/RSR/CR/123/1991',
  establishedYear: 1991,
  taglineEn: 'Smart People Smart Bank',
  taglineMr: 'स्मार्ट पीपल स्मार्ट बँक',
  quoteEn: 'Life is like riding a bicycle. To keep your balance, you must keep moving.',
  quoteMr: 'आयुष्य सायकल चालवण्यासारखे आहे; तुमचा समतोल राखण्यासाठी तुम्हाला सतत पुढे चालत राहावे लागते.',
  loanHighlightEn: 'All Types of Loan Available & Gold Loan',
  loanHighlightMr: 'सर्व प्रकारची कर्जे आणि सोने तारण कर्ज उपलब्ध',
  // NOTE: Brochure prints "shivshahipatpedhi@gamil.com" — confirm whether it should be gmail.com or gamil.com
  email: 'shivshahipatpedhi@gmail.com',
  whatsapp: '8779970185',
  phones: ['8779970185', '9594691208', '9324548149', '8591723507'],
  phonesDisplay: '8779970185 / 9594691208 / 9324548149 / 8591723507',
  addressEn: 'Mumbai, Maharashtra (Exact office address to be updated)',
  addressMr: 'मुंबई, महाराष्ट्र (संपूर्ण कार्यालयाचा पत्ता लवकरच अद्ययावत केला जाईल)',
};

export interface Director {
  id: string;
  nameEn: string;
  nameMr: string;
  designationEn: string;
  designationMr: string;
  image: string;
}

export interface Branch {
  slug: string;
  nameEn: string;
  nameMr: string;
  division: 'head_office' | 'mumbai' | 'navi_mumbai' | 'pune_rural' | 'pune_urban';
  addressEn: string;
  addressMr: string;
  phone: string;
  email: string;
}

export interface AnnualReport {
  year: string;
  titleEn: string;
  titleMr: string;
  fileSize: string;
  pdfUrl: string;
}

export interface DigitalService {
  id: string;
  titleEn: string;
  titleMr: string;
  descEn: string;
  descMr: string;
  icon: string;
}

export interface SchemeRateMatrix {
  headersEn: string[];
  headersMr: string[];
  rows: string[][];
  noteEn?: string;
  noteMr?: string;
}

export interface DepositScheme {
  slug: string;
  titleEn: string;
  titleMr: string;
  interestRate: string;
  minAmount: string;
  tenure: string;
  loanFacility: string;
  featuresEn: string[];
  featuresMr: string[];
  rateMatrix?: SchemeRateMatrix;
  image?: string;
}

export interface LoanScheme {
  slug: string;
  titleEn: string;
  titleMr: string;
  interestRate: string;
  maxAmount: string;
  tenure: string;
  category: 'gold' | 'personal' | 'vehicle' | 'business' | 'home';
  eligibilityEn: string[];
  eligibilityMr: string[];
  documentsEn: string[];
  documentsMr: string[];
  featuresEn: string[];
  featuresMr: string[];
  image?: string;
}

// Brochure Deposit Rate Matrices (verified from Shivshahi Sahakari Patpedhi brochure)
export const LAKHPATI_MATRIX: SchemeRateMatrix = {
  headersEn: ['Per Month (₹)', 'Tenure', 'Lakhpati Maturity (₹)'],
  headersMr: ['दरमहा हप्ता (₹)', 'मुदत', 'लखपती परतावा (₹)'],
  rows: [
    ['₹7,990', '01 Year', '₹1,00,000'],
    ['₹3,810', '02 Years', '₹1,00,000'],
    ['₹2,400', '03 Years', '₹1,00,000'],
    ['₹1,730', '04 Years', '₹1,00,000'],
    ['₹1,300', '05 Years', '₹1,00,000'],
    ['₹1,000', '06 Years', '₹1,00,000'],
  ],
};

export const DDS_MATRIX: SchemeRateMatrix = {
  headersEn: ['Per Day (₹)', '180 Days @ 4% P.Y.', '365 Days @ 8% P.Y.', '730 Days @ 9.5% P.Y.', '1095 Days @ 10.5% P.Y.'],
  headersMr: ['दररोज (₹)', '१८० दिवस @ ४%', '३६५ दिवस @ ८%', '७३० दिवस @ ९.५%', '१०९५ दिवस @ १०.५%'],
  rows: [
    ['₹50', '₹9,090', '₹18,999', '₹40,188', '₹64,317'],
    ['₹100', '₹18,180', '₹37,999', '₹80,375', '₹1,28,635'],
    ['₹200', '₹36,359', '₹75,998', '₹1,60,751', '₹2,57,270'],
    ['₹300', '₹54,539', '₹1,13,996', '₹2,41,126', '₹3,85,905'],
    ['₹400', '₹72,719', '₹1,51,995', '₹3,21,501', '₹5,14,539'],
    ['₹500', '₹90,898', '₹1,89,994', '₹4,01,876', '₹6,43,174'],
  ],
};

export const MDS_MATRIX: SchemeRateMatrix = {
  headersEn: ['Per Month (₹)', '1 Year @ 8% P.Y.', '2 Year @ 9% P.Y.', '3 Year @ 10% P.Y.', '4 Year @ 11%', '5 Year @ 12%'],
  headersMr: ['दरमहा (₹)', '१ वर्ष @ ८%', '२ वर्षे @ ९%', '३ वर्षे @ १०%', '४ वर्षे @ ११%', '५ वर्षे @ १२%'],
  rows: [
    ['₹500', '₹6,266', '₹13,192', '₹21,065', '₹30,253', '₹41,243'],
    ['₹1,000', '₹12,533', '₹26,385', '₹42,130', '₹60,506', '₹82,486'],
    ['₹2,500', '₹31,332', '₹65,962', '₹1,05,325', '₹1,51,264', '₹2,06,216'],
    ['₹5,000', '₹62,665', '₹1,31,924', '₹2,10,650', '₹3,02,529', '₹4,12,432'],
    ['₹10,000', '₹1,25,329', '₹2,63,849', '₹4,21,300', '₹6,05,057', '₹8,24,864'],
  ],
};

export const MIS_MATRIX: SchemeRateMatrix = {
  headersEn: ['Amt. Deposit (₹)', '1 Year @ 10% P.Y.', '2 Year @ 11% P.Y.', '3 Year @ 12% P.Y.', '4 Year @ 12.5% P.Y.'],
  headersMr: ['ठेव रक्कम (₹)', '१ वर्ष @ १०%', '२ वर्षे @ ११%', '३ वर्षे @ १२%', '४ वर्षे @ १२.५%'],
  rows: [
    ['₹50,000', '₹417', '₹458', '₹500', '₹521'],
    ['₹1,00,000', '₹833', '₹917', '₹1,000', '₹1,042'],
    ['₹1,50,000', '₹1,250', '₹1,375', '₹1,500', '₹1,562'],
    ['₹3,00,000', '₹2,500', '₹2,750', '₹3,000', '₹3,125'],
    ['₹5,00,000', '₹4,167', '₹4,583', '₹5,000', '₹5,208'],
  ],
  noteEn: 'Figures shown are monthly interest payouts on the deposited amount.',
  noteMr: 'तक्त्यातील आकडे ठेव रकमेवर मिळणारा मासिक व्याज परतावा दर्शवतात.',
};

export const FDS_MATRIX: SchemeRateMatrix = {
  headersEn: ['Amt. Deposit (₹)', '1 Year @ 11% P.Y.', '2 Year @ 11.5% P.Y.', '3 Year @ 12% P.Y.'],
  headersMr: ['ठेव रक्कम (₹)', '१ वर्ष @ ११%', '२ वर्षे @ ११.५%', '३ वर्षे @ १२%'],
  rows: [
    ['₹5,000', '₹5,550', '₹6,150', '₹6,800'],
    ['₹10,000', '₹11,100', '₹12,300', '₹13,600'],
    ['₹25,000', '₹27,750', '₹30,750', '₹34,000'],
    ['₹50,000', '₹55,500', '₹61,500', '₹68,000'],
    ['₹1,00,000', '₹1,11,000', '₹1,23,000', '₹1,36,000'],
    ['₹2,50,000', '₹2,77,500', '₹3,07,500', '₹3,40,000'],
    ['₹5,00,000', '₹5,55,000', '₹6,15,000', '₹6,80,000'],
  ],
};

// Pending documents: replace once Shivshahi's board of directors list & photos are provided
export const DIRECTORS: Director[] = [];

// Pending documents: replace once Shivshahi's annual report PDFs are provided
export const ANNUAL_REPORTS: AnnualReport[] = [];

export const DIGITAL_SERVICES: DigitalService[] = [
  {
    id: 'core-banking',
    titleEn: 'Computerized Cooperative Banking',
    titleMr: 'संगणकीकृत सहकारी बँकिंग',
    descEn: 'Fast and accurate account operations, passbook updates, and transparent records.',
    descMr: 'जलद व अचूक खाते व्यवहार, पासबुक अद्ययावत आणि पारदर्शक नोंदी.',
    icon: 'server',
  },
  {
    id: 'doorstep-collection',
    titleEn: 'Daily Doorstep Collection (DDS)',
    titleMr: 'दैनिक घरपोच बचत संकलन (DDS)',
    descEn: 'Convenient daily savings collection starting at ₹50/day for shopkeepers and families.',
    descMr: 'दुकानदार व कुटुंबियांसाठी दररोज ₹५० पासून सोयीस्कर घरपोच बचत संकलन.',
    icon: 'wallet',
  },
  {
    id: 'neft-rtgs-imps',
    titleEn: 'Fund Transfers & Remittance',
    titleMr: 'निधी हस्तांतरण सुविधा',
    descEn: 'Support for safe fund transfers and deposits. Contact our office for enabled channels.',
    descMr: 'सुरक्षित निधी हस्तांतरण व ठेव सुविधा. उपलब्ध पर्यायांसाठी कार्यालयाशी संपर्क साधा.',
    icon: 'arrow-right-left',
  },
  {
    id: 'gold-loan-desk',
    titleEn: 'Quick Gold Loan Desk',
    titleMr: 'त्वरित सोने तारण कर्ज सेवा',
    descEn: 'Fast valuation and sanction against gold ornaments with minimal paperwork.',
    descMr: 'कमीत कमी कागदपत्रांसह सोन्याच्या दागिन्यांवर जलद मूल्यांकन व कर्ज मंजुरी.',
    icon: 'file-check',
  },
  {
    id: 'sms-whatsapp-support',
    titleEn: 'WhatsApp & Phone Support',
    titleMr: 'व्हॉट्सॲप व दूरध्वनी सहाय्य',
    descEn: 'Direct inquiry support on 8779970185 and our dedicated helpline numbers.',
    descMr: '८७७९९७०१८५ आणि आमच्या हेल्पलाइन क्रमांकांवर थेट चौकशी सुविधा.',
    icon: 'smartphone',
  },
  {
    id: 'upi-collection',
    titleEn: 'UPI / Digital Payment Support',
    titleMr: 'युपीआय व डिजिटल पेमेंट सहाय्य',
    descEn: 'Reach out to our branch team to confirm active digital collection options.',
    descMr: 'सक्रिय डिजिटल पेमेंट पर्यायांच्या माहितीसाठी आमच्या शाखेशी संपर्क साधा.',
    icon: 'qr-code',
  },
  {
    id: 'alerts',
    titleEn: 'Account Updates & Reminders',
    titleMr: 'खाते माहिती व सूचना',
    descEn: 'Stay updated on deposit maturity, EMI schedules, and renewal reminders.',
    descMr: 'ठेव मुदतपूर्ती, ईएमआय वेळापत्रक आणि नूतनीकरणाची वेळेवर माहिती.',
    icon: 'bell',
  },
  {
    id: 'loan-advisory',
    titleEn: 'Loan & Deposit Advisory',
    titleMr: 'कर्ज व ठेव मार्गदर्शन',
    descEn: 'Personalized guidance to pick the right DDS, MDS, MIS, FDS, or Lakhpati plan.',
    descMr: 'योग्य DDS, MDS, MIS, FDS किंवा लखपती योजना निवडण्यासाठी वैयक्तिक मार्गदर्शन.',
    icon: 'credit-card',
  },
];

export const DEPOSIT_SCHEMES: DepositScheme[] = [
  {
    slug: 'fixed-deposit',
    titleEn: 'Fixed Deposit Scheme (FDS)',
    titleMr: 'मुदत ठेव योजना (FDS)',
    interestRate: '11.00% - 12.00% P.Y.',
    minAmount: '₹5,000',
    tenure: '1 to 3 Years',
    loanFacility: 'Contact branch for loan against FD',
    featuresEn: [
      '1 Year @ 11% P.Y. • 2 Years @ 11.5% P.Y. • 3 Years @ 12% P.Y.',
      'Start investing with just ₹5,000 (options up to ₹5,00,000 and above)',
      'Guaranteed maturity value as published in the official rate chart',
      'Example: ₹1,00,000 grows to ₹1,36,000 in 3 years @ 12% P.Y.',
    ],
    featuresMr: [
      '१ वर्ष @ ११% • २ वर्षे @ ११.५% • ३ वर्षे @ १२% दरसाल दरशेकडा',
      'फक्त ₹५,००० पासून गुंतवणूक सुरू करा (₹५,००,००० व अधिक रकमेसाठी उपलब्ध)',
      'अधिकृत व्याजदर तक्त्यानुसार निश्चित परिपक्वता रक्कम',
      'उदाहरण: ₹१,००,००० ची ३ वर्षांत ₹१,३६,००० रक्कम (@ १२%)',
    ],
    rateMatrix: FDS_MATRIX,
  },
  {
    slug: 'double-deposit-scheme',
    titleEn: 'Special FD Scheme (Amount Double in 6.6 Years)',
    titleMr: 'विशेष मुदत ठेव योजना (६.६ वर्षांत रक्कम दुप्पट)',
    interestRate: '2x Double in 6.6 Years',
    minAmount: 'Contact branch',
    tenure: '6.6 Years',
    loanFacility: 'Contact branch for details',
    featuresEn: [
      'Special Fixed Deposit scheme where your deposit doubles in 6.6 years',
      'Ideal for long-term wealth creation and family goals',
      'Simple, transparent growth target with trusted cooperative management',
      'Call 8779970185 / 9594691208 for eligible slabs and terms',
    ],
    featuresMr: [
      'विशेष मुदत ठेव योजना — फक्त ६.६ वर्षांत तुमची रक्कम दुप्पट',
      'दीर्घकालीन बचत आणि कौटुंबिक आर्थिक उद्दिष्टांसाठी उत्तम',
      'विश्वासार्ह सहकारी व्यवस्थापनाद्वारे पारदर्शक व सुरक्षित वाढ',
      'पात्र रक्कम व अटींसाठी ८७७९९७०१८५ / ९५९४६९१२०८ वर संपर्क साधा',
    ],
  },
  {
    slug: 'monthly-income-scheme',
    titleEn: 'Monthly Income Scheme (MIS)',
    titleMr: 'मासिक उत्पन्न योजना (MIS)',
    interestRate: '10.00% - 12.50% P.Y.',
    minAmount: '₹50,000',
    tenure: '1 to 4 Years',
    loanFacility: 'Contact branch for details',
    featuresEn: [
      '1 Year @ 10% • 2 Years @ 11% • 3 Years @ 12% • 4 Years @ 12.5% P.Y.',
      'Earn regular monthly payouts on lump-sum deposits from ₹50,000',
      'Ideal for retirees, families, and steady monthly cash-flow needs',
      'Example: ₹1,00,000 earns ₹1,042/month for 4 years @ 12.5% P.Y.',
    ],
    featuresMr: [
      '१ वर्ष @ १०% • २ वर्षे @ ११% • ३ वर्षे @ १२% • ४ वर्षे @ १२.५% दरसाल',
      '₹५०,००० पासून एकरकमी ठेवीवर दरमहा नियमित व्याज उत्पन्न',
      'निवृत्त नागरिक व नियमित मासिक खर्चासाठी अत्यंत उपयुक्त योजना',
      'उदाहरण: ₹१,००,००० वर ४ वर्षांसाठी दरमहा ₹१,०४२ उत्पन्न (@ १२.५%)',
    ],
    rateMatrix: MIS_MATRIX,
  },
  {
    slug: 'recurring-deposit',
    titleEn: 'Monthly Deposit Scheme (MDS / RD)',
    titleMr: 'मासिक ठेव योजना (MDS / RD)',
    interestRate: '8.00% - 12.00% P.Y.',
    minAmount: '₹500 / month',
    tenure: '1 to 5 Years',
    loanFacility: 'Contact branch for details',
    featuresEn: [
      '1 Yr @ 8% • 2 Yrs @ 9% • 3 Yrs @ 10% • 4 Yrs @ 11% • 5 Yrs @ 12% P.Y.',
      'Start disciplined monthly saving with just ₹500/month',
      'Options up to ₹10,000/month with substantial maturity corpus',
      'Example: ₹1,000/month grows to ₹82,486 in 5 years @ 12% P.Y.',
    ],
    featuresMr: [
      '१ वर्ष @ ८% • २ वर्षे @ ९% • ३ वर्षे @ १०% • ४ वर्षे @ ११% • ५ वर्षे @ १२%',
      'दरमहा फक्त ₹५०० पासून नियमित बचतीची सुरुवात करा',
      'दरमहा ₹१०,००० पर्यंत विविध पर्याय व आकर्षक परिपक्वता रक्कम',
      'उदाहरण: ₹१,०००/महिना ठेवीने ५ वर्षांत ₹८२,४८६ मिळवा (@ १२%)',
    ],
    rateMatrix: MDS_MATRIX,
  },
  {
    slug: 'daily-deposit',
    titleEn: 'Daily Deposit Scheme (DDS)',
    titleMr: 'दैनिक ठेव योजना (DDS)',
    interestRate: '4.00% - 10.50% P.Y.',
    minAmount: '₹50 / day',
    tenure: '180 to 1095 Days',
    loanFacility: 'Contact branch for details',
    featuresEn: [
      '180 Days @ 4% • 365 Days @ 8% • 730 Days @ 9.5% • 1095 Days @ 10.5% P.Y.',
      'Daily savings starting from ₹50 up to ₹500/day (and above)',
      'Designed for shopkeepers, traders, and daily income earners',
      'Example: ₹100/day grows to ₹1,28,635 in 1095 days @ 10.5% P.Y.',
    ],
    featuresMr: [
      '१८० दिवस @ ४% • ३६५ दिवस @ ८% • ७३० दिवस @ ९.५% • १०९५ दिवस @ १०.५%',
      'दररोज ₹५० ते ₹५०० पर्यंत (व अधिक) सोपी दैनंदिन बचत',
      'दुकानदार, व्यापारी व दैनिक उत्पन्न असलेल्या घटकांसाठी सर्वोत्तम',
      'उदाहरण: ₹१००/दिवस ठेवीने १०९५ दिवसांत ₹१,२८,६३५ मिळवा (@ १०.५%)',
    ],
    rateMatrix: DDS_MATRIX,
  },
  {
    slug: 'lakhpati-scheme',
    titleEn: 'Lakhpati Scheme',
    titleMr: 'लखपती ठेव योजना',
    interestRate: 'Guaranteed ₹1,00,000 Target',
    minAmount: '₹1,000 / month (6 Yr)',
    tenure: '1 to 6 Years',
    loanFacility: 'Contact branch for details',
    featuresEn: [
      'Structured monthly deposit plan built to reach ₹1,00,000 at maturity',
      'Flexible tenure options from 1 year (₹7,990/mo) to 6 years (₹1,000/mo)',
      'Perfect for children education, festivals, travel, or goal savings',
      'Clear fixed installment chart with no guesswork',
    ],
    featuresMr: [
      'मुदतीअंती पूर्ण ₹१,००,००० मिळवून देणारी सुनियोजित मासिक बचत योजना',
      '१ वर्ष (₹७,९९०/महिना) ते ६ वर्षे (₹१,०००/महिना) पर्यंत लवचिक पर्याय',
      'मुलांचे शिक्षण, सण, प्रवास किंवा ध्येयाभिमुख बचतीसाठी उत्तम',
      'निश्चित आणि पारदर्शक मासिक हप्त्यांचा तक्ता',
    ],
    rateMatrix: LAKHPATI_MATRIX,
  },
  {
    slug: 'savings-account',
    titleEn: 'Savings Account',
    titleMr: 'बचत खाते',
    interestRate: 'Contact branch for current rate',
    minAmount: 'Contact branch',
    tenure: 'Ongoing',
    loanFacility: 'Eligible for society member facilities',
    featuresEn: [
      'Safe everyday banking account for members of Shivshahi Sahakari Patpedhi',
      'Passbook issuance and transparent transaction records',
      'Easy eligibility to invest in DDS, MDS, MIS, FDS, and Lakhpati schemes',
      'Call 8779970185 / 9594691208 for account opening requirements',
    ],
    featuresMr: [
      'शिवशाही सहकारी पतपेढीच्या सभासदांसाठी सुरक्षित दैनंदिन बचत खाते',
      'पासबुक सुविधा व पारदर्शक व्यवहार नोंदी',
      'DDS, MDS, MIS, FDS आणि लखपती योजनांमध्ये गुंतवणुकीसाठी सुलभ खाते',
      'खाते उघडण्यासाठी ८७७९९७०१८५ / ९५९४६९१२०८ वर संपर्क साधा',
    ],
  },
];

// Brochure confirms "All Types of Loan Available & Gold Loan".
// Specific loan interest rates/limits will be updated once the loan rate document is provided.
export const LOAN_SCHEMES: LoanScheme[] = [
  {
    slug: 'gold-loan',
    titleEn: 'Gold Loan',
    titleMr: 'सोने तारण कर्ज',
    interestRate: 'Contact for current rate',
    maxAmount: 'Based on gold valuation',
    tenure: 'Flexible tenure',
    category: 'gold',
    featuresEn: [
      'Quick liquidity against gold ornaments with minimal documentation',
      'Transparent gold purity appraisal and safe custody',
      'Suitable for urgent medical, business, education, or family needs',
      'Call 8779970185 / 9594691208 for today’s gold loan rate per gram',
    ],
    featuresMr: [
      'कमीत कमी कागदपत्रांसह सोन्याच्या दागिन्यांवर तत्काळ कर्ज सुविधा',
      'पारदर्शक सोने मूल्यांकन व दागिन्यांची सुरक्षित साठवणूक',
      'तातडीची वैद्यकीय, व्यावसायिक, शैक्षणिक किंवा कौटुंबिक गरज भागवण्यासाठी उत्तम',
      'आजच्या सोने तारण कर्ज दरासाठी ८७७९९७०१८५ / ९५९४६९१२०८ वर संपर्क साधा',
    ],
    eligibilityEn: [
      'Applicant must be a member of Shivshahi Sahakari Patpedhi Maryadit, Mumbai',
      'Owner of pledged gold ornaments with valid KYC documents',
    ],
    eligibilityMr: [
      'अर्जदार शिवशाही सहकारी पतपेढी मर्यादित, मुंबईचा सभासद असणे आवश्यक',
      'वैध केवायसी कागदपत्रांसह तारण दागिन्यांची मालकी आवश्यक',
    ],
    documentsEn: [
      'Passport size photographs',
      'KYC: Aadhaar Card, PAN Card, Address Proof',
      'Gold ornaments for valuation',
    ],
    documentsMr: [
      'पासपोर्ट आकाराचे फोटो',
      'केवायसी: आधार कार्ड, पॅन कार्ड, पत्त्याचा पुरावा',
      'मूल्यांकनासाठी सोन्याचे दागिने',
    ],
  },
  {
    slug: 'personal-loan',
    titleEn: 'Personal Loan',
    titleMr: 'वैयक्तिक कर्ज',
    interestRate: 'Contact for current rate',
    maxAmount: 'As per society policy',
    tenure: 'Flexible repayment',
    category: 'personal',
    featuresEn: [
      'All types of personal loans available for salaried & self-employed members',
      'Simple documentation and quick review process',
      'Flexible monthly repayment plans',
      'Contact our office for current rate, limit, and guarantor requirements',
    ],
    featuresMr: [
      'नोकरदार व व्यावसायिक सभासदांसाठी सर्व प्रकारची वैयक्तिक कर्जे उपलब्ध',
      'सोपी कागदपत्रे व जलद मंजुरी प्रक्रिया',
      'सोयीस्कर मासिक परतफेड हप्ते',
      'सध्याचा व्याजदर, मर्यादा व जामीनदार अटींसाठी कार्यालयाशी संपर्क साधा',
    ],
    eligibilityEn: [
      'Active member of Shivshahi Sahakari Patpedhi Maryadit, Mumbai',
      'Regular verifiable income source',
      'Member guarantor(s) as per society bylaws',
    ],
    eligibilityMr: [
      'शिवशाही सहकारी पतपेढी मर्यादित, मुंबईचे सक्रिय सभासद',
      'नियमित व प्रमाणित उत्पन्नाचा स्त्रोत',
      'संस्थेच्या नियमांनुसार सक्षम जामीनदार',
    ],
    documentsEn: [
      'Passport size photos of applicant and guarantors',
      'Income proof: Salary slips / Form 16 / ITR',
      'KYC: Aadhaar Card, PAN Card, Address Proof',
      'Recent bank statement / passbook copy',
    ],
    documentsMr: [
      'कर्जदार व जामीनदारांचे पासपोर्ट फोटो',
      'उत्पन्नाचा पुरावा: पगारपत्रक / फॉर्म १६ / आयटीआर',
      'केवायसी: आधार कार्ड, पॅन कार्ड, पत्त्याचा पुरावा',
      'अलीकडील बँक स्टेटमेंट / पासबुक प्रत',
    ],
  },
  {
    slug: 'daily-personal-loan',
    titleEn: 'Daily Collection Loan',
    titleMr: 'दैनंदिन कर्ज योजना',
    interestRate: 'Contact for current rate',
    maxAmount: 'As per society policy',
    tenure: 'Daily installment schedule',
    category: 'personal',
    featuresEn: [
      'Designed for shopkeepers, vendors, and daily cash-flow businesses',
      'Easy daily micro-installment repayment',
      'Supports working capital without heavy monthly lump-sum stress',
    ],
    featuresMr: [
      'दुकानदार, किरकोळ व्यापारी व दैनिक उत्पन्न असलेल्या घटकांसाठी उपयुक्त',
      'सोप्या दैनंदिन हप्त्यांद्वारे कर्ज परतफेड',
      'मोठ्या मासिक हप्त्याच्या तणावाशिवाय खेळत्या भांडवलाची पूर्तता',
    ],
    eligibilityEn: [
      'Active member engaged in regular business or trade',
      'Regular DDS or savings account recommended',
    ],
    eligibilityMr: [
      'नियमित व्यवसाय किंवा व्यापार करणारे सक्रिय सभासद',
      'नियमित DDS किंवा बचत खाते असल्यास प्राधान्य',
    ],
    documentsEn: [
      'KYC of borrower and guarantors',
      'Business proof / Shop Act / Udyam registration',
      'Recent passbook or bank statement',
    ],
    documentsMr: [
      'कर्जदार व जामीनदारांचे केवायसी',
      'व्यवसाय पुरावा / शॉप ॲक्ट / उद्यम नोंदणी',
      'अलीकडील पासबुक किंवा बँक स्टेटमेंट',
    ],
  },
  {
    slug: 'business-loans',
    titleEn: 'Business & Commercial Loan',
    titleMr: 'व्यवसाय व व्यावसायिक कर्ज',
    interestRate: 'Contact for current rate',
    maxAmount: 'As per society policy',
    tenure: 'Flexible tenure',
    category: 'business',
    featuresEn: [
      'Working capital, inventory, equipment, or shop expansion financing',
      'Tailored for proprietors, small businesses, and traders in Mumbai',
      'Call 8779970185 / 9594691208 for tailored business loan terms',
    ],
    featuresMr: [
      'खेळते भांडवल, माल खरेदी, मशिनरी किंवा दुकान विस्तारासाठी वित्तपुरवठा',
      'मुंबईतील व्यापारी, लघुउद्योजक आणि व्यावसायिकांच्या गरजेनुसार',
      'तपशील व अटींसाठी ८७७९९७०१८५ / ९५९४६९१२०८ वर संपर्क साधा',
    ],
    eligibilityEn: [
      'Proprietors, partnerships, and active business owners',
      'Stable business track record and repayment capacity',
    ],
    eligibilityMr: [
      'दुकानदार, भागीदारी संस्था व सक्रिय व्यावसायिक सभासद',
      'स्थिर व्यवसाय व परतफेड क्षमता',
    ],
    documentsEn: [
      'Financial statements / ITR',
      'Business registration / Shop Act / GST (if applicable)',
      'KYC and property/collateral documents (if applicable)',
    ],
    documentsMr: [
      'आर्थिक पत्रके / आयटीआर',
      'व्यवसाय नोंदणी / शॉप ॲक्ट / जीएसटी (लागू असल्यास)',
      'केवायसी व तारण कागदपत्रे (लागू असल्यास)',
    ],
  },
  {
    slug: 'property-mortgage-loans',
    titleEn: 'Property Mortgage Loan',
    titleMr: 'मालमत्ता तारण कर्ज',
    interestRate: 'Contact for current rate',
    maxAmount: 'Based on valuation',
    tenure: 'Long-term tenure',
    category: 'business',
    featuresEn: [
      'Unlock funds against residential or commercial property',
      'Multi-purpose use for business growth, education, or family needs',
      'Transparent valuation and legal verification process',
    ],
    featuresMr: [
      'निवासी किंवा व्यावसायिक मालमत्तेवर निधी उपलब्ध करून देण्याची सुविधा',
      'व्यवसाय विस्तार, शिक्षण किंवा कौटुंबिक गरजांसाठी बहुउद्देशीय वापर',
      'पारदर्शक मूल्यांकन व कायदेशीर पडताळणी प्रक्रिया',
    ],
    eligibilityEn: ['Property owners with clear marketable title and income source'],
    eligibilityMr: ['निर्दोष मालकी हक्क व उत्पन्नाचा स्त्रोत असलेले सभासद'],
    documentsEn: ['Title documents, approved plans, valuation report, KYC & income proofs'],
    documentsMr: ['मालकी कागदपत्रे, मंजूर नकाशे, मूल्यांकन अहवाल, केवायसी व उत्पन्नाचे पुरावे'],
  },
  {
    slug: 'home-loan',
    titleEn: 'Home Loan',
    titleMr: 'गृहकर्ज',
    interestRate: 'Contact for current rate',
    maxAmount: 'As per society policy',
    tenure: 'Flexible long-term tenure',
    category: 'home',
    featuresEn: [
      'Financing for home purchase, construction, renovation, or repairs',
      'Guided documentation and member-friendly cooperative terms',
      'Contact our office for exact eligibility and interest rates',
    ],
    featuresMr: [
      'घर खरेदी, बांधकाम, नूतनीकरण किंवा दुरुस्तीसाठी गृहकर्ज सुविधा',
      'कागदपत्रांबाबत मार्गदर्शन व सभासद-अनुकूल अटी',
      'अचूक पात्रता व व्याजदरासाठी कार्यालयाशी संपर्क साधा',
    ],
    eligibilityEn: ['Salaried or self-employed members with verifiable income'],
    eligibilityMr: ['प्रमाणित उत्पन्न असलेले नोकरदार व व्यावसायिक सभासद'],
    documentsEn: ['Agreement/title documents, NOC, share certificate, KYC & income proofs'],
    documentsMr: ['करारनामा/मालकी कागदपत्रे, एनओसी, शेअर सर्टिफिकेट, केवायसी व उत्पन्नाचे पुरावे'],
  },
  {
    slug: 'vehicle-loan',
    titleEn: 'Vehicle Loan',
    titleMr: 'वाहन कर्ज',
    interestRate: 'Contact for current rate',
    maxAmount: 'As per society policy',
    tenure: 'Flexible tenure',
    category: 'vehicle',
    featuresEn: [
      'Loans available for new and used two-wheelers, cars, and commercial vehicles',
      'Fast processing with simple EMI repayment',
      'Contact our office for current financing percentage and rates',
    ],
    featuresMr: [
      'नवीन व जुनी दुचाकी, चारचाकी व व्यावसायिक वाहनांसाठी कर्ज सुविधा',
      'सोप्या ईएमआय परतफेडीसह जलद प्रक्रिया',
      'सध्याचे कर्ज प्रमाण व व्याजदरासाठी कार्यालयाशी संपर्क साधा',
    ],
    eligibilityEn: ['Members with steady income and required driving/commercial permits'],
    eligibilityMr: ['नियमित उत्पन्न व आवश्यक वाहन परवाना असलेले सभासद'],
    documentsEn: ['Dealer quotation / RC book & valuation, KYC, income proof & bank statement'],
    documentsMr: ['डीलर कोटेशन / आरसी बुक व मूल्यांकन, केवायसी, उत्पन्नाचा पुरावा व बँक स्टेटमेंट'],
  },
];

// Pending documents: replace with Shivshahi's actual office/branch addresses
export const BRANCHES: Branch[] = [
  {
    slug: 'head-office-mumbai',
    nameEn: 'Head Office — Mumbai',
    nameMr: 'मुख्य कार्यालय — मुंबई',
    division: 'head_office',
    addressEn: 'Mumbai, Maharashtra (Full street address will be updated shortly)',
    addressMr: 'मुंबई, महाराष्ट्र (संपूर्ण पत्ता लवकरच अद्ययावत केला जाईल)',
    phone: '8779970185 / 9594691208 / 9324548149 / 8591723507',
    email: 'shivshahipatpedhi@gmail.com',
  },
];
