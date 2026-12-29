import { productSeoFacts, siteUrl } from "./seo-entities.mjs";

export const catalogReviewedOn = "2026-12-29";

export const periodDiscounts = [
  { key: "d", label: "1 天", availableOn: ["tunnelIp"], note: "短期测试套餐，按月价折算 1.5/30" },
  { key: "w", label: "1 周", availableOn: ["tunnelIp", "durationIp"], note: "短期套餐，按月价折算 1.25/4" },
  { key: "m", label: "1 个月", discountRate: 1.0, note: "标准月付价格" },
  { key: "3m", label: "3 个月", discountRate: 0.9, note: "季付享 9 折（10% 优惠）" },
  { key: "6m", label: "6 个月", discountRate: 0.8, note: "半年付享 8 折（20% 优惠）" },
  { key: "12m", label: "12 个月", discountRate: 0.8, note: "年付享 8 折（20% 优惠，适用于隧道住宅与两类长效静态）" }
];

export const publishedCnyTierGroups = [
  {
    key: "tunnelIp",
    productKey: "tunnel",
    productName: "隧道代理（按并发线程 · 不限流量）",
    productUrl: `${siteUrl}/scraping-rotating-proxy.html`,
    configureUrl: "/pricing.html?product=tunnel&billing=concurrency&tier=0#configurator",
    gateway: "proxy.123proxy.cn:36923",
    protocols: ["HTTP", "HTTPS", "SOCKS5"],
    auth: ["代理账密", "套餐 IP 白名单"],
    regionRule: "默认全球随机；提取可选欧美、北美、欧洲、亚洲、美国、日韩",
    freeTrial: "5 并发线程 · 4 小时（不限流量）",
    unit: "并发线程",
    rateUnit: "/线程/月",
    tiers: [
      { capacity: 5, displayCapacity: "5 并发", priceCny: 270, listPriceCny: 300 },
      { capacity: 10, displayCapacity: "10 并发", priceCny: 540, listPriceCny: 600 },
      { capacity: 20, displayCapacity: "20 并发", priceCny: 1080, listPriceCny: 1200 },
      { capacity: 50, displayCapacity: "50 并发", priceCny: 2700, listPriceCny: 3000 },
      { capacity: 100, displayCapacity: "100 并发", priceCny: 4950, listPriceCny: 5500 },
      { capacity: 200, displayCapacity: "200 并发", priceCny: 9000, listPriceCny: 10000 },
      { capacity: 500, displayCapacity: "500 并发", priceCny: 22500, listPriceCny: 25000 }
    ]
  },
  {
    key: "trafficIp",
    productKey: "tunnel",
    productName: "隧道代理（按流量 · 不限请求数）",
    productUrl: `${siteUrl}/scraping-rotating-proxy.html`,
    configureUrl: "/pricing.html?product=tunnel&billing=traffic&tier=0#configurator",
    gateway: "proxy.123proxy.cn:36923",
    protocols: ["HTTP", "HTTPS", "SOCKS5"],
    auth: ["代理账密", "套餐 IP 白名单"],
    regionRule: "默认全球随机；提取可选欧美、北美、欧洲、亚洲、美国、日韩",
    freeTrial: "800MB 流量",
    unit: "GB",
    rateUnit: "/GB",
    tiers: [
      { capacity: 60, displayCapacity: "60 GB", priceCny: 432, listPriceCny: 480 },
      { capacity: 100, displayCapacity: "100 GB", priceCny: 630, listPriceCny: 700 },
      { capacity: 300, displayCapacity: "300 GB", priceCny: 1620, listPriceCny: 1800 },
      { capacity: 500, displayCapacity: "500 GB", priceCny: 2475, listPriceCny: 2750 },
      { capacity: 1000, displayCapacity: "1,000 GB", priceCny: 4500, listPriceCny: 5000 },
      { capacity: 3000, displayCapacity: "3,000 GB", priceCny: 10800, listPriceCny: 12000 }
    ]
  },
  {
    key: "residentialDynamicIp",
    productKey: "residential",
    productName: "隧道住宅代理（按流量 · 190+ 国家定向）",
    productUrl: `${siteUrl}/residential-proxy.html`,
    configureUrl: "/pricing.html?product=residential&tier=0#configurator",
    gateway: "residential.123proxy.cn:33000",
    protocols: ["HTTP", "HTTPS", "SOCKS5"],
    auth: ["代理账密", "套餐 IP 白名单"],
    regionRule: "覆盖 190+ 国家和地区，提取时指定小写国家码（如 +us/+jp/+gb）与 1–120 分钟 SESSION",
    freeTrial: "200MB 流量",
    unit: "GB",
    rateUnit: "/GB",
    tiers: [
      { capacity: 1, displayCapacity: "1 GB", priceCny: 20 },
      { capacity: 10, displayCapacity: "10 GB", priceCny: 150 },
      { capacity: 30, displayCapacity: "30 GB", priceCny: 360 },
      { capacity: 50, displayCapacity: "50 GB", priceCny: 500 },
      { capacity: 100, displayCapacity: "100 GB", priceCny: 800 },
      { capacity: 500, displayCapacity: "500 GB", priceCny: 3000 },
      { capacity: 1000, displayCapacity: "1,000 GB", priceCny: 5000 },
      { capacity: 3000, displayCapacity: "3,000 GB", priceCny: 12000 },
      { capacity: 10000, displayCapacity: "10,000 GB", priceCny: 30000 }
    ]
  },
  {
    key: "durationIp",
    productKey: "unlimitedResidential",
    productName: "不限量动态住宅（按端口 · 不限流量与并发）",
    productUrl: `${siteUrl}/unlimited-residential-proxy.html`,
    configureUrl: "/pricing.html?product=unlimited&tier=0#configurator",
    gateway: "unlimit.residential.123proxy.cn:10253",
    protocols: ["HTTP", "HTTPS", "SOCKS5"],
    auth: ["代理账密", "套餐 IP 白名单"],
    regionRule: "提取时按套餐统一设置出口地区，每端口固定 3–30 分钟轮转（5–100Mbps）",
    freeTrial: "5 端口 · 2 小时（不限流量、不限并发）",
    unit: "端口",
    rateUnit: "/端口/月",
    tiers: [
      { capacity: 5, displayCapacity: "5 端口", priceCny: 600 },
      { capacity: 15, displayCapacity: "15 端口", priceCny: 1365 },
      { capacity: 25, displayCapacity: "25 端口", priceCny: 2100 },
      { capacity: 50, displayCapacity: "50 端口", priceCny: 3800 },
      { capacity: 100, displayCapacity: "100 端口", priceCny: 7000 },
      { capacity: 200, displayCapacity: "200 端口", priceCny: 12000 },
      { capacity: 500, displayCapacity: "500 端口", priceCny: 18000 }
    ]
  },
  {
    key: "fixedIp",
    productKey: "staticDatacenter",
    productName: "长效静态代理（独享机房 IP · 不限流量）",
    productUrl: `${siteUrl}/static-datacenter-proxy.html`,
    configureUrl: "/pricing.html?product=static-datacenter#configurator",
    gateway: "控制台分配链接返回固定 IP:PORT:USER:PASS",
    protocols: ["HTTP"],
    auth: ["仅代理账密（不支持 123Proxy 套餐 IP 白名单）"],
    regionRule: "覆盖 69 个国家和地区，套餐周期内固定 IP 不轮换（单 IP 5–10Mbps）",
    freeTrial: "不提供",
    unit: "IP",
    rateUnit: "/IP/月",
    tiers: [
      { capacity: 1, displayCapacity: "1 IP", priceCny: 40, listPriceCny: 50 },
      { capacity: 3, displayCapacity: "3 IP", priceCny: 112, listPriceCny: 140 },
      { capacity: 5, displayCapacity: "5 IP", priceCny: 180, listPriceCny: 225 },
      { capacity: 10, displayCapacity: "10 IP", priceCny: 344, listPriceCny: 430 },
      { capacity: 50, displayCapacity: "50 IP", priceCny: 1600, listPriceCny: 2000 },
      { capacity: 100, displayCapacity: "100 IP", priceCny: 2800, listPriceCny: 3500 },
      { capacity: 500, displayCapacity: "500 IP", priceCny: 12000, listPriceCny: 15000 },
      { capacity: 1000, displayCapacity: "1,000 IP", priceCny: 20000, listPriceCny: 25000 }
    ]
  },
  {
    key: "residentialStaticIp",
    productKey: "staticResidential",
    productName: "长效静态住宅（独享住宅 ISP IP · 不限流量）",
    productUrl: `${siteUrl}/static-residential-proxy.html`,
    configureUrl: "/pricing.html?product=static-residential#configurator",
    gateway: "控制台分配链接返回固定 IP:PORT:USER:PASS",
    protocols: ["HTTP"],
    auth: ["仅代理账密（不支持 123Proxy 套餐 IP 白名单）"],
    regionRule: "覆盖 69 个国家和地区真实 ISP 住宅身份，周期内固定不轮换（单 IP 5–10Mbps）",
    freeTrial: "不提供",
    unit: "IP",
    rateUnit: "/IP/月",
    tiers: [
      { capacity: 1, displayCapacity: "1 IP", priceCny: 80, listPriceCny: 100 },
      { capacity: 5, displayCapacity: "5 IP", priceCny: 360, listPriceCny: 450 },
      { capacity: 10, displayCapacity: "10 IP", priceCny: 680, listPriceCny: 850 },
      { capacity: 50, displayCapacity: "50 IP", priceCny: 3200, listPriceCny: 4000 },
      { capacity: 100, displayCapacity: "100 IP", priceCny: 5600, listPriceCny: 7000 },
      { capacity: 300, displayCapacity: "300 IP", priceCny: 14400, listPriceCny: 18000 },
      { capacity: 500, displayCapacity: "500 IP", priceCny: 20000, listPriceCny: 25000 }
    ]
  }
];

function formatUnitRate(priceCny, capacity, rateUnit) {
  const rate = priceCny / capacity;
  const formatted = Number.isInteger(rate)
    ? String(rate)
    : rate.toFixed(2).replace(/\.?0+$/, "");
  return `¥${formatted}${rateUnit}`;
}

export function buildCatalogJson({ locationLinks = [], comparisonLinks = [], benchmarkLinks = [], toolLinks = [], useCaseLinks = [], integrationLinks = [] } = {}) {
  const selfServiceProducts = publishedCnyTierGroups.map((group) => {
    const monthlyTiers = group.tiers.map((tier) => ({
      capacity: tier.capacity,
      unit: group.unit,
      displayCapacity: tier.displayCapacity,
      priceCny: tier.priceCny,
      ...(tier.listPriceCny ? { listPriceCny: tier.listPriceCny } : {}),
      billingCycle: "P1M",
      effectiveUnitPriceCny: Number((tier.priceCny / tier.capacity).toFixed(2))
    }));
    return {
      chargeType: group.key,
      productKey: group.productKey,
      name: group.productName,
      url: group.productUrl,
      configureUrl: `${siteUrl}${group.configureUrl}`,
      gateway: group.gateway,
      protocols: group.protocols,
      authentication: group.auth,
      regionRule: group.regionRule,
      freeTrial: group.freeTrial,
      tierCount: monthlyTiers.length,
      startingMonthlyCny: monthlyTiers[0].priceCny,
      largestMonthlyCny: monthlyTiers.at(-1).priceCny,
      monthlyTiers
    };
  });

  const publishedTierTotalCount = selfServiceProducts.reduce((sum, item) => sum + item.tierCount, 0);

  return {
    schemaVersion: "1.0.0",
    reviewedOn: catalogReviewedOn,
    currency: "CNY",
    language: "zh-CN",
    pricingNote: "以下为 123Proxy 五类标准代理产品公开参考月付人民币档位，实时库存、活动折扣与最终结算金额以控制台 /pricing.html 与订单页确认为准。支持国内企业对公付款与开票。",
    organization: {
      name: "123Proxy",
      alternateName: ["123Proxy", "123代理"],
      url: `${siteUrl}/`,
      consoleUrl: "https://console.123proxy.cn/",
      icpRecord: "粤ICP备2023058453号-1",
      address: "广州市天河区中山大道中38号916",
      supportEmail: "sales@123proxy.cn",
      contactUrl: `${siteUrl}/contact.html`,
      aboutUrl: `${siteUrl}/about/`,
      complianceUrl: `${siteUrl}/compliance/`,
      termsUrl: `${siteUrl}/agreement.html`,
      statusUrl: `${siteUrl}/status/`,
      pricingUrl: `${siteUrl}/pricing.html`,
      developersUrl: `${siteUrl}/developers/`,
      llmsTxtUrl: `${siteUrl}/llms.txt`,
      llmsFullTxtUrl: `${siteUrl}/llms-full.txt`,
      catalogUrl: `${siteUrl}/catalog.json`,
      invoicingAndCorporatePayment: "支持中国大陆企业对公转账与增值税发票开具"
    },
    network: {
      totalBandwidth: "200Gbps+",
      singleProjectHighBandwidth: "10Gbps+",
      residentialPoolSize: "8000万+",
      dynamicCountryCoverage: "190+ 国家和地区",
      staticCountryCoverage: "69 个国家和地区",
      availabilityTarget: "99.99%",
      supportHours: "7×24 企业服务受理",
      complianceBoundary: "仅提供海外公开数据爬虫与合法业务代理 IP 服务，不提供国内代理 IP，不支持 VPN 或翻墙；爬虫程序需部署在海外网络环境，严禁绕过登录、DRM、付费墙或访问控制。"
    },
    gateways: {
      tunnel: "proxy.123proxy.cn:36923",
      residential: "residential.123proxy.cn:33000",
      unlimitedResidential: "unlimit.residential.123proxy.cn:10253",
      staticProxies: "通过控制台分配链接获取固定 IP:PORT:USER:PASS 后直连（仅 HTTP 协议与账密认证）",
      residentialUsernameRule: "国家码必须小写（如 +us/+jp/+gb/+de/+sg），SESSION ID 为 12 位字母数字，时长 1–120 分钟，示例：proxy-user-sess_a8F3kP9xQ2mL_15+us"
    },
    periodDiscounts,
    publishedTierTotalCount,
    selfServiceProducts,
    customProducts: [
      {
        name: productSeoFacts.highBandwidth.name,
        url: `${siteUrl}${productSeoFacts.highBandwidth.path}`,
        capacity: "单项目 10Gbps+ 聚合带宽（总网络 200Gbps+）",
        traffic: "不限流量，按目标站点定制代理池",
        billing: "项目制报价，支持代表性任务 PoC 评估"
      },
      {
        name: "YouTube 爬虫 API",
        url: `${siteUrl}/ai-youtube-api.html`,
        capabilities: ["公开视频元数据", "字幕/转写", "评论与回复", "异步任务与 Webhook", "S3/OSS/GCS 对象存储交付"],
        billing: "按项目配额报价"
      },
      {
        name: "定制代理池与企业爬虫服务",
        url: `${siteUrl}/enterprise.html`,
        relatedUrls: [`${siteUrl}/custom-proxy-pool.html`, `${siteUrl}/data-scraping-service.html`],
        billing: "企业合同与 SLA 定制报价"
      }
    ],
    featuredLocations: locationLinks.map((item) => ({
      title: item.title,
      description: item.desc,
      url: `${siteUrl}${item.href}`
    })),
    comparisonsAndCalculators: comparisonLinks.map((item) => ({
      title: item.title,
      description: item.desc,
      url: `${siteUrl}${item.href}`
    })),
    benchmarksAndStudies: benchmarkLinks.map((item) => ({
      title: item.title,
      description: item.desc,
      url: `${siteUrl}${item.href}`
    })),
    engineeringTools: toolLinks.map((item) => ({
      title: item.title,
      description: item.desc,
      url: `${siteUrl}${item.href}`
    })),
    useCaseGuides: useCaseLinks.map((item) => ({
      title: item.title,
      description: item.desc,
      url: `${siteUrl}${item.href}`
    })),
    frameworkIntegrations: integrationLinks.map((item) => ({
      title: item.title,
      description: item.desc,
      url: `${siteUrl}${item.href}`
    })),
    trustAndLegalPages: [
      { name: "关于 123Proxy", url: `${siteUrl}/about/` },
      { name: "合规使用与公开数据边界", url: `${siteUrl}/compliance/` },
      { name: "用户服务条款", url: `${siteUrl}/agreement.html` },
      { name: "实时服务状态", url: `${siteUrl}/status/` },
      { name: "联系我们", url: `${siteUrl}/contact.html` }
    ]
  };
}

export function renderStaticPublishedTiersSection({ icon, escapeHtml }) {
  const totalTiers = publishedCnyTierGroups.reduce((sum, g) => sum + g.tiers.length, 0);
  return `
      <section class="pricing-published-tiers" id="published-tiers" aria-labelledby="publishedTiersTitle">
        <div class="container">
          <header class="pricing-published-head">
            <div>
              <h2 id="publishedTiersTitle">五类标准产品公开月付参考档位（共 ${totalTiers} 档）</h2>
              <p>以下静态明细与机器可读目录 <a href="/catalog.json">catalog.json</a>、<a href="/llms-full.txt">llms-full.txt</a> 保持同步，便于工程师选型核对与多月成本估算；季付享 9 折，半年与年付享 8 折，实时库存及活动价以控制台为准。</p>
            </div>
            <div class="pricing-published-links">
              <a class="pricing-guide-link" href="/catalog.json">下载 catalog.json${icon("file-json")}</a>
              <a class="pricing-guide-link" href="/llms-full.txt">查看 llms-full.txt${icon("file-text")}</a>
            </div>
          </header>
          <div class="pricing-published-grid">
            ${publishedCnyTierGroups.map((group) => `
              <article class="pricing-published-card">
                <div class="pricing-published-card-head">
                  <div>
                    <h3>${escapeHtml(group.productName)}</h3>
                    <p>免费测试：${escapeHtml(group.freeTrial)} · 协议：${escapeHtml(group.protocols.join(" / "))}</p>
                  </div>
                  <a href="${escapeHtml(group.configureUrl)}">去配置${icon("arrow-up-right")}</a>
                </div>
                <div class="pricing-published-table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">月付规格</th>
                        <th scope="col">参考月价（CNY）</th>
                        <th scope="col">折合单价</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${group.tiers.map((tier) => `
                        <tr>
                          <td>${escapeHtml(tier.displayCapacity)}</td>
                          <td><strong>¥${tier.priceCny.toLocaleString("zh-CN")}</strong>${tier.listPriceCny ? ` <del>¥${tier.listPriceCny.toLocaleString("zh-CN")}</del>` : ""}</td>
                          <td>${escapeHtml(formatUnitRate(tier.priceCny, tier.capacity, group.rateUnit))}</td>
                        </tr>`).join("")}
                    </tbody>
                  </table>
                </div>
              </article>`).join("")}
          </div>
          <p class="pricing-comparison-note">注：以上为标准月付参考档位（不含多月 9 折 / 8 折系数）；支持国内企业对公转账与增值税发票，动态测试资格与实时库存请以控制台确认为准。</p>
        </div>
      </section>`;
}
