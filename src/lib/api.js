const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const adminLogin = async (credentials) => {
  const res = await fetch(`${API_URL}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  return res.json();
};

export const sendJobLink = async (jobData, token) => {
  const res = await fetch(`${API_URL}/admin/send-job`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(jobData),
  });
  return res.json();
};