// All site content lives here, so updating the site means editing this file.

export const profile = {
  name: 'Muhammad Aqeel',
  title: 'Exchange QA, trading bots and Web3 developer',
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
  { label: 'Exchange QA', file: 'cv/Muhammad_Aqeel_CV_Exchange_QA.pdf' },
  { label: 'Blockchain developer', file: 'cv/Muhammad_Aqeel_CV_Blockchain_Developer.pdf' },
  { label: 'Business analyst (trading)', file: 'cv/Muhammad_Aqeel_CV_Business_Analyst_Trading.pdf' }
]

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' }
]

export const stats = [
  { value: '6+', label: 'years on exchanges, brokers and Web3' },
  { value: '50+', label: 'smart contracts in production' },
  { value: '5', label: 'exchange partners in one BD dashboard' },
  { value: '95%+', label: 'test coverage on contract suites' }
]

export const services = [
  {
    icon: 'qa',
    title: 'Exchange and trading QA',
    text: 'Deposits, withdrawals, swaps, order execution, spreads, margin and P&L, checked against the business rules and the database.'
  },
  {
    icon: 'bot',
    title: 'Trading bots and automation',
    text: 'Bots that trade through the user\'s own exchange API keys, with safe key handling, exit logic and a clear results page.'
  },
  {
    icon: 'chart',
    title: 'Dashboards and KPIs',
    text: 'Volume, commission, SLA and delivery KPIs turned into dashboards that leadership and BD teams use every day.'
  },
  {
    icon: 'chain',
    title: 'Smart contracts',
    text: 'Solidity tokens, sales, staking, DeFi and NFTs on Ethereum, Polygon and BSC, tested with Hardhat and Truffle.'
  }
]

// Case studies with real screenshots. Private details (client names,
// account numbers, user IDs and keys) are blurred in the images.
export const caseStudies = [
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
      'Defined the KPI model: volume and commission trends, volume by exchange, BD commission payable and change against the previous period.',
      'Built two views: a master dashboard for the CEO and a personal overview for each BD with targets, top KOLs and outreach.',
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
      'Built the full flow: account sign-up, exchange connection with API key and secret, start and stop, and a trades page.',
      'Blocked unsafe keys: if a key has withdrawal permission, the bot refuses to connect until it is turned off.',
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

export const moreWork = [
  {
    title: 'Centralized crypto exchange and token',
    meta: 'Interware, blockchain developer and QA',
    text: 'Helped build a centralized exchange and its token. Tested deposits, withdrawals, swaps and trading end to end, checked balances with SQL, and helped integrate card, e-wallet, open banking and bank transfer payments.',
    tags: ['SQL', 'Postman', 'Solidity', 'Payments']
  },
  {
    title: 'Smart contracts, DeFi and NFTs',
    meta: 'Interware, 2020 to 2026',
    text: '50+ production contracts for token sales, airdrops and staking, plus AMMs, yield farming, an NFT marketplace and a bridge between Ethereum, Polygon and BSC. Cut Polygon transaction costs by up to 70%.',
    tags: ['Solidity', 'OpenZeppelin', 'Hardhat', 'Truffle', 'Chainlink']
  },
  {
    title: 'Logistics KPI and SLA dashboards',
    meta: 'Power BI, for Aymakan',
    text: 'Delivery success, lead times and capacity against targets, with drill-downs across eight departments, plus a helpdesk dashboard for SLA trends, reopened tickets and agent rankings.',
    tags: ['Power BI', 'DAX', 'SQL']
  },
  {
    title: 'Enterprise supply chain on Hyperledger',
    meta: 'Interware, blockchain developer',
    text: 'A private network for supply chain tracking with chaincode and multi-organization consensus. Also ran private Geth networks with custom genesis.',
    tags: ['Hyperledger Fabric', 'Geth', 'Docker']
  }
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
    title: 'Blockchain Developer, with exchange QA from 2022',
    where: 'Interware Pvt Ltd, Lahore',
    points: [
      'Smart contracts, DeFi, NFT, cross-chain and enterprise blockchain work.',
      'Exchange and Dtrader platform testing, trading logic and payment integrations.',
      'Specifications, acceptance criteria and client reports for trading features and migrations.'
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
  { name: 'Apps and data', tags: ['Vue.js', 'React', 'TypeScript', 'Node.js', 'Python', 'Pandas', 'PostgreSQL', 'Power BI', 'DAX', 'Docker', 'Linux', 'Git'] }
]
