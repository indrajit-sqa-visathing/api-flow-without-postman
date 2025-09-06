// API endpoint builders
const BASE = '/account-distribution-cash-in';

module.exports = {
  list: () => `${BASE}?limit=10&page=1`,
  create: () => `${BASE}`,
  byId: (id) => `${BASE}/${encodeURIComponent(id)}`,
  patch: (id) => `${BASE}/${encodeURIComponent(id)}`,
  balances: (distributionType) => `${BASE}/all-distributions-balance/${encodeURIComponent(distributionType)}`,
};
