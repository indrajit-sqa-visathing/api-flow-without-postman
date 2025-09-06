# API Flow Tests - Account Distribution Cash In

This project replicates your Postman flow in pure JavaScript (Axios + Jest).

## Endpoints Covered
- GET /account-distribution-cash-in?limit=10&page=1
- POST /account-distribution-cash-in
- GET /account-distribution-cash-in/{id}
- PATCH /account-distribution-cash-in/{id}
- GET /account-distribution-cash-in/all-distributions-balance/{distributionType}

## How to Use

### 1. Add GitHub Secrets
Go to: **Settings → Secrets and variables → Actions**  
Add:
- `API_BASE_URL` → https://vt-bangladesh.uniclienttechnologies.com/api/v1/internal
- `API_TOKEN` → your JWT bearer token (without "Bearer ")
- `DISTRIBUTION_TYPE` → DEPARTMENT
- (optional) `REQUEST_TIMEOUT_MS` → 15000

### 2. Local Run
```bash
cp .env.example .env   # edit with your values
npm install
npm test
```

### 3. GitHub Actions
Push to `main` or open a PR → GitHub Actions will run `api-tests.yml` automatically.

