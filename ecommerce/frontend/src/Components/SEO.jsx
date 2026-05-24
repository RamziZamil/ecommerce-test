import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE } from "../config/site";

const SEO = ({ title, description, keywords, image, type = "website" }) => {
  const location = useLocation();
  const baseUrl = SITE.url;
  const defaultTitle = `${SITE.name} — ${SITE.tagline}`;

  useEffect(() => {
    document.title = title || defaultTitle;

    const updateMetaTag = (name, content, isProperty = false) => {
      const attribute = isProperty ? "property" : "name";
      let element = document.querySelector(`meta[${attribute}="${name}"]`);

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    updateMetaTag("title", title || defaultTitle);
    updateMetaTag("description", description || SITE.description);
    if (keywords) {
      updateMetaTag("keywords", keywords);
    }

    updateMetaTag("og:type", type, true);
    updateMetaTag("og:url", `${baseUrl}${location.pathname}`, true);
    updateMetaTag("og:title", title || defaultTitle, true);
    updateMetaTag("og:description", description || SITE.description, true);
    updateMetaTag("og:image", image || `${baseUrl}/logoMaxPower.png`, true);

    updateMetaTag("twitter:card", "summary_large_image", true);
    updateMetaTag("twitter:url", `${baseUrl}${location.pathname}`, true);
    updateMetaTag("twitter:title", title || defaultTitle, true);
    updateMetaTag("twitter:description", description || SITE.description, true);
    updateMetaTag("twitter:image", image || `${baseUrl}/logoMaxPower.png`, true);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `${baseUrl}${location.pathname}`);
  }, [title, description, keywords, image, type, location.pathname, baseUrl, defaultTitle]);

  return null;
};

export default SEO;
