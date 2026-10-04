export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hingeout.com';
  const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  const cleanBaseUrl = rawApiUrl.replace(/\/api\/?$/, '');
  const apiUrl = `${cleanBaseUrl}/api`;

  let jobsSitemap = [];

  try {
    const res = await fetch(`${apiUrl}/jobs?limit=100`, { cache: 'no-store' });
    const data = await res.json();
    if (data.success && Array.isArray(data.data)) {
      jobsSitemap = data.data.map((job) => ({
        url: `${baseUrl}/jobs/${job.slug}`,
        lastModified: new Date(job.updatedAt || job.postedDate || Date.now()),
        changeFrequency: 'daily',
        priority: 0.8,
      }));
    }
  } catch (err) {
    console.error('Error generating sitemap:', err.message);
  }

  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/jobs`,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  return [...staticPages, ...jobsSitemap];
}
