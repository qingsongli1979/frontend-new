export const siteUrl = "https://www.123proxy.cn";

export const seoOrganization = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "123Proxy",
  alternateName: ["123Proxy", "123代理"],
  url: `${siteUrl}/`,
  publishingPrinciples: `${siteUrl}/compliance/`,
  termsOfService: `${siteUrl}/agreement.html`,
  email: "sales@123proxy.cn",
  logo: `${siteUrl}/assets/original-123proxy-logo-final.jpg`,
  description: "123Proxy 面向爬虫工程师和 AI 数据团队提供不限流量海外代理 IP、全球住宅代理、长效静态代理与 10Gbps+ 高带宽爬虫代理基础设施，支持国内企业对公付款与开票。",
  areaServed: "Worldwide",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "技术支持、定制咨询与企业咨询",
      url: `${siteUrl}/contact.html#solutions`,
      availableLanguage: ["zh-CN"]
    },
    {
      "@type": "ContactPoint",
      contactType: "免费测试、开票与基础客服",
      url: `${siteUrl}/contact.html#service`,
      availableLanguage: ["zh-CN"]
    }
  ],
  knowsAbout: [
    "海外代理 IP",
    "不限流量代理 IP",
    "住宅代理",
    "隧道代理",
    "不限量动态住宅代理",
    "静态代理",
    "长效静态住宅 ISP",
    "高带宽代理 IP",
    "视频下载代理 IP",
    "AI 爬虫代理",
    "网页爬虫代理",
    "数据抓取代理",
    "SOCKS5 代理",
    "HTTP 代理"
  ]
};

export const productSeoFacts = {
  highBandwidth: {
    key: "highBandwidth",
    path: "/high-bandwidth-proxy.html",
    name: "高带宽代理 IP",
    serviceType: "High-bandwidth proxy IP service",
    category: "Proxy infrastructure for AI data scraping",
    audience: "爬虫开发工程师、AI 数据团队、数据工程团队",
    description: "为 AI 视频、图片、代码和公开文档的大规模下载配置 10Gbps+ 单项目带宽、不限流量与定制代理池。",
    properties: [
      ["单项目带宽", "10Gbps+"],
      ["总网络能力", "200Gbps+"],
      ["流量方式", "不限流量"],
      ["代理池", "可按目标站点和任务定制"]
    ],
    offers: {
      "@type": "Offer",
      priceCurrency: "CNY",
      description: "按目标站点、带宽与周期项目制报价（单项目 10Gbps+ 不限流量），实际以方案评估为准",
      url: `${siteUrl}/contact.html#solutions`
    }
  },
  tunnel: {
    key: "tunnel",
    path: "/scraping-rotating-proxy.html",
    name: "隧道代理",
    serviceType: "Scraping rotating proxy",
    category: "Rotating proxy for web scraping",
    audience: "爬虫开发工程师、爬虫系统开发者、数据工程团队",
    description: "固定网关接入爬虫混合池或纯住宅池，默认全球随机，支持按流量或并发线程使用。",
    properties: [
      ["代理网关", "proxy.123proxy.cn"],
      ["端口", "36923"],
      ["默认地区", "全球随机"],
      ["代理池", "爬虫混合池约 95% 住宅 IP + 5% 数据中心 IP；纯住宅池为 100% 住宅 IP"],
      ["计费方式", "按流量或按并发线程"]
    ],
    offers: {
      "@type": "Offer",
      priceCurrency: "CNY",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: "270",
        priceCurrency: "CNY"
      },
      description: "按并发线程不限流量 ¥270/月起（5 并发线程起，亦支持短期套餐），或按流量低至 ¥3/GB；支持免费测试，实时报价以价格页为准",
      url: `${siteUrl}/pricing.html?product=tunnel`
    }
  },
  residential: {
    key: "residential",
    path: "/residential-proxy.html",
    name: "隧道住宅代理",
    serviceType: "Residential rotating proxy",
    category: "Geo-targeted residential proxy",
    audience: "爬虫开发工程师、跨地区爬虫任务、AI 数据团队",
    description: "固定网关接入 8000万+ 住宅 IP，覆盖 190+ 国家和地区，提取代理时指定国家或地区与 SESSION，仅按流量购买。",
    properties: [
      ["代理网关", "residential.123proxy.cn"],
      ["端口", "33000"],
      ["住宅代理池", "8000万+"],
      ["覆盖范围", "190+ 国家和地区"],
      ["计费方式", "仅按流量"]
    ],
    offers: {
      "@type": "Offer",
      priceCurrency: "CNY",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: "20",
        priceCurrency: "CNY"
      },
      description: "仅按实际传输流量计费，1GB ¥20/月起（大流量档位低至 ¥3/GB）；支持 200MB 免费测试，实时报价以价格页为准",
      url: `${siteUrl}/pricing.html?product=residential`
    }
  },
  unlimitedResidential: {
    key: "unlimitedResidential",
    path: "/unlimited-residential-proxy.html",
    name: "不限量动态住宅",
    serviceType: "Unlimited residential proxy by port",
    category: "Port-based residential proxy",
    audience: "浏览器自动化开发者、持续爬虫任务、AI 数据团队",
    description: "每端口不限流量与并发，按端口和带宽套餐使用，出口 IP 每 3–30 分钟固定轮转。",
    properties: [
      ["代理网关", "unlimit.residential.123proxy.cn"],
      ["端口", "10253"],
      ["端口能力", "每端口不限流量与并发"],
      ["轮转周期", "3–30 分钟"],
      ["地区设置", "提取代理时按套餐统一设置"]
    ],
    offers: {
      "@type": "Offer",
      priceCurrency: "CNY",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: "600",
        priceCurrency: "CNY"
      },
      description: "按端口与周期计费，每端口不限流量与并发，5 端口 ¥600/月起；支持 5 端口 2 小时免费测试，实时报价以价格页为准",
      url: `${siteUrl}/pricing.html?product=unlimited`
    }
  },
  staticDatacenter: {
    key: "staticDatacenter",
    path: "/static-datacenter-proxy.html",
    name: "长效静态代理",
    serviceType: "Dedicated static datacenter proxy",
    category: "Static datacenter proxy IP",
    audience: "企业系统开发者、固定出口任务、API 集成团队",
    description: "独享固定数据中心代理 IP，周期内不轮转，方案内不限流量，客户直连分配的代理 IP。",
    properties: [
      ["接入方式", "直连分配的代理 IP"],
      ["出口类型", "独享固定数据中心 IP"],
      ["流量方式", "方案内不限流量"],
      ["白名单模式", "不支持 123Proxy 套餐 IP 白名单认证"],
      ["免费测试", "不提供"]
    ],
    offers: {
      "@type": "Offer",
      priceCurrency: "CNY",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: "40",
        priceCurrency: "CNY"
      },
      description: "独享固定数据中心 IP 不限流量，1 IP ¥40/月起（批量低至 ¥20/IP）；不提供免费测试，实时报价以价格页为准",
      url: `${siteUrl}/pricing.html?product=static-datacenter`
    }
  },
  staticResidential: {
    key: "staticResidential",
    path: "/static-residential-proxy.html",
    name: "长效静态住宅",
    serviceType: "Dedicated static residential proxy",
    category: "Static residential ISP proxy IP",
    audience: "需要固定住宅出口的开发者、长期会话任务、AI 数据团队",
    description: "独享固定住宅 ISP 代理 IP，周期内不轮转，方案内不限流量，客户直连分配的代理 IP。",
    properties: [
      ["接入方式", "直连分配的代理 IP"],
      ["出口类型", "独享固定住宅 ISP IP"],
      ["覆盖范围", "69 个国家和地区"],
      ["流量方式", "方案内不限流量"],
      ["免费测试", "不提供"]
    ],
    offers: {
      "@type": "Offer",
      priceCurrency: "CNY",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: "80",
        priceCurrency: "CNY"
      },
      description: "独享固定真实住宅 ISP IP 不限流量，1 IP ¥80/月起（批量低至 ¥40/IP）；不提供免费测试，实时报价以价格页为准",
      url: `${siteUrl}/pricing.html?product=static-residential`
    }
  }
};

const productFactsByPath = new Map(
  Object.values(productSeoFacts).map((fact) => [fact.path, fact])
);

const routeLastmod = {
  "/": "2026-12-29",
  "/high-bandwidth-proxy.html": "2026-12-22",
  "/scraping-rotating-proxy.html": "2026-12-22",
  "/residential-proxy.html": "2026-12-22",
  "/unlimited-residential-proxy.html": "2026-12-22",
  "/static-datacenter-proxy.html": "2026-12-22",
  "/static-residential-proxy.html": "2026-12-22",
  "/ai-data.html": "2026-12-22",
  "/ai-video-proxy.html": "2026-12-22",
  "/ai-image-proxy.html": "2026-12-22",
  "/ai-github-proxy.html": "2026-12-22",
  "/ai-text-proxy.html": "2026-12-22",
  "/ai-youtube-api.html": "2026-12-22",
  "/enterprise.html": "2026-12-22",
  "/custom-proxy-pool.html": "2026-12-22",
  "/data-scraping-service.html": "2026-12-22",
  "/global-network.html": "2026-12-29",
  "/pricing.html": "2026-12-29",
  "/status/": "2026-12-22",
  "/contact.html": "2026-12-22",
  "/about/": "2026-12-29",
  "/compliance/": "2026-12-29",
  "/agreement.html": "2026-12-29",
  "/developers/": "2026-12-22",
  "/developers/getting-started/": "2026-12-22",
  "/developers/products/scraping-rotating-proxy/": "2026-12-22",
  "/developers/products/residential-rotating-proxy/": "2026-12-22",
  "/developers/products/unlimited-residential-proxy/": "2026-12-22",
  "/developers/products/static-datacenter-proxy/": "2026-12-22",
  "/developers/products/static-residential-proxy/": "2026-12-22",
  "/developers/guides/concurrency-qps-performance/": "2026-12-22",
  "/developers/guides/session-geo-rotation/": "2026-12-22",
  "/developers/guides/proxy-errors-retries/": "2026-12-22",
  "/developers/guides/proxy-product-selection/": "2026-12-22",
  "/developers/examples/": "2026-12-22",
  "/developers/examples/python-requests-proxy/": "2026-12-22",
  "/developers/examples/scrapy-proxy/": "2026-12-22",
  "/developers/examples/playwright-proxy/": "2026-12-22",
  "/developers/examples/selenium-proxy/": "2026-12-22",
  "/developers/examples/puppeteer-proxy/": "2026-12-22",
  "/developers/examples/nodejs-axios-proxy/": "2026-12-22",
  "/developers/examples/go-colly-proxy/": "2026-12-22",
  "/developers/examples/java-jsoup-proxy/": "2026-12-22",
  "/developers/examples/php-curl-proxy/": "2026-12-22",
  "/developers/examples/yt-dlp-proxy/": "2026-12-22",
  "/locations/us-proxy/": "2026-12-22",
  "/locations/japan-proxy/": "2026-12-22",
  "/locations/uk-proxy/": "2026-12-22",
  "/locations/germany-proxy/": "2026-12-22",
  "/locations/singapore-proxy/": "2026-12-22",
  "/locations/europe-america-proxy/": "2026-12-22",
  "/compare/unlimited-vs-traffic-proxy/": "2026-12-22",
  "/compare/tunnel-vs-residential-vs-static/": "2026-12-22",
  "/compare/video-download-proxy-cost/": "2026-12-22",
  "/compare/": "2026-12-29",
  "/compare/123proxy-vs-bright-data/": "2026-12-29",
  "/compare/123proxy-vs-oxylabs/": "2026-12-29",
  "/compare/123proxy-vs-decodo/": "2026-12-29",
  "/compare/123proxy-vs-iproyal/": "2026-12-29",
  "/compare/123proxy-vs-soax/": "2026-12-29",
  "/compare/123proxy-vs-netnut/": "2026-12-29",
  "/compare/123proxy-vs-webshare/": "2026-12-29",
  "/compare/123proxy-vs-ipidea/": "2026-12-29",
  "/compare/123proxy-vs-922proxy/": "2026-12-29",
  "/compare/123proxy-vs-kuaidaili/": "2026-12-29",
  "/compare/scraping-api-vs-proxy/": "2026-12-29",
  "/compare/static-isp-vs-datacenter-vs-residential/": "2026-12-29",
  "/compare/best-unlimited-proxy-2027/": "2026-12-29",
  "/benchmarks/": "2026-12-29",
  "/benchmarks/cost-per-tb-2027/": "2026-12-29",
  "/benchmarks/playwright-vs-http-bandwidth-2027/": "2026-12-29",
  "/benchmarks/scraping-api-vs-proxy-tco-2027/": "2026-12-29",
  "/tools/": "2026-12-29",
  "/tools/bandwidth-cost-calculator/": "2026-12-29",
  "/tools/concurrency-port-calculator/": "2026-12-29",
  "/tools/proxy-auth-builder/": "2026-12-29",
  "/tools/proxy-error-diagnoser/": "2026-12-29",
  "/locations/": "2026-12-29",
  "/locations/hong-kong-proxy/": "2026-12-29",
  "/locations/taiwan-proxy/": "2026-12-29",
  "/locations/south-korea-proxy/": "2026-12-29",
  "/locations/canada-proxy/": "2026-12-29",
  "/locations/france-proxy/": "2026-12-29",
  "/locations/australia-proxy/": "2026-12-29",
  "/locations/netherlands-proxy/": "2026-12-29",
  "/locations/italy-proxy/": "2026-12-29",
  "/locations/spain-proxy/": "2026-12-29",
  "/locations/brazil-proxy/": "2026-12-29",
  "/locations/india-proxy/": "2026-12-29",
  "/locations/vietnam-proxy/": "2026-12-29",
  "/use-cases/": "2026-12-29",
  "/use-cases/ecommerce-price-monitoring/": "2026-12-29",
  "/use-cases/serp-seo-rank-tracking/": "2026-12-29",
  "/use-cases/ad-verification-brand-protection/": "2026-12-29",
  "/use-cases/travel-fare-aggregation/": "2026-12-29",
  "/use-cases/ai-llm-training-data/": "2026-12-29",
  "/use-cases/social-media-public-data/": "2026-12-29",
  "/use-cases/financial-alternative-data/": "2026-12-29",
  "/use-cases/cybersecurity-threat-intel/": "2026-12-29",
  "/use-cases/browser-automation-qa/": "2026-12-29",
  "/use-cases/academic-open-research/": "2026-12-29",
  "/integrations/": "2026-12-29",
  "/integrations/crawl4ai-proxy/": "2026-12-29",
  "/integrations/firecrawl-proxy/": "2026-12-29",
  "/integrations/langchain-llamaindex-rag/": "2026-12-29",
  "/integrations/crawlee-apify-proxy/": "2026-12-29",
  "/integrations/httpx-aiohttp-async/": "2026-12-29",
  "/integrations/img2dataset-proxy/": "2026-12-29",
  "/integrations/docker-kubernetes-crawler/": "2026-12-29",
  "/integrations/curl-wget-aria2-proxy/": "2026-12-29",
  "/integrations/fingerprint-browser-proxy/": "2026-12-29"
};

export function offerCatalogForProducts() {
  return {
    "@type": "OfferCatalog",
    name: "123Proxy 海外代理 IP 产品目录",
    itemListElement: Object.values(productSeoFacts).map((fact) => ({
      "@type": "Offer",
      url: fact.offers?.url || `${siteUrl}${fact.path}`,
      priceCurrency: "CNY",
      ...(fact.offers?.priceSpecification ? { priceSpecification: fact.offers.priceSpecification } : {}),
      itemOffered: {
        "@type": "Service",
        "@id": `${siteUrl}${fact.path}#service`,
        name: fact.name,
        serviceType: fact.serviceType,
        url: `${siteUrl}${fact.path}`,
        description: fact.description
      }
    }))
  };
}

export function productSeoFactForPath(pathname) {
  return productFactsByPath.get(pathname) || null;
}

export function lastModifiedForRoute(route) {
  return routeLastmod[route] || "2026-07-29";
}
