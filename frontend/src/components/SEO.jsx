
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_NAME = 'Ishika Tour & Travels';
const SITE_URL = 'https://www.ishikatoursandtravels.com';

const SEO = ({
  title,
  description,
  path,
  image = '/travel-agency.png',
  noindex = false,
}) => {
  const location = useLocation();

  useEffect(() => {
    const pageTitle = title
      ? `${title} | ${SITE_NAME}`
      : `${SITE_NAME} | Jaipur Tour Packages & Cab Services`;

    const pageDescription =
      description ||
      'Explore tour packages and reliable cab services with Ishika Tour & Travels, Jaipur.';

    const pageUrl = `${SITE_URL}${path || location.pathname}`;
    const imageUrl = image.startsWith('http')
      ? image
      : `${SITE_URL}${image}`;

    document.title = pageTitle;

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      );

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    };

    setMeta('name', 'description', pageDescription);

    // Search engine indexing control
    setMeta(
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'
    );

    setMeta(
      'name',
      'googlebot',
      noindex ? 'noindex, nofollow' : 'index, follow'
    );

    // Open Graph
    setMeta('property', 'og:title', pageTitle);
    setMeta('property', 'og:description', pageDescription);
    setMeta('property', 'og:url', pageUrl);
    setMeta('property', 'og:image', imageUrl);
    setMeta('property', 'og:type', 'website');

    // Twitter
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', pageTitle);
    setMeta('name', 'twitter:description', pageDescription);
    setMeta('name', 'twitter:image', imageUrl);

    // Canonical URL
    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }

    canonical.setAttribute('href', pageUrl);
  }, [title, description, path, image, noindex, location.pathname]);

  return null;
};

export default SEO;
