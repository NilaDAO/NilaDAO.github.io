export const user = {
  name: 'Rajan Kumar',
  address: '0x71C7...F4e2',
  union: { name: 'Nilakkal Growers Union', rep: 'Maria Joseph' },
};

export const tokens = [
  { symbol: 'nIN',  name: 'Nila IN',      balance: 2450.5,  usd: 2450.5,  type: 'ERC20'   },
  { symbol: 'USDC', name: 'USD Coin',     balance: 820.0,   usd: 820.0,   type: 'ERC20'   },
  { symbol: 'NILA', name: 'Nila Token',   balance: 150.25,  usd: 130.72,  type: 'ERC20'   },
  { symbol: 'FT',   name: 'Rice Token',   balance: 12,      usd: null,    type: 'ERC1155', crop: 'Rice' },
];

export const investments = {
  totalInvested: 12000,
  totalRewards:  450,
  apr:           4.2,
  capRate:       0.72,
  funds: [
    { name: 'Rice Growing Fund',      tvl: 45200, apr: 4.2, filled: 78, crop: 'Rice'    },
    { name: 'Coconut Cultivation',    tvl: 22100, apr: 3.8, filled: 45, crop: 'Coconut' },
    { name: 'Banana Micro-Finance',   tvl: 8900,  apr: 5.1, filled: 91, crop: 'Banana'  },
  ],
};

export const loan = {
  outstanding:  1500,
  rateBP:       640,
  dueDate:      new Date('2026-06-15').getTime(),
  crop:         'Rice',
  loanType:     'Harvest Loan',
  confirmed:    true,
  drawdownTs:   1n,
};

export const field = {
  farmname:    'Green Valley Farm',
  area_ha:     1.2,
  crop:        'Rice',
  stage:       'Flowering',
  health:      'Healthy',
  confidence:  87,
  lastScene:   '2026-05-08',
  yieldKgAcre: 2800,
  harvestWindow: { earliest: '2026-06-20', latest: '2026-07-05' },
  clusters: [
    { id: 1, label: 'Main Paddy Plot',  area_m2: 7200, health: 'Healthy',  confidence: 91 },
    { id: 2, label: 'North Strip',      area_m2: 2800, health: 'Stressed', confidence: 74 },
    { id: 3, label: 'Irrigation Pond',  area_m2: 1000, health: null,       confidence: null },
  ],
};
