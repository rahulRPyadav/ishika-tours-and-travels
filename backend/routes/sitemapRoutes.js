const express = require('express');
const router = express.Router();
const Tour = require('../models/Tour');

const SITE_URL = 'https://www.ishikatoursandtravels.com';

const escapeXml = (value) =>
  String(value).replace(/[<>&'"]/g, (char) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;',
  })[char]);

const staticPages = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about', priority: '0.7', changefreq: 'monthly' },
  { path: '/tours', priority: '0.9', changefreq: 'weekly' },
  { path: '/cabs', priority: '0.8', changefreq: 'monthly' },
  { path: '/book-cab', priority: '0.8', changefreq: 'monthly' },
  { path: '/testimonials', priority: '0.6', changefreq: 'monthly' },
  { path: '/contact', priority: '0.7', changefreq: 'monthly' },
];

router.get('/sitemap.xml', async (_req, res) => {
  try {
    const tours = await Tour.find()
      .select('slug updatedAt')
      .sort({ createdAt: -1 })
      .lean();

    const staticUrls = staticPages.map((page) => `
  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`);

    const tourUrls = tours.map((tour) => {
      const lastmod = tour.updatedAt
        ? new Date(tour.updatedAt).toISOString().split('T')[0]
        : null;

      return `
  <url>
    <loc>${escapeXml(`${SITE_URL}/tours/${encodeURIComponent(tour.slug)}`)}</loc>
    ${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticUrls, ...tourUrls].join('')}
</urlset>`;

    res.set('Content-Type', 'application/xml; charset=utf-8');
    res.set('Cache-Control', 'public, max-age=300');
    return res.status(200).send(xml);
  } catch (error) {
    console.error('Sitemap generation failed:', error.message);
    return res.status(500).send('Unable to generate sitemap.');
  }
});

module.exports = router;