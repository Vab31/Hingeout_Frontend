const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const cleanBaseUrl = rawApiUrl.replace(/\/api\/?$/, '');
const API_URL = `${cleanBaseUrl}/api`;

// ── Auth Token Helper ────────────────────────────────────
export const getAuthToken = () => {
  if (typeof window === 'undefined') return '';
  const fromStorage = localStorage.getItem('authToken') || localStorage.getItem('token');
  if (fromStorage) return fromStorage;

  const match = document.cookie.match(/(?:^|;\s*)authToken=([^;]*)/);
  return match ? match[1] : '';
};

// ── Auth ──────────────────────────────────────────────────
export const adminLogin = async (credentials) => {
  const res = await fetch(`${API_URL}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  return res.json();
};

export const sendJobLink = async (jobData, token = getAuthToken()) => {
  const res = await fetch(`${API_URL}/admin/send-job`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(jobData),
  });
  return res.json();
};

// ── Public Jobs API ───────────────────────────────────────
export const fetchPublicJobs = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  const res = await fetch(`${API_URL}/jobs?${queryString}`, { cache: 'no-store' });
  return res.json();
};

export const fetchPublicJobBySlug = async (slug) => {
  const res = await fetch(`${API_URL}/jobs/${slug}`, { cache: 'no-store' });
  return res.json();
};

// ── Admin Job Management API ──────────────────────────────
export const fetchAdminJobs = async (token = getAuthToken(), params = {}) => {
  const authToken = typeof token === 'string' && token ? token : getAuthToken();
  const queryString = new URLSearchParams(params).toString();
  const res = await fetch(`${API_URL}/admin/jobs?${queryString}`, {
    headers: { Authorization: `Bearer ${authToken}` },
    cache: 'no-store',
  });
  return res.json();
};

export const fetchReviewQueue = async (token = getAuthToken(), params = {}) => {
  const authToken = typeof token === 'string' && token ? token : getAuthToken();
  const queryString = new URLSearchParams(params).toString();
  const res = await fetch(`${API_URL}/admin/jobs/review?${queryString}`, {
    headers: { Authorization: `Bearer ${authToken}` },
    cache: 'no-store',
  });
  return res.json();
};

export const publishJob = async (jobId, token = getAuthToken()) => {
  const authToken = typeof token === 'string' && token ? token : getAuthToken();
  const res = await fetch(`${API_URL}/admin/jobs/${jobId}/publish`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${authToken}` },
  });
  return res.json();
};

export const rejectJob = async (jobId, token = getAuthToken()) => {
  const authToken = typeof token === 'string' && token ? token : getAuthToken();
  const res = await fetch(`${API_URL}/admin/jobs/${jobId}/reject`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${authToken}` },
  });
  return res.json();
};

export const expireJob = async (jobId, token = getAuthToken()) => {
  const authToken = typeof token === 'string' && token ? token : getAuthToken();
  const res = await fetch(`${API_URL}/admin/jobs/${jobId}/expire`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${authToken}` },
  });
  return res.json();
};

// ── Job Ingestion API ─────────────────────────────────────
export const importTelegramPost = async (data, token = getAuthToken()) => {
  const authToken = typeof token === 'string' && token ? token : getAuthToken();
  const res = await fetch(`${API_URL}/admin/jobs/import-telegram`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const importSourceUrl = async (data, token = getAuthToken()) => {
  const authToken = typeof token === 'string' && token ? token : getAuthToken();
  const res = await fetch(`${API_URL}/admin/jobs/import-url`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const createAdminJob = async (jobData, token = getAuthToken()) => {
  const authToken = typeof token === 'string' && token ? token : getAuthToken();
  const res = await fetch(`${API_URL}/admin/jobs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    body: JSON.stringify(jobData),
  });
  return res.json();
};

// ── Job Sources API ───────────────────────────────────────
export const fetchJobSources = async (token = getAuthToken()) => {
  const authToken = typeof token === 'string' && token ? token : getAuthToken();
  const res = await fetch(`${API_URL}/job-sources`, {
    headers: { Authorization: `Bearer ${authToken}` },
    cache: 'no-store',
  });
  return res.json();
};

export const createJobSource = async (sourceData, token = getAuthToken()) => {
  const authToken = typeof token === 'string' && token ? token : getAuthToken();
  const res = await fetch(`${API_URL}/job-sources`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    body: JSON.stringify(sourceData),
  });
  return res.json();
};

export const triggerSourceCrawl = async (sourceId, token = getAuthToken()) => {
  const authToken = typeof token === 'string' && token ? token : getAuthToken();
  const res = await fetch(`${API_URL}/job-sources/${sourceId}/crawl`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${authToken}` },
  });
  return res.json();
};

// ── Admin Analytics API ───────────────────────────────────
export const fetchAdminAnalytics = async (token = getAuthToken()) => {
  const authToken = typeof token === 'string' && token ? token : getAuthToken();
  const res = await fetch(`${API_URL}/admin/jobs/analytics`, {
    headers: { Authorization: `Bearer ${authToken}` },
    cache: 'no-store',
  });
  return res.json();
};