// End-to-end test for Account Distribution Cash In (from Postman collection)

if (!process.env.CI) {
  require('dotenv').config();
}

const { api, formatAxiosError } = require('../src/client');
const endpoints = require('../src/endpoints');

jest.setTimeout(30000);

function expect2xx(status) {
  expect(status).toBeGreaterThanOrEqual(200);
  expect(status).toBeLessThan(300);
}

function extractId(data) {
  if (!data) return null;
  if (typeof data === 'object') {
    if ('id' in data) return data.id;
    if (data.data && typeof data.data === 'object' && 'id' in data.data) return data.data.id;
  }
  return null;
}

// Payloads copied from Postman collection
function buildCreatePayload() {
  return {
    distributionType: "DEPARTMENT",
    amount: 5000,
    paymentMethod: "CASH",
    paymentDetails: {
      trackId: "TXN-12345",
      paymentFrom: "01710200000",
      transactionTime: "2025-09-03T05:05:37.531Z",
      note: "Flow test transaction"
    },
    expenseHead: 3,
    expenseSubHead: 2,
    department: 1,
    description: "Created via Postman Flow",
    remarks: "Budget check"
  };
}

function buildPatchPayload() {
  return {
    paymentDetails: {
      trackId: "Transaction Id",
      paymentFrom: "01710000000",
      transactionTime: "2025-09-03T05:05:37.565Z",
      note: "Some Notes"
    },
    description: "Logistics Purchase",
    remarks: "Budget over"
  };
}

describe('Account Distribution Cash In API Flow', () => {
  test('Full flow', async () => {
    const distributionType = process.env.DISTRIBUTION_TYPE || 'DEPARTMENT';

    // 1. GET list
    let res;
    try { res = await api.get(endpoints.list()); }
    catch (err) { throw new Error('GET list failed:\n' + formatAxiosError(err)); }
    expect2xx(res.status);

    // 2. POST create
    const createBody = buildCreatePayload();
    try { res = await api.post(endpoints.create(), createBody); }
    catch (err) { throw new Error('POST create failed:\n' + formatAxiosError(err)); }
    expect2xx(res.status);
    const id = extractId(res.data);
    expect(id).toBeTruthy();

    // 3. GET by id
    try { res = await api.get(endpoints.byId(id)); }
    catch (err) { throw new Error('GET by id failed:\n' + formatAxiosError(err)); }
    expect2xx(res.status);

    // 4. PATCH update
    const patchBody = buildPatchPayload();
    try { res = await api.patch(endpoints.patch(id), patchBody); }
    catch (err) { throw new Error('PATCH failed:\n' + formatAxiosError(err)); }
    expect2xx(res.status);

    // 5. GET by id again
    try { res = await api.get(endpoints.byId(id)); }
    catch (err) { throw new Error('GET by id after patch failed:\n' + formatAxiosError(err)); }
    expect2xx(res.status);

    // 6. GET balances
    try { res = await api.get(endpoints.balances(distributionType)); }
    catch (err) { throw new Error('GET balances failed:\n' + formatAxiosError(err)); }
    expect2xx(res.status);

    // 7. Final GET list
    try { res = await api.get(endpoints.list()); }
    catch (err) { throw new Error('Final GET list failed:\n' + formatAxiosError(err)); }
    expect2xx(res.status);
  });
});
