// All site content lives here, so updating the site means editing this file.

export const profile = {
  name: 'Muhammad Aqeel',
  location: 'Lahore, Pakistan',
  role: 'Technical lead at SM7X',
  email: 'muhammad.aqeel0910@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muhammad-aqeel-87b00a1a1',
  domain: 'muhammadaqeel.dev'
}

export const cvs = [
  { label: 'Blockchain developer CV', file: '/cv/Muhammad_Aqeel_CV_Blockchain_Developer.pdf' },
  { label: 'Exchange QA CV', file: '/cv/Muhammad_Aqeel_CV_Exchange_QA.pdf' },
  { label: 'Business analyst CV', file: '/cv/Muhammad_Aqeel_CV_Business_Analyst_Trading.pdf' }
]

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' }
]

// Career blocks drawn in the hero, oldest first.
export const chain = [
  { year: '2020', company: 'Interware', role: 'Blockchain dev' },
  { year: '2022', company: 'Interware', role: 'Exchange QA' },
  { year: '2026', company: 'SM7X', role: 'Technical lead', now: true }
]

export const facts = [
  { value: '6+ years', label: 'in crypto' },
  { value: '50+', label: 'smart contracts in production' },
  { value: '95%+', label: 'test coverage on contract suites' },
  { value: 'Up to 70%', label: 'lower gas on Polygon' },
  { value: '5', label: 'exchange partners in one dashboard' },
  { value: '4', label: 'chains: Ethereum, Polygon, BSC, Hyperledger' }
]

export const featured = {
  dashboard: {
    tag: 'Latest',
    title: 'SM7X BD Workspace',
    text: 'A dashboard for the CEO and BD team to see trading volume, affiliate commissions, active traders and KOL performance across five exchange partners in one place.',
    points: [
      'Defined the KPI model: volume and commission trends, exchange breakdown, payables',
      'Modules for KOL roster, outreach, attribution, commissions and partner pipeline',
      'Pulled affiliate data from Bybit, MEXC, BingX, Bitget and LBank into one view'
    ],
    modules: ['Overview', 'KOL roster', 'Outreach', 'Attribution', 'Commissions', 'Partners', 'Reports'],
    exchanges: ['All exchanges', 'Bybit', 'MEXC', 'BingX', 'Bitget', 'LBank'],
    kpis: [
      { label: 'Volume', width: 78 },
      { label: 'Commission', width: 56 },
      { label: 'Traders', width: 68 }
    ],
    bars: [34, 48, 42, 58, 52, 66, 61, 74, 70, 84, 79, 94],
    note: 'Illustration of the layout. Real figures stay private.'
  },
  bot: {
    tag: 'Live product',
    title: 'SM7X trading bot',
    text: 'Users connect their own exchange API keys, start or stop automated trading, and track win rate, net P&L and every closed trade. Funds never leave their exchange account.',
    points: [
      "Exchange connection through each user's own API keys",
      'One switch to start or stop the strategy',
      'Results page with win rate, net P&L and trade history'
    ],
    link: { label: 'Visit bot.sm7x.com', href: 'https://bot.sm7x.com' },
    trades: [
      { side: 'Long', width: 80 },
      { side: 'Short', width: 62 },
      { side: 'Long', width: 72 }
    ],
    curve: [96, 88, 92, 74, 78, 60, 64, 44, 50, 30, 22],
    note: 'Illustration of the layout, not live results.'
  }
}

export const projects = [
  {
    icon: 'exchange',
    title: 'Centralized crypto exchange and exchange token',
    meta: 'Interware, blockchain developer and QA',
    short: 'Helped build a centralized exchange and its token, tested deposits, withdrawals, swaps and trading end to end, and supported listing outreach to OKX and KuCoin.',
    details: [
      { h: 'Testing', p: 'Wrote test plans and cases, validated transaction and balance calculations against business rules, and checked data with SQL.' },
      { h: 'Payments', p: 'Helped integrate gateways for cards and e-wallets, open banking and bank transfers, and non-custodial crypto processing.' },
      { h: 'Growth', p: 'Market research, token marketing guidance, and a task-based community campaign on a quest platform.' }
    ],
    tools: 'SQL, Postman, test plans and cases, Solidity, OpenZeppelin'
  },
  {
    icon: 'candles',
    title: 'Dtrader trading platform: logic and QA',
    meta: 'Interware, trading platform QA',
    short: 'Tested pricing, spreads, order execution, P&L and automation on new releases, and designed Expert Advisor logic with stop-loss, take-profit, hedging and netting.',
    details: [
      { h: 'Fixes that mattered', p: 'Found and corrected netting-mode position calculations, and fixed an indicator-driven EA strategy.' },
      { h: 'Broker data', p: 'Mapped CFD symbols between systems for MT5 brokers and supported a migration from the Leverate platform, with client-facing issue reports.' }
    ],
    tools: 'trading platform testing, EA logic, data mapping, Python'
  },
  {
    icon: 'network',
    title: 'Enterprise supply chain on Hyperledger Fabric',
    meta: 'Interware, blockchain developer',
    short: 'A private network for supply chain tracking and verification, with chaincode and multi-organization consensus.',
    details: [
      { h: 'Network', p: 'Channel configuration and peer and orderer setup for enterprise clients.' },
      { h: 'Private chains', p: 'Also deployed private Geth networks with custom genesis and consensus, and migrated apps to Ethereum, Polygon and BSC.' }
    ],
    tools: 'Hyperledger Fabric, chaincode, Geth, Docker'
  },
  {
    icon: 'code',
    title: 'Smart contracts, DeFi and NFTs',
    meta: 'Interware, blockchain developer, 2020 to 2026',
    short: '50+ production contracts for token sales, pre-sales, airdrops and staking, plus AMMs, yield farming, an NFT marketplace and a cross-chain bridge.',
    details: [
      { h: 'DeFi', p: 'Automated market makers, yield farming and liquidity pools, and a yield aggregator with vault strategies and gas-optimized compounding.' },
      { h: 'NFTs', p: 'Marketplace with minting, trading and auctions, IPFS metadata and royalties, plus dynamic on-chain NFTs.' },
      { h: 'Cross-chain and Layer 2', p: 'Bridge between Ethereum, Polygon and BSC with atomic swaps and multi-signature checks. Cut Polygon transaction costs by up to 70%.' },
      { h: 'Testing and security', p: 'Hardhat and Truffle suites with 95%+ coverage, reviews with Slither, Mythril and MythX, and CI/CD deployment.' }
    ],
    tools: 'Solidity, OpenZeppelin, ERC-20/721/1155, Hardhat, Truffle, Chainlink, React, ethers.js'
  },
  {
    icon: 'chart',
    title: 'Logistics KPI and SLA dashboards',
    meta: 'Power BI, for Aymakan',
    short: 'Delivery success, lead times and capacity, with drill-down across eight departments.',
    details: [
      { h: 'Design', p: 'DAX-generated HTML and SVG cards for a cleaner layout than standard visuals.' },
      { h: 'Reporting', p: 'Automated much of the reporting so managers get the numbers without manual work.' }
    ],
    tools: 'Power BI, DAX, SQL'
  }
]

export const jobs = [
  {
    current: true,
    when: 'Nov 2026 to present',
    title: 'Technical lead',
    where: 'SM7X, remote',
    points: [
      'Built the BD Workspace dashboard tracking volume, commissions, traders and KOLs across five exchanges.',
      'Built the trading bot at bot.sm7x.com and the company website, sm7x.com.'
    ]
  },
  {
    when: 'Jan 2020 to Nov 2026',
    title: 'Blockchain developer, with exchange QA from 2022',
    where: 'Interware Pvt Ltd, Lahore',
    points: [
      'Smart contracts, DeFi, NFT, cross-chain and enterprise blockchain work.',
      'Exchange and Dtrader trading platform testing, trading logic and payment integrations.',
      'Market research and listing outreach for the exchange token.'
    ]
  }
]

// Skill layers, top of the stack first.
export const skills = [
  {
    name: 'Exchange and trading', note: 'Where users trade', hot: true,
    tags: ['Deposits and withdrawals', 'Swaps', 'Order execution', 'P&L', 'SL/TP', 'Hedging and netting', 'EA logic', 'Trading bots', 'Exchange APIs', 'Affiliate commissions', 'Payment gateways', 'Pine Script']
  },
  {
    name: 'Business analysis', note: 'Turning needs into specs',
    tags: ['Specifications', 'User stories', 'Acceptance criteria', 'Workflow diagrams', 'KPI design', 'Requirements', 'Data mapping', 'Data migration']
  },
  {
    name: 'Web3 apps', note: 'What users touch',
    tags: ['Vue.js', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'ethers.js', 'Web3.js', 'MetaMask', 'WalletConnect', 'RainbowKit']
  },
  {
    name: 'Smart contracts', note: 'The logic on-chain',
    tags: ['Solidity', 'OpenZeppelin', 'ERC-20', 'ERC-721', 'ERC-1155', 'Uniswap', 'AMMs', 'Staking', 'Yield farming', 'Hardhat', 'Truffle', 'Remix', 'Chainlink']
  },
  {
    name: 'Testing and security', note: 'Making sure it holds',
    tags: ['Test plans and cases', 'End-to-end testing', 'Calculation checks', 'Postman', 'Chai/Mocha', 'Slither', 'Mythril', 'MythX', 'Gas profiling']
  },
  {
    name: 'Networks and nodes', note: 'Where it runs',
    tags: ['Ethereum', 'Polygon', 'BSC', 'Arbitrum', 'Optimism', 'Hyperledger Fabric', 'Geth', 'Alchemy', 'Infura', 'QuickNode', 'The Graph']
  },
  {
    name: 'Infrastructure', note: 'Shipping and storage',
    tags: ['Node.js', 'Git', 'GitHub', 'Docker', 'Linux', 'CI/CD', 'IPFS', 'Pinata', 'Arweave']
  },
  {
    name: 'Data', note: 'How the business sees it',
    tags: ['Python', 'Pandas', 'NumPy', 'SQL', 'Power BI', 'DAX', 'Data scraping', 'Visualization']
  }
]

export const education = [
  { when: '2020 to 2023', title: 'BSc Data Science', text: 'Superior University, Lahore' },
  { when: 'Certificate', title: 'Google Data Analytics', text: 'Professional Certificate. Also IBM Data Analytics with Excel and R.' },
  { when: '2022', title: 'Blockchain Development Bootcamp', text: 'Pakistan Blockchain Council' }
]
