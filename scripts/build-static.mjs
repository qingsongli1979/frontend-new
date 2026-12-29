import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { contactZh, renderContactMain } from "./contact-content.mjs";
import { enterpriseOrder, enterpriseZh, renderEnterpriseMain } from "./enterprise-content.mjs";
import { developerOrder, developerPages, renderDeveloperDocument } from "./developer-content.mjs";
import { networkZh, renderNetworkMain } from "./network-content.mjs";
import { pricingZh, renderPricingMain } from "./pricing-content.mjs";
import { buildCatalogJson } from "./public-pricing-catalog.mjs";
import { renderSolutionMain, solutionOrder, solutionsZh } from "./solution-content.mjs";
import { lastModifiedForRoute, offerCatalogForProducts, productSeoFactForPath, seoOrganization, siteUrl } from "./seo-entities.mjs";
import { renderLlmsFullTxt, renderLlmsTxt } from "./llms-content.mjs";
import { benchmarkLinks, comparePhase2Links, comparisonGuideLinks, hotLocationLinks, phase3IntegrationLinks, phase3LocationLinks, phase3UseCaseLinks, renderSeoLandingDocument, seoLandingOrder, seoLandingPages, toolLinks } from "./seo-landing-content.mjs";
import { renderStatusDocument, statusZh } from "./status-content.mjs";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, "..");
const assetVersion = "20260813-05";
const pricingAssetVersion = "20260823-01";
const refinementAssetVersion = "20260813-05";
const conversionAssetVersion = "20260813-01";
const seoLandingAssetVersion = "20261222-01";
const googleTagId = "GT-WF3B5LNX";
const googleAnalyticsId = "G-HKXV4GGFVT";
const googleAdsId = "AW-11399174770";

function googleAdsConversionLabel(environmentName) {
  const value = String(process.env[environmentName] || "").trim();
  if (value && !/^[A-Za-z0-9_-]+$/.test(value)) {
    throw new Error(`${environmentName} contains an invalid Google Ads conversion label.`);
  }
  return value;
}

const googleAdsConversionConfig = {
  adsId: googleAdsId,
  labels: {
    registration: googleAdsConversionLabel("GOOGLE_ADS_REGISTRATION_LABEL") || "jcW6CPnl2OAcEPK0xrsq",
    trial: googleAdsConversionLabel("GOOGLE_ADS_TRIAL_LABEL") || "hua4CP7U1uAcEPK0xrsq",
    consultation: googleAdsConversionLabel("GOOGLE_ADS_CONSULTATION_LABEL") || "oIxHCIT4yOAcEPK0xrsq",
    // Reuse the 123Proxy "buy button" action found in the original React site,
    // but fire it only after the backend confirms a paid order.
    purchase: googleAdsConversionLabel("GOOGLE_ADS_PURCHASE_LABEL") || "SuudCJ3Tyv4YEPK0xrsq",
    recharge: googleAdsConversionLabel("GOOGLE_ADS_RECHARGE_LABEL")
  }
};

const chineseProducts = [
  ["tunnel", "scraping-rotating-proxy.html"],
  ["residential", "residential-proxy.html"],
  ["unlimitedResidential", "unlimited-residential-proxy.html"],
  ["staticDatacenter", "static-datacenter-proxy.html"],
  ["staticResidential", "static-residential-proxy.html"]
];

const solutionFiles = solutionOrder.map((key) => solutionsZh[key].file);
const enterpriseFiles = enterpriseOrder.map((key) => enterpriseZh[key].file);
const networkFiles = [networkZh.file];
const pricingFiles = [pricingZh.file];
const statusFiles = [statusZh.file];
const contactFiles = [contactZh.file];
const developerFiles = developerOrder.map((key) => developerPages[key].output);
const developerRoutes = developerOrder.map((key) => developerPages[key].route);
const seoLandingFiles = seoLandingOrder.map((key) => seoLandingPages[key].output);
const seoLandingRoutes = seoLandingOrder.map((key) => seoLandingPages[key].route);

const escapeHtml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const icon = (name) => `<i data-lucide="${name}" aria-hidden="true"></i>`;

function renderServiceSchema({ page, canonical, faqs, isHome = false }) {
  const routePath = new URL(canonical).pathname;
  const dateModified = lastModifiedForRoute(routePath);
  const productFact = productSeoFactForPath(routePath);
  const organization = isHome || routePath === "/pricing.html"
    ? { ...seoOrganization, hasOfferCatalog: offerCatalogForProducts() }
    : { ...seoOrganization };
  const graph = [organization];

  if (isHome) {
    graph.push({
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: canonical,
      name: "123Proxy",
      description: page.description,
      inLanguage: "zh-CN",
      dateModified,
      publisher: { "@id": `${siteUrl}/#organization` }
    });
  } else {
    graph.push({
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: page.name,
      description: productFact?.description || page.description,
      serviceType: productFact?.serviceType || page.name,
      category: productFact?.category,
      url: canonical,
      provider: { "@id": `${siteUrl}/#organization` },
      audience: productFact ? {
        "@type": "Audience",
        audienceType: productFact.audience
      } : undefined,
      areaServed: "Worldwide",
      dateModified,
      ...(productFact?.offers ? { offers: productFact.offers } : {}),
      additionalProperty: productFact?.properties?.map(([name, value]) => ({
        "@type": "PropertyValue",
        name,
        value
      }))
    });
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "首页", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: page.name, item: canonical }
      ]
    });
  }

  if (faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer }
      }))
    });
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c");
}

function seoBlock({ title, description, canonicalPath, page, faqs = [], isHome = false }) {
  const canonical = `${siteUrl}${canonicalPath}`;
  const schema = renderServiceSchema({ page, canonical, faqs, isHome });
  return `<!-- SEO_META_START -->
  <meta name="robots" content="index,follow,max-image-preview:large">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="123Proxy">
  <meta property="og:locale" content="zh_CN">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${siteUrl}/assets/original-123proxy-logo-final.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${siteUrl}/assets/original-123proxy-logo-final.jpg">
  <script type="application/ld+json">${schema}</script>
  <!-- SEO_META_END -->`;
}

function upsertSeo(html, block) {
  const pattern = /<!-- SEO_META_START -->[\s\S]*?<!-- SEO_META_END -->/;
  if (pattern.test(html)) return html.replace(pattern, block);
  return html.replace("</head>", `${block}\n</head>`);
}

function googleTagBlock() {
  return `<!-- GOOGLE_TAG_START -->
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=${googleTagId}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', '${googleTagId}');
    gtag('config', '${googleAnalyticsId}');
    gtag('config', '${googleAdsId}');
    window.ProxyGoogleAdsConfig = ${JSON.stringify(googleAdsConversionConfig)};
  </script>
  <script defer src="/assets/google-ads.js?v=${conversionAssetVersion}"></script>
  <!-- GOOGLE_TAG_END -->`;
}

function upsertGoogleTag(html) {
  const block = googleTagBlock();
  const pattern = /<!-- GOOGLE_TAG_START -->[\s\S]*?<!-- GOOGLE_TAG_END -->/;
  if (pattern.test(html)) return html.replace(pattern, block);
  return html.replace("</head>", `${block}\n</head>`);
}

function upsertFavicon(html, href) {
  const favicon = `<link rel="icon" type="image/svg+xml" href="${href}">`;
  const pattern = /<link rel="icon"[^>]*>/;
  if (pattern.test(html)) return html.replace(pattern, favicon);
  return html.replace(/(<meta name="viewport"[^>]*>)/, `$1\n  ${favicon}`);
}

function applyChineseRefinement(html) {
  const stylesheet = `<link rel="stylesheet" href="assets/visual-refinement.css?v=${refinementAssetVersion}">`;
  if (html.includes("assets/visual-refinement.css")) {
    html = html.replace(
      /assets\/visual-refinement\.css\?v=[^"]+/,
      `assets/visual-refinement.css?v=${refinementAssetVersion}`
    );
  } else {
    html = html.replace("</head>", `  ${stylesheet}\n</head>`);
  }
  return html.replace(/<body([^>]*)>/, (match, attributes) => {
    const classMatch = attributes.match(/\sclass="([^"]*)"/);
    if (classMatch) {
      const classes = new Set(classMatch[1].split(/\s+/).filter(Boolean));
      classes.add("site-refined");
      return `<body${attributes.replace(classMatch[0], ` class="${[...classes].join(" ")}"`)}>`;
    }
    return `<body class="site-refined"${attributes}>`;
  });
}

function readMeta(html, name) {
  const expression = name === "title"
    ? /<title>([\s\S]*?)<\/title>/
    : /<meta name="description" content="([^"]*)">/;
  return html.match(expression)?.[1]?.trim() || "";
}

async function renderChineseProductPages() {
  const source = await readFile(path.join(rootDir, "assets", "product-detail.js"), "utf8");

  for (const [key, file] of chineseProducts) {
    const context = {
      console,
      document: { body: { dataset: { product: key } } },
      encodeURIComponent,
      globalThis: null,
      __STATIC_RENDER__: true
    };
    context.globalThis = context;
    vm.createContext(context);
    vm.runInContext(`${source}\n;globalThis.__STATIC_PAGE__ = \`<div class="page">\${headerMarkup()}\${mainMarkup()}\${footerMarkup()}</div>\`; globalThis.__PAGE_DATA__ = pageData;`, context);

    const filePath = path.join(rootDir, file);
    let html = await readFile(filePath, "utf8");
    const staticBlock = `<!-- PRODUCT_APP_START -->\n  <div id="app">${context.__STATIC_PAGE__}</div>\n  <!-- PRODUCT_APP_END -->`;
    html = html.replace(/<!-- PRODUCT_APP_START -->[\s\S]*?<!-- PRODUCT_APP_END -->/, staticBlock);
    html = html
      .replace(/assets\/product-detail\.css\?v=[^"']+/, `assets/product-detail.css?v=${assetVersion}`)
      .replace(/assets\/product-detail\.js\?v=[^"']+/, `assets/product-detail.js?v=${assetVersion}`);

    const title = readMeta(html, "title");
    const description = readMeta(html, "description");
    const page = {
      name: context.__PAGE_DATA__.name,
      description,
      zhFile: file,
      file
    };
    const block = seoBlock({
      title,
      description,
      canonicalPath: `/${file}`,
      page,
      faqs: context.__PAGE_DATA__.faqs
    });
    html = upsertSeo(html, block);
    html = upsertFavicon(html, "assets/favicon.svg");
    html = applyChineseRefinement(html);
    await writeFile(filePath, html, "utf8");
  }
}

function clearProductMenuCurrent(header) {
  return header.replace(
    /(<a class="mega-link(?: is-featured)?" href="[^"]+") aria-current="page"/g,
    "$1"
  );
}

function markMegaLinkCurrent(header, href) {
  for (const className of ["mega-link is-featured", "mega-link"]) {
    const anchor = `<a class="${className}" href="${href}">`;
    if (header.includes(anchor)) {
      return header.replace(
        anchor,
        `<a class="${className}" href="${href}" aria-current="page">`
      );
    }
  }

  return header;
}

function activateSolutionNavigation(header) {
  return clearProductMenuCurrent(header)
    .replace(
      '<button class="nav-trigger is-active" type="button" aria-expanded="false">代理产品',
      '<button class="nav-trigger" type="button" aria-expanded="false">代理产品'
    )
    .replace(
      '<button class="nav-trigger" type="button" aria-expanded="false">AI 数据方案',
      '<button class="nav-trigger is-active" type="button" aria-expanded="false">AI 数据方案'
    );
}

function renderSolutionHead(page) {
  const canonicalPath = `/${page.file}`;
  const block = seoBlock({
    title: page.title,
    description: page.description,
    canonicalPath,
    page,
    faqs: page.faqs
  });
  return `
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
  <meta name="description" content="${escapeHtml(page.description)}">${page.keywords ? `\n  <meta name="keywords" content="${escapeHtml(page.keywords)}">` : ""}
  <title>${escapeHtml(page.title)}</title>
  <link rel="preconnect" href="https://unpkg.com">
  <link rel="stylesheet" href="assets/product-detail.css?v=${assetVersion}">
  <link rel="stylesheet" href="assets/solution-detail.css?v=${assetVersion}">
  <link rel="stylesheet" href="assets/visual-refinement.css?v=${refinementAssetVersion}">
  ${block}`;
}

function renderSolutionDocument(page, { header, footer }) {
  const main = renderSolutionMain(page, { icon, escapeHtml, locale: "zh-CN" });
  return `<!doctype html>
<html lang="zh-CN">
<head>${renderSolutionHead(page)}</head>
<body class="site-refined" data-solution="${escapeHtml(page.key)}">
  <div class="page">
    ${header}
    ${main}
    ${footer}
  </div>
  <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js"></script>
  <script src="assets/product-static.js?v=${assetVersion}"></script>
</body>
</html>`;
}

async function renderSolutionPages() {
  const productSource = await readFile(path.join(rootDir, "assets", "product-detail.js"), "utf8");
  const shellContext = {
    console,
    document: { body: { dataset: { product: "tunnel" } } },
    encodeURIComponent,
    globalThis: null,
    __STATIC_RENDER__: true
  };
  shellContext.globalThis = shellContext;
  vm.createContext(shellContext);
  vm.runInContext(`${productSource}
;globalThis.__SOLUTION_HEADER__ = headerMarkup();
globalThis.__SOLUTION_FOOTER__ = footerMarkup();`, shellContext);

  const chineseHeader = activateSolutionNavigation(shellContext.__SOLUTION_HEADER__);
  const chineseFooter = shellContext.__SOLUTION_FOOTER__;

  for (const key of solutionOrder) {
    const chinesePage = solutionsZh[key];
    const pageHeader = chinesePage.file === "ai-data.html"
      ? chineseHeader
      : markMegaLinkCurrent(chineseHeader, chinesePage.file);
    await writeFile(
      path.join(rootDir, chinesePage.file),
      renderSolutionDocument(chinesePage, { header: pageHeader, footer: chineseFooter }),
      "utf8"
    );
  }
}

function activateEnterpriseNavigation(header) {
  return clearProductMenuCurrent(header)
    .replace(
      '<button class="nav-trigger is-active" type="button" aria-expanded="false">代理产品',
      '<button class="nav-trigger" type="button" aria-expanded="false">代理产品'
    )
    .replace(
      '<button class="nav-trigger" type="button" aria-expanded="false">企业服务',
      '<button class="nav-trigger is-active" type="button" aria-expanded="false">企业服务'
    );
}

function renderEnterpriseHead(page) {
  const canonicalPath = `/${page.file}`;
  const block = seoBlock({
    title: page.title,
    description: page.description,
    canonicalPath,
    page,
    faqs: page.faqs
  });
  return `
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
  <meta name="description" content="${escapeHtml(page.description)}">${page.keywords ? `\n  <meta name="keywords" content="${escapeHtml(page.keywords)}">` : ""}
  <title>${escapeHtml(page.title)}</title>
  <link rel="preconnect" href="https://unpkg.com">
  <link rel="stylesheet" href="assets/product-detail.css?v=${assetVersion}">
  <link rel="stylesheet" href="assets/enterprise-detail.css?v=${assetVersion}">
  <link rel="stylesheet" href="assets/visual-refinement.css?v=${refinementAssetVersion}">
  ${block}`;
}

function renderEnterpriseDocument(page, { header, footer }) {
  const main = renderEnterpriseMain(page, { icon, escapeHtml, locale: "zh-CN" });
  return `<!doctype html>
<html lang="zh-CN">
<head>${renderEnterpriseHead(page)}</head>
<body class="site-refined" data-enterprise="${escapeHtml(page.key)}">
  <div class="page">
    ${header}
    ${main}
    ${footer}
  </div>
  <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js"></script>
  <script src="assets/product-static.js?v=${assetVersion}"></script>
</body>
</html>`;
}

async function renderEnterprisePages() {
  const productSource = await readFile(path.join(rootDir, "assets", "product-detail.js"), "utf8");
  const shellContext = {
    console,
    document: { body: { dataset: { product: "tunnel" } } },
    encodeURIComponent,
    globalThis: null,
    __STATIC_RENDER__: true
  };
  shellContext.globalThis = shellContext;
  vm.createContext(shellContext);
  vm.runInContext(`${productSource}
;globalThis.__ENTERPRISE_HEADER__ = headerMarkup();
globalThis.__ENTERPRISE_FOOTER__ = footerMarkup();`, shellContext);

  const chineseHeader = activateEnterpriseNavigation(shellContext.__ENTERPRISE_HEADER__);
  const chineseFooter = shellContext.__ENTERPRISE_FOOTER__;

  for (const key of enterpriseOrder) {
    const chinesePage = enterpriseZh[key];
    const pageHeader = chinesePage.file === "enterprise.html"
      ? chineseHeader
      : markMegaLinkCurrent(chineseHeader, chinesePage.file);
    await writeFile(
      path.join(rootDir, chinesePage.file),
      renderEnterpriseDocument(chinesePage, { header: pageHeader, footer: chineseFooter }),
      "utf8"
    );
  }
}

function activateNetworkNavigation(header) {
  return clearProductMenuCurrent(header)
    .replace(
      '<button class="nav-trigger is-active" type="button" aria-expanded="false">代理产品',
      '<button class="nav-trigger" type="button" aria-expanded="false">代理产品'
    )
    .replace(
      '<a href="global-network.html">全球网络</a>',
      '<a class="nav-direct is-active" href="global-network.html" aria-current="page">全球网络</a>'
    );
}

function renderNetworkHead(page) {
  const canonicalPath = `/${page.file}`;
  const block = seoBlock({
    title: page.title,
    description: page.description,
    canonicalPath,
    page,
    faqs: page.faqs
  });
  return `
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
  <meta name="description" content="${escapeHtml(page.description)}">${page.keywords ? `\n  <meta name="keywords" content="${escapeHtml(page.keywords)}">` : ""}
  <title>${escapeHtml(page.title)}</title>
  <link rel="preconnect" href="https://unpkg.com">
  <link rel="preload" as="image" href="assets/global-network-map.png">
  <link rel="stylesheet" href="assets/product-detail.css?v=${assetVersion}">
  <link rel="stylesheet" href="assets/network-detail.css?v=${assetVersion}">
  <link rel="stylesheet" href="assets/seo-landing.css?v=${seoLandingAssetVersion}">
  <link rel="stylesheet" href="assets/visual-refinement.css?v=${refinementAssetVersion}">
  ${block}`;
}

function renderNetworkDocument(page, { header, footer }) {
  const main = renderNetworkMain(page, {
    icon,
    escapeHtml,
    locale: "zh-CN",
    assetPrefix: ""
  });
  return `<!doctype html>
<html lang="zh-CN">
<head>${renderNetworkHead(page)}</head>
<body class="site-refined" data-network="${escapeHtml(page.key)}">
  <div class="page">
    ${header}
    ${main}
    ${footer}
  </div>
  <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js"></script>
  <script src="assets/product-static.js?v=${assetVersion}"></script>
</body>
</html>`;
}

async function renderNetworkPages() {
  const productSource = await readFile(path.join(rootDir, "assets", "product-detail.js"), "utf8");
  const shellContext = {
    console,
    document: { body: { dataset: { product: "tunnel" } } },
    encodeURIComponent,
    globalThis: null,
    __STATIC_RENDER__: true
  };
  shellContext.globalThis = shellContext;
  vm.createContext(shellContext);
  vm.runInContext(`${productSource}
;globalThis.__NETWORK_HEADER__ = headerMarkup();
globalThis.__NETWORK_FOOTER__ = footerMarkup();`, shellContext);

  const chineseHeader = activateNetworkNavigation(shellContext.__NETWORK_HEADER__);

  await writeFile(
    path.join(rootDir, networkZh.file),
    renderNetworkDocument(networkZh, {
      header: chineseHeader,
      footer: shellContext.__NETWORK_FOOTER__
    }),
    "utf8"
  );
}

function activatePricingNavigation(header) {
  return clearProductMenuCurrent(header)
    .replace(
      '<button class="nav-trigger is-active" type="button" aria-expanded="false">代理产品',
      '<button class="nav-trigger" type="button" aria-expanded="false">代理产品'
    )
    .replace(
      '<button class="nav-trigger" type="button" aria-expanded="false">价格',
      '<button class="nav-trigger is-active" type="button" aria-expanded="false">价格'
    );
}

function renderPricingHead(page) {
  const canonicalPath = `/${page.file}`;
  const block = seoBlock({
    title: page.title,
    description: page.description,
    canonicalPath,
    page,
    faqs: page.faqs
  });
  return `
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
  <meta name="description" content="${escapeHtml(page.description)}">${page.keywords ? `\n  <meta name="keywords" content="${escapeHtml(page.keywords)}">` : ""}
  <title>${escapeHtml(page.title)}</title>
  <link rel="preconnect" href="https://unpkg.com">
  <link rel="stylesheet" href="assets/product-detail.css?v=${assetVersion}">
  <link rel="stylesheet" href="assets/pricing-detail.css?v=${pricingAssetVersion}">
  <link rel="stylesheet" href="assets/seo-landing.css?v=${seoLandingAssetVersion}">
  <link rel="stylesheet" href="assets/visual-refinement.css?v=${refinementAssetVersion}">
  ${block}`;
}

function renderPricingDocument(page, { header, footer }) {
  const main = renderPricingMain(page, { icon, escapeHtml, locale: "zh-CN" });
  return `<!doctype html>
<html lang="zh-CN">
<head>${renderPricingHead(page)}</head>
<body class="pricing-refined site-refined" data-pricing="${escapeHtml(page.key)}">
  <div class="page">
    ${header}
    ${main}
    ${footer}
  </div>
  <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js"></script>
  <script src="assets/product-static.js?v=${assetVersion}"></script>
  <script src="assets/pricing.js?v=${pricingAssetVersion}"></script>
</body>
</html>`;
}

async function renderPricingPages() {
  const productSource = await readFile(path.join(rootDir, "assets", "product-detail.js"), "utf8");
  const shellContext = {
    console,
    document: { body: { dataset: { product: "tunnel" } } },
    encodeURIComponent,
    globalThis: null,
    __STATIC_RENDER__: true
  };
  shellContext.globalThis = shellContext;
  vm.createContext(shellContext);
  vm.runInContext(`${productSource}
;globalThis.__PRICING_HEADER__ = headerMarkup();
globalThis.__PRICING_FOOTER__ = footerMarkup();`, shellContext);

  const chineseHeader = activatePricingNavigation(shellContext.__PRICING_HEADER__);

  await writeFile(
    path.join(rootDir, pricingZh.file),
    renderPricingDocument(pricingZh, {
      header: chineseHeader,
      footer: shellContext.__PRICING_FOOTER__
    }),
    "utf8"
  );
}

async function renderStatusPages() {
  const productSource = await readFile(path.join(rootDir, "assets", "product-detail.js"), "utf8");
  const shellContext = {
    console,
    document: { body: { dataset: { product: "tunnel" } } },
    encodeURIComponent,
    globalThis: null,
    __STATIC_RENDER__: true
  };
  shellContext.globalThis = shellContext;
  vm.createContext(shellContext);
  vm.runInContext(`${productSource}
;globalThis.__STATUS_HEADER__ = headerMarkup();
globalThis.__STATUS_FOOTER__ = footerMarkup();`, shellContext);

  const header = shellContext.__STATUS_HEADER__
    .replace('class="nav-trigger is-active"', 'class="nav-trigger"')
    .replace(
      '<a class="utility-link" href="/status/">服务状态</a>',
      '<a class="utility-link is-active" href="/status/" aria-current="page">服务状态</a>'
    );
  const outputPath = path.join(rootDir, statusZh.file);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(
    outputPath,
    renderStatusDocument(statusZh, {
      header,
      footer: shellContext.__STATUS_FOOTER__,
      siteUrl,
      assetVersion
    }),
    "utf8"
  );
}

function activateContactNavigation(header) {
  return clearProductMenuCurrent(header)
    .replace(
      '<button class="nav-trigger is-active" type="button" aria-expanded="false">代理产品',
      '<button class="nav-trigger" type="button" aria-expanded="false">代理产品'
    )
    .replace(
      '<a class="utility-link" href="contact.html">联系我们</a>',
      '<a class="utility-link is-active" href="contact.html" aria-current="page">联系我们</a>'
    );
}

function renderContactHead(page) {
  const canonical = `${siteUrl}${page.route}`;
  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { ...seoOrganization },
      {
        "@type": "ContactPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: page.title,
        description: page.description,
        inLanguage: "zh-CN",
        about: { "@id": `${siteUrl}/#organization` }
      }
    ]
  }).replaceAll("<", "\\u003c");
  return `
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
  <meta name="description" content="${escapeHtml(page.description)}">${page.keywords ? `\n  <meta name="keywords" content="${escapeHtml(page.keywords)}">` : ""}
  <title>${escapeHtml(page.title)}</title>
  <meta name="robots" content="index,follow,max-image-preview:large">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="123Proxy">
  <meta property="og:locale" content="zh_CN">
  <meta property="og:title" content="${escapeHtml(page.title)}">
  <meta property="og:description" content="${escapeHtml(page.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${siteUrl}/assets/original-123proxy-logo-final.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(page.title)}">
  <meta name="twitter:description" content="${escapeHtml(page.description)}">
  <meta name="twitter:image" content="${siteUrl}/assets/original-123proxy-logo-final.jpg">
  <link rel="preconnect" href="https://unpkg.com">
  <link rel="stylesheet" href="assets/product-detail.css?v=${assetVersion}">
  <link rel="stylesheet" href="assets/contact.css?v=${assetVersion}">
  <link rel="stylesheet" href="assets/visual-refinement.css?v=${refinementAssetVersion}">
  <script type="application/ld+json">${schema}</script>`;
}

function renderContactDocument(page, { header, footer }) {
  return `<!doctype html>
<html lang="zh-CN">
<head>${renderContactHead(page)}</head>
<body class="site-refined" data-contact-page>
  <div class="page">
    ${header}
    ${renderContactMain({ icon })}
    ${footer}
  </div>
  <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js"></script>
  <script src="assets/product-static.js?v=${assetVersion}"></script>
</body>
</html>`;
}

async function renderContactPage() {
  const productSource = await readFile(path.join(rootDir, "assets", "product-detail.js"), "utf8");
  const shellContext = {
    console,
    document: { body: { dataset: { product: "tunnel" } } },
    encodeURIComponent,
    globalThis: null,
    __STATIC_RENDER__: true
  };
  shellContext.globalThis = shellContext;
  vm.createContext(shellContext);
  vm.runInContext(`${productSource}
;globalThis.__CONTACT_HEADER__ = headerMarkup();
globalThis.__CONTACT_FOOTER__ = footerMarkup();`, shellContext);

  await writeFile(
    path.join(rootDir, contactZh.file),
    renderContactDocument(contactZh, {
      header: activateContactNavigation(shellContext.__CONTACT_HEADER__),
      footer: shellContext.__CONTACT_FOOTER__
    }),
    "utf8"
  );
}

function extractStaticFaqs(html) {
  const faqs = [];
  for (const match of html.matchAll(/<details class="faq-item"[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>\s*<\/details>/g)) {
    const question = match[1].replace(/<[^>]+>/g, "").trim();
    const answer = match[2].replace(/<[^>]+>/g, "").trim();
    if (question && answer) faqs.push([question, answer]);
  }
  return faqs;
}

async function patchChineseStaticPage(file, { name, isHome = false }) {
  const filePath = path.join(rootDir, file);
  let html = await readFile(filePath, "utf8");
  const title = readMeta(html, "title");
  const description = readMeta(html, "description");
  const canonicalPath = isHome ? "/" : `/${file}`;
  const faqs = isHome ? [] : extractStaticFaqs(html);
  html = upsertSeo(html, seoBlock({
    title,
    description,
    canonicalPath,
    page: { name, description, file, zhFile: file },
    faqs,
    isHome
  }));
  html = upsertFavicon(html, "assets/favicon.svg");
  html = applyChineseRefinement(html);
  await writeFile(filePath, html, "utf8");
}

function publicRoutes() {
  return [
    "/",
    "/high-bandwidth-proxy.html",
    ...chineseProducts.map(([, file]) => `/${file}`),
    ...solutionFiles.map((file) => `/${file}`),
    ...enterpriseFiles.map((file) => `/${file}`),
    ...networkFiles.map((file) => `/${file}`),
    ...pricingFiles.map((file) => `/${file}`)
  ];
}

function fileFromPublicRoute(route) {
  if (route === "/") return "index.html";
  if (route.endsWith("/")) return path.join(...route.slice(1, -1).split("/"), "index.html");
  return path.join(...route.slice(1).split("/"));
}

async function applyGoogleTagToPublicPages() {
  const routes = new Set([
    ...publicRoutes(),
    statusZh.route,
    contactZh.route,
    ...developerRoutes,
    ...seoLandingRoutes
  ]);

  for (const route of routes) {
    const filePath = path.join(rootDir, fileFromPublicRoute(route));
    const html = await readFile(filePath, "utf8");
    await writeFile(filePath, upsertGoogleTag(html), "utf8");
  }
}

async function applyGoogleTagToConsolePages() {
  const consolePages = [
    "login.html",
    "register.html",
    "forgot-password.html",
    "agency-login.html",
    "agency-manager.html",
    path.join("app", "index.html")
  ];

  for (const file of consolePages) {
    const filePath = path.join(rootDir, "console", file);
    const html = await readFile(filePath, "utf8");
    await writeFile(filePath, upsertGoogleTag(html), "utf8");
  }
}

async function syncGoogleAdsConversionAsset() {
  await copyFile(
    path.join(rootDir, "assets", "google-ads.js"),
    path.join(rootDir, "console", "assets", "google-ads.js")
  );
}

function sitemapSingleEntry(route) {
  return `  <url>
    <loc>${siteUrl}${route}</loc>
    <lastmod>${lastModifiedForRoute(route)}</lastmod>
  </url>`;
}

async function renderDeveloperPages() {
  for (const key of developerOrder) {
    const page = developerPages[key];
    const outputPath = path.join(rootDir, page.output);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(
      outputPath,
      renderDeveloperDocument(page, { siteUrl, assetVersion }),
      "utf8"
    );
  }
}

async function renderSeoLandingPages() {
  const productSource = await readFile(path.join(rootDir, "assets", "product-detail.js"), "utf8");
  const shellContext = {
    console,
    document: { body: { dataset: { product: "tunnel" } } },
    encodeURIComponent,
    globalThis: null,
    __STATIC_RENDER__: true
  };
  shellContext.globalThis = shellContext;
  vm.createContext(shellContext);
  vm.runInContext(`${productSource}
;globalThis.__SEO_HEADER__ = headerMarkup();
globalThis.__SEO_FOOTER__ = footerMarkup();`, shellContext);

  for (const key of seoLandingOrder) {
    const page = seoLandingPages[key];
    const outputPath = path.join(rootDir, page.output);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(
      outputPath,
      renderSeoLandingDocument(page, {
        header: shellContext.__SEO_HEADER__,
        footer: shellContext.__SEO_FOOTER__,
        assetVersion,
        seoLandingAssetVersion,
        refinementAssetVersion
      }),
      "utf8"
    );
  }
}

async function writeDiscoveryFiles() {
  const routes = publicRoutes();
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => sitemapSingleEntry(route)).join("\n")}
${sitemapSingleEntry(statusZh.route)}
${sitemapSingleEntry(contactZh.route)}
${sitemapSingleEntry("/agreement.html")}
${developerRoutes.map((route) => sitemapSingleEntry(route)).join("\n")}
${seoLandingRoutes.map((route) => sitemapSingleEntry(route)).join("\n")}
</urlset>
`;
  const robots = `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: Meta-ExternalAgent
Allow: /

User-agent: DuckAssistBot
Allow: /

User-agent: Bytespider
Allow: /

User-agent: Baiduspider
Allow: /

User-agent: Bingbot
Allow: /

# LLMs discovery: ${siteUrl}/llms.txt | ${siteUrl}/llms-full.txt | ${siteUrl}/catalog.json
Sitemap: ${siteUrl}/sitemap.xml
`;
  const catalogJson = buildCatalogJson({
    locationLinks: [phase3LocationLinks[0], ...hotLocationLinks, ...phase3LocationLinks.slice(1)],
    comparisonLinks: [...comparePhase2Links, ...comparisonGuideLinks],
    benchmarkLinks,
    toolLinks,
    useCaseLinks: phase3UseCaseLinks,
    integrationLinks: phase3IntegrationLinks
  });
  await writeFile(path.join(rootDir, "sitemap.xml"), sitemap, "utf8");
  await writeFile(path.join(rootDir, "robots.txt"), robots, "utf8");
  await writeFile(path.join(rootDir, "llms.txt"), renderLlmsTxt(), "utf8");
  await writeFile(path.join(rootDir, "llms-full.txt"), renderLlmsFullTxt(), "utf8");
  await writeFile(path.join(rootDir, "catalog.json"), `${JSON.stringify(catalogJson, null, 2)}\n`, "utf8");
}

async function build() {
  await rm(path.join(rootDir, "en"), { recursive: true, force: true });
  await renderChineseProductPages();
  await patchChineseStaticPage("index.html", { name: "123Proxy", isHome: true });
  await patchChineseStaticPage("high-bandwidth-proxy.html", { name: "高带宽代理 IP" });

  await renderSolutionPages();
  await renderEnterprisePages();
  await renderNetworkPages();
  await renderPricingPages();
  await renderStatusPages();
  await renderContactPage();
  await renderDeveloperPages();
  await renderSeoLandingPages();
  await syncGoogleAdsConversionAsset();
  await applyGoogleTagToPublicPages();
  await applyGoogleTagToConsolePages();
  await writeDiscoveryFiles();
}

await build();
const publicRouteCount = publicRoutes().length;
console.log(`Static build complete: ${publicRouteCount} Chinese routes, ${statusFiles.length} status route, ${contactFiles.length} contact route, ${developerFiles.length} developer routes, ${seoLandingFiles.length} SEO landing routes, sitemap.xml, robots.txt, llms.txt, llms-full.txt, catalog.json`);
