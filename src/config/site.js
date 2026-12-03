/**
 * Central content & URL configuration for the Bondman website.
 * Update contact details, external links and copy here — components read from this file.
 */
import {
  Sunset,
  House,
  TrendingUp,
  GraduationCap,
  PieChart,
  ChartLine,
  Landmark,
  BriefcaseBusiness,
  HandCoins,
  ShieldCheck,
} from 'lucide-react';

export const site = {
  name: 'Bondman',
  tagline: 'Personalised financial guidance and investment solutions',
  description:
    'Bondman offers personalised financial guidance across mutual funds, equity & ETFs, NPS, PMS, loans against mutual funds and insurance.',
  shortAbout:
    'Bondman helps individuals and families make informed financial decisions through personalised guidance and a considered range of investment and protection solutions.',
  disclaimer:
    'Mutual Fund investments are subject to market risks, read all scheme related documents carefully.',
};

export const contact = {
  phoneDisplay: '+91 98337 18345',
  phoneHref: 'tel:+919833718345',
  email: 'bondman@bondman.in',
  emailHref: 'mailto:bondman@bondman.in',
  emailEnquiryHref: 'mailto:bondman@bondman.in?subject=Enquiry%20from%20bondman.in',
  whatsappHref:
    'https://wa.me/919833718345?text=Hi%2C%20I%20would%20like%20to%20discuss%20my%20financial%20needs%20with%20Bondman.',
  // Corporate Office of Bondman / Elite Family Office — use this in all communications.
  addressLabel: 'Corporate Office',
  addressLines: [
    'Three Desking, 4B 54,',
    'Highstreet Corporate Centre,',
    'Kapurbawdi, Thane West,',
    'Thane, Maharashtra – 400607.',
  ],
  mapHref:
    'https://www.google.com/maps/search/?api=1&query=Highstreet%20Corporate%20Centre%2C%20Kapurbawdi%2C%20Thane%20West%2C%20Thane%2C%20Maharashtra%20400607',
};

export const founder = {
  name: 'Savio Varghese Thokalath',
  role: 'Founder',
  // Shown on the official Bondman launch page (bondman.in).
  designation: 'AMFI Registered Mutual Fund Distributor',
};

export const clientLogins = [
  {
    id: 'ewa',
    label: 'NJ E-Wealth Account',
    href: 'https://ewa.njindiaonline.com/',
    description: 'Transact and manage your investments online.',
  },
  {
    id: 'client-desk',
    label: 'NJ Client Desk',
    href: 'https://www.njindiaonline.in/',
    description: 'View your portfolio, statements and reports.',
  },
];

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const goals = [
  {
    id: 'retirement',
    title: 'Retirement Planning',
    icon: Sunset,
    description:
      'Plan for a comfortable retirement with a disciplined approach to saving and investing over your working years.',
  },
  {
    id: 'home',
    title: 'Buying a Home',
    icon: House,
    description:
      'Work towards your down payment and plan your home purchase alongside your other financial commitments.',
  },
  {
    id: 'wealth',
    title: 'Wealth Creation',
    icon: TrendingUp,
    description:
      'Build long-term wealth with a diversified portfolio aligned to your goals, time horizon and risk profile.',
  },
  {
    id: 'child',
    title: "Child's Future",
    icon: GraduationCap,
    description:
      "Prepare for your child's education and milestones with goal-based planning that starts early.",
  },
];

export const services = [
  {
    id: 'mutual-funds',
    title: 'Mutual Funds',
    shortTitle: 'Mutual Funds',
    icon: PieChart,
    summary:
      'Professionally managed investment options for different financial goals and risk profiles.',
    description:
      'Mutual funds pool money from many investors and are managed by professional fund managers. With equity, debt and hybrid categories available, they can be matched to goals ranging from short-term parking of funds to long-term wealth creation.',
    points: [
      'Goal-based scheme selection across equity, debt and hybrid categories',
      'Systematic Investment Plans (SIPs) for disciplined, regular investing',
      'Lump-sum, STP and SWP options to suit your cash flows',
      'Periodic portfolio reviews and rebalancing support',
    ],
    suitableFor: [
      'First-time investors starting with a SIP',
      'Investors saving for specific goals such as education, a home or retirement',
      'Anyone looking for professionally managed, diversified exposure',
    ],
    considerations: [
      'Mutual fund investments are subject to market risks; the value of units can go up or down.',
      'Different categories carry different levels of risk, liquidity and time horizon.',
      'Exit loads, expense ratios and taxation vary by scheme and holding period.',
    ],
    faqs: [
      {
        q: 'How much do I need to start investing in mutual funds?',
        a: 'Many schemes allow you to start a SIP with a small monthly amount. The exact minimum depends on the scheme, and we can help you find options that suit your budget.',
      },
      {
        q: 'Can I stop or change my SIP later?',
        a: 'Yes. SIPs can generally be paused, modified or stopped, subject to the fund house’s processes. We help you make these changes when your needs change.',
      },
      {
        q: 'How do I choose the right fund?',
        a: 'We start with your goal, time horizon and risk profile, then shortlist categories and schemes that fit. Past performance alone is not a reliable basis for selection.',
      },
    ],
  },
  {
    id: 'equity-etfs',
    title: 'Equity & ETFs',
    shortTitle: 'Equity & ETFs',
    icon: ChartLine,
    summary:
      'Market-linked investment options, including diversified exchange-traded funds.',
    description:
      'For investors comfortable with market-linked exposure, direct equity and exchange-traded funds (ETFs) offer participation in listed companies and indices. ETFs can provide low-cost, diversified exposure to a market index or theme through a single instrument.',
    points: [
      'Access to listed equities and exchange-traded funds',
      'Index and diversified ETF options for broad market exposure',
      'Guidance on aligning equity exposure with your risk profile',
      'Support with account setup and ongoing tracking',
    ],
    suitableFor: [
      'Investors with a higher tolerance for market volatility',
      'Those seeking low-cost, index-based exposure through ETFs',
      'Long-term investors who want to complement their mutual fund holdings',
    ],
    considerations: [
      'Equity prices can be volatile, and capital invested is at risk.',
      'A demat and trading account is required to hold shares and ETFs.',
      'ETF prices can differ slightly from their underlying value, and liquidity varies between ETFs.',
    ],
    faqs: [
      {
        q: 'What is the difference between an ETF and a mutual fund?',
        a: 'Both pool investors’ money, but ETFs are listed and traded on a stock exchange during market hours, while mutual fund units are bought and redeemed with the fund house at the day’s NAV.',
      },
      {
        q: 'Do I need a demat account?',
        a: 'Yes. Investing in listed shares and ETFs requires a demat and trading account. We can help you with the account-opening process.',
      },
      {
        q: 'How much of my portfolio should be in equity?',
        a: 'That depends on your goals, time horizon and comfort with risk. We help you decide an allocation that fits your overall plan.',
      },
    ],
  },
  {
    id: 'nps',
    title: 'National Pension System (NPS)',
    shortTitle: 'NPS',
    icon: Landmark,
    summary: 'Retirement-focused savings through the National Pension System.',
    description:
      'The National Pension System is a government-sponsored, retirement-focused savings scheme. It lets you contribute regularly during your working life, choose how your contributions are allocated, and build a corpus for your post-retirement years.',
    points: [
      'Long-term, retirement-oriented savings vehicle',
      'Choice of asset allocation and fund managers',
      'Help with account opening and contribution planning',
      'Guidance on how NPS fits within your overall retirement plan',
    ],
    suitableFor: [
      'Salaried and self-employed individuals building a retirement corpus',
      'Investors who value long-term discipline and low costs',
      'Those looking to diversify their retirement savings',
    ],
    considerations: [
      'NPS is designed for the long term, and withdrawals before retirement are restricted.',
      'Part of the corpus at exit is generally required to be used to purchase an annuity.',
      'Returns are market-linked and depend on the asset allocation and fund manager chosen.',
    ],
    faqs: [
      {
        q: 'Who can open an NPS account?',
        a: 'Indian citizens within the eligible age range, including salaried and self-employed individuals, can open an NPS account, subject to the scheme’s rules.',
      },
      {
        q: 'Are there tax benefits with NPS?',
        a: 'NPS contributions may be eligible for tax deductions under applicable provisions of the Income Tax Act. Benefits depend on your tax regime and circumstances, so please consult a tax adviser.',
      },
      {
        q: 'Can I change my fund manager or allocation?',
        a: 'Yes. NPS lets you change your fund manager and asset allocation within the limits set by the scheme rules.',
      },
    ],
  },
  {
    id: 'pms',
    title: 'Portfolio Management Services (PMS)',
    shortTitle: 'PMS',
    icon: BriefcaseBusiness,
    summary: 'Portfolio management solutions for eligible investors.',
    description:
      'Portfolio Management Services offer a professionally managed portfolio of securities held in your own name. PMS is intended for eligible investors who meet the regulatory minimum investment requirement and are looking for a more tailored investment approach.',
    points: [
      'Professionally managed portfolios held in your name',
      'Suitable for eligible investors meeting the minimum investment threshold',
      'Help evaluating PMS strategies against your objectives',
      'Ongoing review of portfolio reports and statements',
    ],
    suitableFor: [
      'Eligible investors meeting the SEBI-prescribed minimum investment',
      'Investors seeking a concentrated or customised portfolio approach',
      'Those who want direct ownership of securities with professional management',
    ],
    considerations: [
      'PMS carries market risk, and portfolios may be more concentrated than mutual funds.',
      'Fee structures can include fixed and performance-linked fees; review them carefully.',
      'The minimum investment amount is prescribed by SEBI and may change from time to time.',
    ],
    faqs: [
      {
        q: 'How is PMS different from a mutual fund?',
        a: 'In PMS, securities are held directly in your name and the portfolio can be more tailored, whereas a mutual fund pools money from many investors into a common scheme.',
      },
      {
        q: 'What is the minimum investment for PMS?',
        a: 'The minimum investment is set by SEBI regulations. We will confirm the current threshold and help you assess whether PMS is appropriate for you.',
      },
      {
        q: 'How do I evaluate a PMS strategy?',
        a: 'We look at the strategy’s approach, portfolio concentration, fees and how it fits your objectives, alongside the provider’s disclosure documents.',
      },
    ],
  },
  {
    id: 'loan-against-mf',
    title: 'Loan Against Mutual Funds',
    shortTitle: 'Loan Against MF',
    icon: HandCoins,
    summary:
      'Access to liquidity using eligible mutual fund holdings as collateral.',
    description:
      'A loan against mutual funds lets you meet short-term liquidity needs by pledging eligible mutual fund units as collateral, without redeeming your investments. Your units stay invested while the pledge is in place, subject to the lender’s terms.',
    points: [
      'Meet short-term needs without redeeming your investments',
      'Pledge eligible mutual fund units as collateral',
      'Loan limits, interest and terms as set by the lending institution',
      'Assistance with the pledge and documentation process',
    ],
    suitableFor: [
      'Investors with short-term liquidity needs',
      'Those who prefer to stay invested rather than redeem units',
      'Investors holding eligible mutual fund units',
    ],
    considerations: [
      'Interest is charged on the loan, and terms are set by the lending institution.',
      'If the value of pledged units falls, the lender may ask for additional collateral or repayment.',
      'Pledged units cannot be redeemed or switched until the pledge is released.',
    ],
    faqs: [
      {
        q: 'Do my investments keep growing while pledged?',
        a: 'Your units remain invested while pledged, so their value continues to move with the market. You cannot redeem them until the pledge is released.',
      },
      {
        q: 'How much can I borrow?',
        a: 'The loan amount depends on the type and value of the units pledged and the lender’s policies. Equity and debt funds usually have different limits.',
      },
      {
        q: 'Who provides the loan?',
        a: 'Loans are provided by banks or NBFCs. Bondman assists with the process; the lender decides eligibility, interest rates and terms.',
      },
    ],
  },
  {
    id: 'insurance',
    title: 'Insurance',
    shortTitle: 'Insurance',
    icon: ShieldCheck,
    summary: 'Protection-oriented financial solutions.',
    description:
      'Insurance is the foundation of a sound financial plan. Adequate life and health cover helps protect your family and your savings from unexpected events, so that your long-term goals stay on track.',
    points: [
      'Life cover to protect your family’s financial future',
      'Health insurance to safeguard savings against medical costs',
      'Assessment of existing cover and protection gaps',
      'Support during policy selection and documentation',
    ],
    suitableFor: [
      'Earning members with financial dependants',
      'Families looking to protect savings from medical expenses',
      'Anyone reviewing whether their existing cover is adequate',
    ],
    considerations: [
      'Insurance is a contract; read the policy wording, exclusions and waiting periods carefully.',
      'Premiums depend on factors such as age, health and the cover chosen.',
      'Full and accurate disclosure at the time of proposal is essential for claims.',
    ],
    faqs: [
      {
        q: 'How much life cover do I need?',
        a: 'It depends on your income, liabilities, dependants and goals. We help you estimate a cover amount based on your circumstances.',
      },
      {
        q: 'I have cover through my employer. Is that enough?',
        a: 'Employer cover often ends when you change jobs and may not be sufficient on its own. We help you assess any gaps in your protection.',
      },
      {
        q: 'Should insurance and investment be combined?',
        a: 'Many people prefer to keep protection and investment separate so that each does its job well. We explain the trade-offs so you can decide.',
      },
    ],
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Assessment',
    description: 'Understand your financial needs and goals.',
    detail:
      'We begin with a conversation about your income, commitments, time horizon and comfort with risk.',
  },
  {
    number: '02',
    title: 'Execution',
    description: 'Help you implement suitable financial solutions.',
    detail:
      'We help you choose and set up products that fit your plan, and handle the paperwork with you.',
  },
  {
    number: '03',
    title: 'Tracking',
    description: 'Review your investments and progress over time.',
    detail:
      'We review your portfolio periodically and adjust it as your life and goals change.',
  },
];

export const values = [
  {
    title: 'Clarity',
    description:
      'We explain products, costs and risks in plain language so you can make informed decisions.',
  },
  {
    title: 'Trust',
    description:
      'We recommend only what we believe is suitable for you, and we are open about how each option works.',
  },
  {
    title: 'Personalised Guidance',
    description:
      'Every plan starts with your goals and circumstances, not a one-size-fits-all product list.',
  },
  {
    title: 'Long-term Relationships',
    description:
      'We stay with you through changing markets and life stages, reviewing your plan as you go.',
  },
];
