// Profile, case studies and career history. See reports.js for the dashboard demos.

export const profile = {
  name: 'Muhammad Aqeel',
  title: 'Blockchain developer, QA engineer and data analyst',
  location: 'Lahore, Pakistan',
  timezone: 'UTC+5, overlaps EU and US hours',
  now: 'Technical Lead at SM7X',
  email: 'muhammad.aqeel0910@gmail.com',
  phone: '+92 313 4894269',
  whatsapp: 'https://wa.me/923134894269',
  linkedin: 'https://www.linkedin.com/in/muhammad-aqeel-87b00a1a1',
  github: 'https://github.com/maqeel775',
  photo: 'aqeel.webp',
  domain: 'muhammadaqeel.dev'
}

export const cvs = [
  { label: 'QA', file: 'cv/Muhammad_Aqeel_QA.pdf' },
  { label: 'Blockchain Developer', file: 'cv/Muhammad_Aqeel_Blockchain_Developer.pdf' },
  { label: 'Business Analytics', file: 'cv/Muhammad_Aqeel_Business_Analytics.pdf' },
  { label: 'Data Analytics', file: 'cv/Muhammad_Aqeel_Data_Analytics.pdf' },
  { label: 'Data Science', file: 'cv/Muhammad_Aqeel_Data_Science.pdf' }
]

export const nav = [
  { label: 'Work', section: 'work' },
  { label: 'Experience', section: 'experience' },
  { label: 'Skills', section: 'skills' },
  { label: 'Contact', section: 'contact' }
]

export const stats = [
  { value: '6+', label: 'Years of experience' },
  { value: '50+', label: 'Smart contracts deployed' },
  { value: '5', label: 'Exchange partners' },
  { value: '95%+', label: 'Contract test coverage' }
]

// Case studies with real screenshots. Private details (client names,
// account numbers, user IDs and keys) are blurred in the images.
const caseStudies = [
  {
    id: 'bd-workspace',
    status: 'Live',
    company: 'SM7X',
    when: 'Nov 2026 to present',
    title: 'SM7X BD Workspace',
    summary: 'A workspace for the CEO and the BD team to track trading volume, affiliate commissions, active traders and KOL performance across five exchange partners, in one place.',
    shots: [
      { src: 'work/sm7x-bd-overview.webp', w: 1600, h: 908, label: 'Network overview', alt: 'SM7X BD Workspace network overview: total trading volume, affiliate commission, active traders, volume by exchange and partner network.' },
      { src: 'work/sm7x-bd-my-overview.webp', w: 1600, h: 903, label: 'BD view', alt: 'A BD team member\'s overview with personal volume, commission, targets, top KOLs and outreach pipeline.' },
      { src: 'work/sm7x-revenue-report.webp', w: 1600, h: 900, label: 'Monthly report', alt: 'SM7X November 2026 block and revenue dashboard with volume trend, exchange performance and partner network.' }
    ],
    did: [
      'Defined KPIs for trading volume, commissions due and changes from the previous period.',
      'Built an executive dashboard and individual reports showing targets, top affiliates and outreach activity.',
      'Added modules for the KOL roster, outreach, groups, attribution, commissions, data sources and reports.',
      'Brought affiliate data from Bybit, MEXC, BingX, Bitget and LBank into one network view.'
    ],
    tags: ['KPI design', 'Affiliate data', 'Dashboard UX', 'Role-based views', 'Reporting']
  },
  {
    id: 'trading-bot',
    status: 'Live',
    company: 'SM7X',
    when: 'Nov 2026 to present',
    title: 'SM7X trading bot',
    summary: 'Users sign up, connect their own exchange account with an API key, and the bot trades perpetual futures for them. Funds never leave the user\'s exchange account.',
    link: { label: 'bot.sm7x.com', href: 'https://bot.sm7x.com' },
    shots: [
      { src: 'work/sm7x-bot-trades.webp', w: 1600, h: 908, label: 'Trades', alt: 'SM7X bot trades page with today\'s net P&L, win rate, closed trades and each position\'s entry, exit and result.' },
      { src: 'work/sm7x-bot-exchanges.webp', w: 1600, h: 910, label: 'Exchange connection', alt: 'SM7X bot exchange page showing Bybit connected, with WEEX and BingX options and key safety checklist.' },
      { src: 'work/sm7x-signals.webp', w: 900, h: 958, label: 'Telegram signals', alt: 'SM7X Telegram channel posting new long and short signals with entry, take profit and stop loss.', tall: true }
    ],
    did: [
      'Built sign-up, exchange connections, bot controls and trade history.',
      'Blocked connections for API keys with withdrawal permissions.',
      'Results page with net P&L, winning and losing P&L, win rate and every closed trade, by day or for any date range.',
      'Exit logic with a trailing stop once fees are covered, plus a Telegram channel that posts each signal.'
    ],
    tags: ['Vue.js', 'Python', 'PostgreSQL', 'Bybit API', 'Oracle Cloud', 'Telegram Bot API']
  },
  {
    id: 'dtrader',
    status: 'Shipped',
    company: 'Interware',
    when: '2022 to 2026',
    title: 'Dtrader trading platform',
    summary: 'A multi-asset CFD platform for forex, crypto, commodities, ETFs, stocks and indices, with a web terminal, a mobile app and a back office for brokers. I worked on its trading logic and tested every release.',
    shots: [
      { src: 'work/dtrader-terminal.webp', w: 1434, h: 783, label: 'Web terminal', alt: 'Dtrader web trading terminal with symbol list, ETH chart, order panel, open position and account balance, margin and P&L.' },
      { src: 'work/dtrader-admin.webp', w: 1600, h: 1043, label: 'Broker back office', alt: 'Dtrader admin open positions table with filters, unrealized P&L, symbols, entry and current prices. Client details are blurred.' },
      { src: 'work/dtrader-mobile.webp', w: 638, h: 1380, label: 'Mobile app', alt: 'Dtrader mobile app quotes screen with crypto bid and ask prices.', tall: true },
      { src: 'work/dtrader-login.webp', w: 1434, h: 783, label: 'Sign-in', alt: 'Dtrader Technologies sign-in page.' }
    ],
    did: [
      'Tested pricing, spreads, order execution, margin and P&L on every release, on web, mobile and the back office.',
      'Designed Expert Advisor logic with stop-loss, take-profit, hedging and netting.',
      'Fixed the netting-mode position calculation after a customer reported a wrong position, and fixed an indicator-driven strategy.',
      'Mapped CFD symbols for MT5 brokers and checked account data during the migration from Leverate.'
    ],
    tags: ['Trading QA', 'EA logic', 'SQL', 'Python', 'MT5 symbol mapping', 'Data migration']
  }
]

const logistics = {
  id: 'logistics',
  category: 'Data science',
  company: 'Aymakan',
  title: 'Delivery performance',
  caption: 'Power BI reporting across eight departments and an analysis of on-time delivery by transport mode.',
  summary: 'A late delivery can be a one-off delay or part of a wider capacity problem. I built a Power BI dashboard for Aymakan so the operations team could compare weekly performance against targets and narrow the view to a single department.',
  did: [
    'Wrote DAX measures for delivery success, average lead time and capacity utilization.',
    'Compared weekly results with targets and the preceding week to highlight changes.',
    'Added department drill-downs so teams could investigate where performance diverged from the overall trend.'
  ],
  tags: ['Power BI', 'DAX', 'KPI design', 'Logistics'],
  theme: 'apricot',
  report: 'logistics'
}
const helpdesk = {
  id: 'helpdesk',
  category: 'Data science',
  company: 'Helpdesk analytics',
  title: 'Support quality & SLA',
  caption: 'Power BI service reporting and an interactive analysis of reopened and reassigned tickets by priority.',
  summary: 'A ticket can meet its deadline and still come back to the queue. I extended a Power BI dashboard to show how often issues stayed resolved alongside the usual service-level metrics.',
  did: [
    'Used DAX RANKX to compare agent performance within the selected reporting period.',
    'Tracked service-level agreement (SLA) compliance over time and added a view of reopened tickets.',
    'Included first-contact resolution to identify issues that needed additional follow-up.'
  ],
  tags: ['Power BI', 'DAX', 'RANKX', 'Service analytics'],
  theme: 'lilac',
  report: 'helpdesk'
}

const web3 = {
  id: 'smart-contracts', category: 'Blockchain', company: 'Interware', theme: 'sand',
  title: 'Smart contracts & DeFi',
  caption: 'Tokens, staking, an NFT marketplace and a bridge connecting Ethereum, Polygon and BSC.',
  summary: 'I developed more than 50 production smart contracts at Interware. My work ranged from token sales and staking to automated market makers, yield farming and cross-chain transfers.',
  did: [
    'Built contracts for token distribution, airdrops and an NFT marketplace. Reduced Polygon transaction costs by up to 70%.',
    'Wrote Hardhat regression tests to check that unauthorized mint attempts reverted without changing the token supply.',
    'Helped build a centralized exchange and its token. Tested deposits, withdrawals and swaps, and reconciled balances in SQL.',
    'Developed chaincode for a private Hyperledger Fabric supply chain network and set up private Geth networks.'
  ],
  tags: ['Solidity', 'OpenZeppelin', 'Hardhat', 'Truffle', 'Chainlink', 'Hyperledger Fabric']
}
const [workspace, bot, trading] = caseStudies
export const projects = [
  { ...workspace, category: 'Trading & QA', theme: 'sage', caption: 'A single view of trading volume, commissions and partner performance across five exchanges.' },
  logistics,
  web3,
  { ...trading, category: 'Trading & QA', theme: 'blue', caption: 'Trading logic, order execution and release testing across web, mobile and the broker back office.' },
  helpdesk,
  { ...bot, category: 'Trading & QA', theme: 'stone', caption: 'An automated futures trading system with exchange API connections and trade-level reporting.' }
]

export const jobs = [
  {
    current: true,
    when: 'Nov 2026 to present',
    title: 'Technical Lead',
    where: 'SM7X, remote',
    points: [
      'Built the BD Workspace that tracks volume, commissions, traders and KOLs across five exchanges.',
      'Built the trading bot at bot.sm7x.com and the company website, sm7x.com.'
    ]
  },
  {
    when: 'Jan 2020 to Nov 2026',
    title: 'Blockchain Developer & QA Engineer',
    where: 'Interware Pvt Ltd, Lahore',
    points: [
      'Developed smart contracts for DeFi, NFTs, cross-chain transfers and enterprise supply chains.',
      'From 2022, tested exchange workflows, trading logic and payment integrations on Dtrader and a crypto exchange.',
      'Wrote specifications, acceptance criteria and client reports for trading features and migrations.'
    ]
  }
]

export const education = [
  { when: '2020 to 2023', title: 'BS Data Science', text: 'Superior University, Lahore' },
  { when: 'Certificates', title: 'Google Data Analytics', text: 'Also IBM Data Analytics with Excel and R' },
  { when: '2022', title: 'Blockchain Development Bootcamp', text: 'Pakistan Blockchain Council' }
]

export const skills = [
  { name: 'Exchange and trading', tags: ['Deposits and withdrawals', 'Order execution', 'Margin and P&L', 'SL/TP', 'Hedging and netting', 'EA logic', 'Trading bots', 'Exchange APIs', 'Affiliate commissions', 'Payment gateways', 'Pine Script'] },
  { name: 'Testing', tags: ['Test plans and cases', 'End-to-end testing', 'API testing', 'Postman', 'SQL checks', 'Chai/Mocha', 'Slither', 'Mythril'] },
  { name: 'Business analysis', tags: ['Specifications', 'User stories', 'Acceptance criteria', 'Workflows', 'KPI design', 'Data mapping'] },
  { name: 'Web3', tags: ['Solidity', 'OpenZeppelin', 'ERC-20/721/1155', 'Hardhat', 'Truffle', 'ethers.js', 'Web3.js', 'Ethereum', 'Polygon', 'BSC', 'IPFS'] },
  { name: 'Data science & BI', tags: ['Power BI', 'DAX', 'SQL', 'Python', 'Pandas', 'PostgreSQL', 'Salesforce reporting', 'Redash'] },
  { name: 'Development', tags: ['Vue.js', 'React', 'TypeScript', 'Node.js', 'Docker', 'Linux', 'Git'] }
]
