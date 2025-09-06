// Axios client with Bearer token injection
const axios = require('axios');

const baseURL = process.env.API_BASE_URL || 'http://localhost:3000';
const timeout = Number(process.env.REQUEST_TIMEOUT_MS || 10000);
const token = process.env.API_TOKEN;

const api = axios.create({ baseURL, timeout });

api.interceptors.request.use((config) => {
  if (token) {
    config.headers = config.headers || {};
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  config.headers = config.headers || {};
  if (!config.headers['Content-Type']) {
    config.headers['Content-Type'] = 'application/json';
  }
  return config;
});

function formatAxiosError(err) {
  if (!err) return 'Unknown error';
  if (err.response) {
    const { status, statusText, data } = err.response;
    return [
      `HTTP ${status} ${statusText}`,
      `URL: ${err.config && err.config.url}`,
      `Response data: ${typeof data === 'string' ? data : JSON.stringify(data, null, 2)}`,
    ].join('\n');
  }
  if (err.request) {
    return `No response received. Request made to: ${err.config && err.config.url}`;
  }
  return `Request setup error: ${err.message}`;
}

module.exports = { api, formatAxiosError };
