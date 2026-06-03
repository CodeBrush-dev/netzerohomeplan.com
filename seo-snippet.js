// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.netzerohomeplan.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.netzerohomeplan.com/","title_tag":"Net Zero Homes & Affordable House Plans | Net Zero Home Plan","meta_description":"Affordable Net Zero Homes with energy efficient plans, recycled materials and zero carbon footprint for sustainable family living."},{"page_url":"https://www.netzerohomeplan.com/about","title_tag":"Passive Home Design & Net Zero Homes | Net Zero Home Plan","meta_description":"Learn how our passive home design and eco friendly construction create sustainable Net Zero Homes with zero carbon footprint and off-grid options."},{"page_url":"https://www.netzerohomeplan.com/contact","title_tag":"Contact Net Zero Homes & House Plans | Net Zero Home Plan","meta_description":"Contact Net Zero Home Plan for questions about Net Zero Homes, affordable house plans, family home plans and sustainable building designs."},{"page_url":"https://www.netzerohomeplan.com/plans","title_tag":"Affordable Net Zero Homes & Family Home Plans | Net Zero Home Plan","meta_description":"Browse affordable Net Zero Homes and family home plans. Energy efficient, eco friendly construction with zero carbon footprint and passive home design."},{"page_url":"https://www.netzerohomeplan.com/standard","title_tag":"Net Zero Standard Models & Family Home Plans | Net Zero Home Plan","meta_description":"Shop standard Net Zero Homes construction plans. Affordable, energy efficient family home plans with sustainable building designs and eco friendly details."},{"page_url":"https://www.netzerohomeplan.com/product-page/1845sf-s","title_tag":"1845SF-S Net Zero Home Plan | Energy Efficient Family Home","meta_description":"1845SF-S Net Zero Home: 4 bed, 3 bath family home plan with eco friendly construction, recycled materials and energy efficient passive home design."},{"page_url":"https://www.netzerohomeplan.com/product-page/2121sf-s","title_tag":"2121SF-S Net Zero Home Plan | Energy Efficient Family Home","meta_description":"2121SF-S Net Zero Home: 5 bed, 3 bath family home plan with eco friendly construction, recycled materials and energy efficient passive home design."},{"page_url":"https://www.netzerohomeplan.com/product-page/1230sf-s","title_tag":"1230SF-S Net Zero Home Plan | Affordable Family Home","meta_description":"1230SF-S Net Zero Home: 3 bed, 2 bath affordable family home plan with eco friendly construction and energy efficient, sustainable design."},{"page_url":"https://www.netzerohomeplan.com/product-page/1460sf-s","title_tag":"1460SF-S Net Zero Home Plan | Affordable Family Home","meta_description":"1460SF-S Net Zero Home: 3 bed, 2 bath affordable family home plan with eco friendly construction and energy efficient, sustainable design."}],"keywords":["Net Zero Homes","Eco Friendly Construction","Affordable House Plans","Sustainable Building Designs","Passive Home Design","Off-Grid Homes","Energy Efficient Homes","Family Home Plans","Recycled Materials Homes","Zero Carbon Footprint"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.netzerohomeplan.com/#organization",
  "name": "Net Zero Home Plan",
  "url": "https://www.netzerohomeplan.com/",
  "logo": "https://static.wixstatic.com/media/7233b9_f267495d70da49eeb80d75c813588f8d%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/7233b9_f267495d70da49eeb80d75c813588f8d%7Emv2.jpg",
  "image": [
    "https://static.wixstatic.com/media/7233b9_f267495d70da49eeb80d75c813588f8d%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/7233b9_f267495d70da49eeb80d75c813588f8d%7Emv2.jpg",
    "https://static.wixstatic.com/media/9b399e_3349ce6bba1c47b8a9b2d21c47164d4d~mv2.png/v1/fill/w_447,h_272,q_90,enc_avif,quality_auto/9b399e_3349ce6bba1c47b8a9b2d21c47164d4d~mv2.png",
    "https://static.wixstatic.com/media/7233b9_58d583f3be38402990cd837349e849a5~mv2.jpg/v1/fill/w_447,h_272,q_90,enc_avif,quality_auto/7233b9_58d583f3be38402990cd837349e849a5~mv2.jpg"
  ],
  "description": "Net Zero Home Plan offers affordable, sustainable net zero home construction plans for 3 to 5 bedroom homes, using passive design, recycled materials and energy-efficient systems to achieve a true zero carbon footprint.",
  "sameAs": [],
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Net zero home construction plans (3 to 5 bedroom models)",
      "description": "Complete PDF construction plan sets for Net Zero Home Plan's most popular 3–5 bedroom models, including architectural, structural, MEP and detail drawings for standard and contemporary designs.",
      "price": "15.00",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "url": "https://www.netzerohomeplan.com/plans"
    }
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "customer support",
      "url": "https://www.netzerohomeplan.com/contact"
    }
  ],
  "hasFAQPage": {
    "@type": "FAQPage",
    "@id": "https://www.netzerohomeplan.com/about#faq",
    "url": "https://www.netzerohomeplan.com/about",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can I build your plans anywhere?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. By using passive design principles these houses operate efficiently on the equator to the poles. They also meet the latest International Building Codes, so they can be built practically anywhere in the entire world."
        }
      },
      {
        "@type": "Question",
        "name": "Is this technology tried and tested?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The system uses everyday products that are accessible everywhere. It relies on tried and tested materials that have a long history of testing, certifications and known attributes. If you choose the option of using ferrocement – this form of concrete was first produced in 1932 and is used extensively throughout the world."
        }
      },
      {
        "@type": "Question",
        "name": "How much will it cost to build a home?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "House construction costs are dependent on where the house is built; the level of finishes selected like countertops, flooring, plumbing and kitchen appliances, molding and trim; size and complexity of the home; and the cost of the land. The home plans being offered have been constructed in Florida with construction only costs of between $150,000 - $200,000 (using 2023 pricing)."
        }
      },
      {
        "@type": "Question",
        "name": "Is my credit card information secure?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Net Zero Home Plan does not store your credit card information on its servers. It uses industry standard encryption to send your credit card information to a PCI compliant gateway processor."
        }
      },
      {
        "@type": "Question",
        "name": "What happens if I purchase?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "After placing your order you'll receive an email confirmation from Net Zero House Plans with shipping or downloading information."
        }
      },
      {
        "@type": "Question",
        "name": "How is the total living square footage determined?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Total living square footage includes only the heated and air conditioned area of the house and does not include the garage, porch or lanai areas. All areas are shown on the website."
        }
      },
      {
        "@type": "Question",
        "name": "Why does my browser show 'Download Blocked as Unsafe' when I try to download the zipped file?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "When your browser blocks a download due to safety concerns, it is likely because the file could potentially harm your computer or contains malicious software. To proceed, hover over the alert message, click the three dots, choose \"Keep\" and then confirm \"Keep anyway\" if prompted. Only download files from trusted sources."
        }
      },
      {
        "@type": "Question",
        "name": "What should I do if I did not receive the payment confirmation or download link?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Check your email account's spam folder, as your email service might have filtered incoming messages from the store as spam. If you find them, mark them as \"Not Spam\" to move them to your inbox and help ensure future messages are delivered correctly."
        }
      }
    ]
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.netzerohomeplan.com/search?query={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
