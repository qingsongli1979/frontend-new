import { lastModifiedForRoute, seoOrganization, siteUrl } from "./seo-entities.mjs";
import { comparePhase2Links, comparePhase2Order, comparePhase2Pages } from "./phase2-compare-content.mjs";
import { benchmarkLinks, benchmarkOrder, benchmarkPages } from "./phase2-benchmarks-content.mjs";
import { renderToolWidget, toolLinks, toolOrder, toolPages } from "./phase2-tools-content.mjs";
import { phase3LocationLinks, phase3LocationOrder, phase3LocationPages } from "./phase3-locations-content.mjs";
import { phase3UseCaseLinks, phase3UseCaseOrder, phase3UseCasePages } from "./phase3-usecases-content.mjs";
import { phase3IntegrationLinks, phase3IntegrationOrder, phase3IntegrationPages } from "./phase3-integrations-content.mjs";

export { comparePhase2Links, benchmarkLinks, toolLinks, phase3LocationLinks, phase3UseCaseLinks, phase3IntegrationLinks };

const registerUrl = "https://console.123proxy.cn/register.html";

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatInlineCode(value = "") {
  return escapeHtml(value).replace(/`([^`\n]+)`/g, "<code>$1</code>");
}

function stripInlineCode(value = "") {
  return String(value).replace(/`([^`\n]+)`/g, "$1");
}

const icon = (name) => `<i data-lucide="${name}" aria-hidden="true"></i>`;

function normalizeRootRelativeMarkup(markup) {
  return markup
    .replaceAll('src="assets/', 'src="/assets/')
    .replace(/href="((?!https?:|mailto:|tel:|#|\/)[^"]+)"/g, 'href="/$1"');
}

function makeRegionCodeExample({ regionLabel, countryCode, tunnelPreset }) {
  if (countryCode) {
    return `import os
import requests

# ${regionLabel}隧道住宅代理（提取时在用户名中指定小写国家码 +${countryCode} 与 SESSION）
proxy_user = os.environ["PROXY_USER"]  # 示例: user-sess_a8F3kP9xQ2mL_15+${countryCode}
proxy_pass = os.environ["PROXY_PASS"]
proxy_url = f"http://{proxy_user}:{proxy_pass}@residential.123proxy.cn:33000"

response = requests.get(
    "https://httpbin.org/ip",
    proxies={"http": proxy_url, "https": proxy_url},
    timeout=(15, 30),
)
response.raise_for_status()
print(response.json())`;
  }

  return `import os
import requests

# ${regionLabel}不限流量隧道代理（控制台提取时选择“${tunnelPreset}”区域）
proxy_user = os.environ["PROXY_USER"]
proxy_pass = os.environ["PROXY_PASS"]
proxy_url = f"http://{proxy_user}:{proxy_pass}@proxy.123proxy.cn:36923"

response = requests.get(
    "https://httpbin.org/ip",
    proxies={"http": proxy_url, "https": proxy_url},
    timeout=(15, 30),
)
response.raise_for_status()
print(response.json())`;
}

function buildLocationPage({
  key,
  slug,
  regionName,
  countryCode,
  tunnelPreset,
  title,
  keywords,
  description,
  h1,
  lead,
  heroFacts,
  metrics,
  tableIntro,
  tableRows,
  workloads,
  codeIntro,
  codeNotes,
  faqs
}) {
  return {
    key,
    kind: "location",
    output: `locations/${slug}/index.html`,
    route: `/locations/${slug}/`,
    breadcrumbParent: { name: "全球地区代理", href: "/locations/" },
    name: `${regionName}代理 IP`,
    serviceType: `${regionName}海外代理 IP 服务`,
    title,
    keywords,
    description,
    h1,
    lead,
    primaryCta: { label: "免费测试动态代理", href: registerUrl, external: true },
    secondaryCta: { label: "查看实时价格", href: "/pricing.html" },
    points: [
      `${regionName}真实住宅与静态资源`,
      "支持 HTTP(S) / SOCKS5（静态为 HTTP）",
      "购买不锁地区，提取时按需指定",
      "海外公开数据合规边界"
    ],
    panelTitle: `${regionName}代理接入速览`,
    panelBadge: countryCode ? `国家码 +${countryCode}` : tunnelPreset,
    heroFacts,
    metrics,
    navLinks: [
      ["#comparison", "可选产品对比"],
      ["#scenarios", "适用爬虫场景"],
      ["#code", "代码接入示例"],
      ["#faq", "常见问题"],
      ["#related", "更多地区与选型"]
    ],
    tableTitle: `${regionName}可用代理产品与计费对比`,
    tableIntro,
    tableHeaders: ["代理产品", `${regionName}定向方式`, "计费与起步价", "协议与认证", "免费测试", "入口"],
    tableRows,
    workloadsTitle: `${regionName}代理 IP 典型业务场景`,
    workloadsIntro: `结合目标站点对 ${regionName} 出口身份、会话时长与吞吐量的要求，选择对应产品可明显降低重试率与单次请求成本。`,
    workloads,
    codeTitle: `快速接入 ${regionName}代理网关`,
    codeIntro,
    codeLabel: countryCode
      ? `Python requests · 隧道住宅代理 (+${countryCode})`
      : `Python requests · 隧道代理 (${tunnelPreset})`,
    code: makeRegionCodeExample({ regionLabel: regionName, countryCode, tunnelPreset }),
    codeNotes,
    faqs,
    ctaTitle: `测试 ${regionName}海外代理 IP 连通率`,
    ctaText: `动态类产品（隧道代理、隧道住宅、不限量动态住宅）可申请免费测试；如需 ${regionName} 长期固定 IP 或 10Gbps+ 高带宽定制池，可直接联系技术方案专家。`
  };
}

export const seoLandingPages = {
  locationUs: buildLocationPage({
    key: "location-us",
    slug: "us-proxy",
    regionName: "美国",
    countryCode: "us",
    tunnelPreset: "美国 / 北美 / 欧美",
    title: "美国代理IP - 美国住宅代理、静态ISP住宅与不限流量隧道代理 | 123Proxy",
    keywords: "美国代理IP,美国住宅代理IP,美国静态住宅IP,美国ISP代理,美国不限流量代理,美国SOCKS5代理",
    description: "123Proxy 提供美国海外代理 IP，覆盖美国动态住宅代理（+us 定向、¥3/GB 起）、美国不限量动态住宅端口、美国独享静态住宅 ISP 与静态机房 IP，适配电商价格监测、SEO 排名与 AI 爬虫。",
    h1: "美国海外代理 IP：住宅动态、静态 ISP 与不限流量方案",
    lead: "面向跨境数据研究、北美公开网页爬虫与 AI 语料抓取，123Proxy 提供美国动态住宅（支持 +us 国家定向与 SESSION）、欧美/美国隧道代理、不限量动态住宅端口及美国独享长效静态 IP。",
    heroFacts: [
      ["隧道住宅定向", "提取时指定 +us 与 SESSION"],
      ["隧道代理区域", "提取可选 美国 / 北美 / 欧美"],
      ["静态 IP 覆盖", "美国机房与美国住宅 ISP 均支持"],
      ["动态免费测试", "隧道 5 线程 4h / 住宅 200MB"]
    ],
    metrics: [
      ["8000万+", "全球住宅 IP 池（含美国主力资源）"],
      ["¥3/GB 起", "美国隧道住宅按实际流量计费"],
      ["¥40/月起", "美国独享静态机房 IP（不限流量）"],
      ["10Gbps+", "高带宽 AI 数据单项目聚合能力"]
    ],
    tableIntro: "购买套餐时均无需锁定美国地区，在控制台或 API 提取代理时按各产品能力选择美国出口。",
    tableRows: [
      ["隧道住宅代理", "提取指定 +us，支持 1–120 分钟 SESSION", "仅按流量，¥3/GB 起（1GB ¥20 起）", "HTTP(S) / SOCKS；账密或白名单", "200MB 流量", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["隧道代理", "提取可选 美国 / 北美 / 欧美 区域", "并发不限流量 ¥270/月起，或按流量", "HTTP(S) / SOCKS；账密或白名单", "5 线程 4h 或 800MB", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["不限量动态住宅", "提取时整套设为美国，3–30 分钟轮转", "按端口不限流量并发，5 端口 ¥600/月起", "HTTP(S) / SOCKS；账密或白名单", "5 端口 2 小时", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["长效静态代理", "69 国清单中提取美国固定机房 IP", "按 IP 不限流量，¥40/月起（低至 ¥20）", "HTTP；仅代理账密", "不提供", { label: "查看长效静态", href: "/static-datacenter-proxy.html" }],
      ["长效静态住宅", "69 国清单中提取美国固定住宅 ISP IP", "按 IP 不限流量，¥80/月起（低至 ¥40）", "HTTP；仅代理账密", "不提供", { label: "查看静态住宅", href: "/static-residential-proxy.html" }]
    ],
    workloads: [
      { index: "01", title: "北美电商与商品公开数据监测", text: "使用美国动态住宅（+us + SESSION）连续抓取商品详情、价格、库存与公开评价，获取真实的美国本地展示结果。", meta: "推荐：隧道住宅代理 / 隧道代理", href: "/residential-proxy.html", linkLabel: "了解隧道住宅代理" },
      { index: "02", title: "美国本地 SERP 与广告落地页核验", text: "按美国住宅出口检查搜索引擎本地排名、广告展示与多步骤落地页跳转，适合自动化浏览器与定时任务。", meta: "推荐：隧道住宅 / 不限量动态住宅", href: "/unlimited-residential-proxy.html", linkLabel: "了解不限量动态住宅" },
      { index: "03", title: "美国固定出口与长期住宅会话", text: "需要长期保持同一美国来源 IP（合作方白名单、定时同步或稳定住宅身份）时，选择美国独享静态代理或静态住宅 ISP。", meta: "推荐：长效静态代理 / 长效静态住宅", href: "/static-residential-proxy.html", linkLabel: "了解长效静态住宅" }
    ],
    codeIntro: "使用固定住宅网关 residential.123proxy.cn:33000，在完整代理用户名末尾追加小写国家码 +us 即可路由至美国住宅出口；如需持续高并发不限流量，可改用隧道代理网关并在提取时选择“美国”区域。",
    codeNotes: [
      "隧道住宅代理国家码必须为小写（+us），SESSION 时长支持 1–120 分钟",
      "美国长效静态代理与长效静态住宅使用分配链接获取固定 IP，通过 HTTP 账密直连",
      "高并发视频、图片或英文大模型语料下载可联系配置美国/欧美高带宽定制代理池"
    ],
    faqs: [
      ["美国住宅代理支持指定到州或城市吗？", "当前隧道住宅代理承诺国家/地区级定位（+us），不承诺城市或州级精确定向；具体实时可用资源以控制台提取页为准。"],
      ["需要不限流量的美国代理 IP 应该选哪款？", "高频 HTTP 代码爬虫首选隧道代理按并发线程套餐（¥270/月起，提取选美国或北美/欧美）；浏览器自动化长期运行首选不限量动态住宅（5 端口 ¥600/月起）；大规模音视频或 AI 数据下载选 10Gbps+ 高带宽代理。"],
      ["美国长效静态住宅和美国静态机房 IP 有什么区别？", "两者均为独享固定 IP、不限流量（单 IP 5–10Mbps）、仅 HTTP 账密认证且不提供免费测试。区别在于静态住宅属于真实美国 ISP 住宅网络身份（¥80/月起），静态代理属于数据中心机房 IP（¥40/月起）。"],
      ["购买美国代理套餐时要先选好地区吗？", "不需要。123Proxy 所有标准套餐购买时均不锁定地区，在控制台提取或分配代理时再选择美国出口。"],
      ["美国代理 IP 可以用于翻墙或个人 VPN 吗？", "不可以。123Proxy 仅提供海外公开数据爬虫与合法业务代理服务，不支持 VPN 或翻墙，且爬虫程序需部署在海外网络环境。"]
    ]
  }),

  locationJapan: buildLocationPage({
    key: "location-japan",
    slug: "japan-proxy",
    regionName: "日本",
    countryCode: "jp",
    tunnelPreset: "日韩 / 亚洲",
    title: "日本代理IP - 日本住宅代理、静态ISP住宅与日韩爬虫代理 | 123Proxy",
    keywords: "日本代理IP,日本住宅代理IP,日本静态住宅IP,日本ISP代理,日本爬虫代理,日韩代理IP",
    description: "123Proxy 提供日本海外代理 IP，支持日本动态住宅（+jp 定向、¥3/GB 起）、日韩隧道代理、不限量动态住宅端口及日本独享静态住宅 ISP 与静态机房 IP，满足日本站群与公开数据爬取。",
    h1: "日本海外代理 IP：动态住宅、静态 ISP 与日韩高速隧道",
    lead: "针对日本电商、内容平台、游戏资讯及亚太公开网页爬虫需求，提供日本动态住宅（+jp 定向与 SESSION）、日韩隧道代理、不限量动态住宅端口以及日本独享固定 IP。",
    heroFacts: [
      ["隧道住宅定向", "提取时指定 +jp 与 SESSION"],
      ["隧道代理区域", "提取可选 日韩 / 亚洲 区域"],
      ["静态 IP 覆盖", "日本机房与日本住宅 ISP 均支持"],
      ["动态免费测试", "隧道 5 线程 4h / 住宅 200MB"]
    ],
    metrics: [
      ["+jp 定向", "隧道住宅精准匹配日本住宅出口"],
      ["¥3/GB 起", "按实际流量计费，无请求次数限制"],
      ["¥40/月起", "日本独享静态机房 IP（不限流量）"],
      ["¥80/月起", "日本独享静态住宅 ISP（不限流量）"]
    ],
    tableIntro: "可根据日本目标站点的访问频率、是否要求纯日本出口及预算模式选择对应产品。",
    tableRows: [
      ["隧道住宅代理", "提取指定 +jp，支持 1–120 分钟 SESSION", "仅按流量，¥3/GB 起（1GB ¥20 起）", "HTTP(S) / SOCKS；账密或白名单", "200MB 流量", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["隧道代理", "提取可选 日韩 / 亚洲 区域", "并发不限流量 ¥270/月起，或按流量", "HTTP(S) / SOCKS；账密或白名单", "5 线程 4h 或 800MB", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["不限量动态住宅", "提取时整套设为日本，3–30 分钟轮转", "按端口不限流量并发，5 端口 ¥600/月起", "HTTP(S) / SOCKS；账密或白名单", "5 端口 2 小时", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["长效静态代理", "69 国清单中提取日本固定机房 IP", "按 IP 不限流量，¥40/月起（低至 ¥20）", "HTTP；仅代理账密", "不提供", { label: "查看长效静态", href: "/static-datacenter-proxy.html" }],
      ["长效静态住宅", "69 国清单中提取日本固定住宅 ISP IP", "按 IP 不限流量，¥80/月起（低至 ¥40）", "HTTP；仅代理账密", "不提供", { label: "查看静态住宅", href: "/static-residential-proxy.html" }]
    ],
    workloads: [
      { index: "01", title: "日本电商价格与日语公开商品爬取", text: "通过日本住宅出口（+jp）获取日语本地化商品页、价格与评论分页，结合 SESSION 保持分页连续性。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
      { index: "02", title: "日韩高频网页与多模态内容爬取", text: "不严格要求单一日本国家码时，使用隧道代理“日韩”并发线程方案可不限流量持续抓取，单次请求成本更低。", meta: "推荐：隧道代理 / 不限量动态住宅", href: "/scraping-rotating-proxy.html", linkLabel: "查看隧道代理" },
      { index: "03", title: "日本固定住宅 ISP 长期访问与白名单", text: "需要持续保持同一日本 ISP 网络身份或合作方来源白名单时，选择日本长效静态住宅或静态数据中心 IP。", meta: "推荐：长效静态住宅 / 长效静态代理", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" }
    ],
    codeIntro: "通过 residential.123proxy.cn:33000 网关并在代理用户名末尾追加 +jp，即可指定日本动态住宅出口；需要每端口不限并发执行 Playwright/Selenium 时可选择不限量动态住宅并设置日本套餐地区。",
    codeNotes: [
      "隧道代理仅支持“日韩 / 亚洲”粗粒度预设；要求 100% 日本单一国家出口时请选隧道住宅（+jp）或日本静态代理",
      "日本静态住宅 ISP 与静态机房 IP 按月/季/半年/年计费，季付 9 折、半年与年付 8 折",
      "免费测试支持隧道代理、隧道住宅与不限量动态住宅，静态产品直接按套餐购买"
    ],
    faqs: [
      ["为什么隧道代理选“日韩”会出现韩国 IP？", "隧道代理只支持粗粒度区域预设（欧美、北美、欧洲、亚洲、美国、日韩）。如果业务严格要求全部出口均为日本，请选用隧道住宅代理（+jp）、不限量动态住宅（套餐设日本）或日本长效静态代理。"],
      ["日本住宅代理如何保持同一个日本 IP 翻页？", "在隧道住宅代理的账密用户名中加入 12 位 SESSION ID 与 1–120 分钟时长参数及 +jp 国家码即可尽量复用同一日本住宅出口。"],
      ["日本长效静态住宅提供免费试用吗？", "不提供。长效静态代理与长效静态住宅均直接购买付费套餐，支持 1 IP 起购（静态机房 ¥40/月起、静态住宅 ¥80/月起）。"],
      ["日本代理支持 SOCKS5 协议吗？", "隧道代理、隧道住宅代理与不限量动态住宅均支持 HTTP(S) 和 SOCKS；长效静态代理与长效静态住宅仅支持 HTTP 协议与代理账密认证。"]
    ]
  }),

  locationUk: buildLocationPage({
    key: "location-uk",
    slug: "uk-proxy",
    regionName: "英国",
    countryCode: "gb",
    tunnelPreset: "欧洲 / 欧美",
    title: "英国代理IP - 英国住宅代理、静态ISP住宅与欧洲爬虫代理 | 123Proxy",
    keywords: "英国代理IP,英国住宅代理IP,英国静态住宅IP,英国ISP代理,英国爬虫代理",
    description: "123Proxy 提供英国海外代理 IP，支持英国动态住宅（+gb 国家定向、¥3/GB 起）、不限量动态住宅端口、英国独享长效静态住宅 ISP 与机房 IP，适配欧洲电商监测与公开数据爬取。",
    h1: "英国海外代理 IP：真实住宅定向与独享固定 ISP 方案",
    lead: "针对英国与欧洲市场公开数据监测、本地搜索结果研究与长期会话任务，提供英国动态住宅（+gb 定向）、欧洲/欧美隧道代理、不限量动态住宅及英国独享静态 IP。",
    heroFacts: [
      ["隧道住宅定向", "提取时指定 +gb 与 SESSION"],
      ["隧道代理区域", "提取可选 欧洲 / 欧美 区域"],
      ["静态 IP 覆盖", "英国机房与英国住宅 ISP 均支持"],
      ["动态免费测试", "隧道 5 线程 4h / 住宅 200MB"]
    ],
    metrics: [
      ["+gb 定向", "ISO 国家码精确匹配英国住宅出口"],
      ["¥3/GB 起", "英国隧道住宅按实际传输流量计费"],
      ["¥40/月起", "英国独享静态机房 IP（不限流量）"],
      ["¥80/月起", "英国独享静态住宅 ISP（不限流量）"]
    ],
    tableIntro: "注意英国在标准 ISO 国家码中使用小写 gb（+gb），购买套餐不锁地区，提取代理时按需配置。",
    tableRows: [
      ["隧道住宅代理", "提取指定 +gb，支持 1–120 分钟 SESSION", "仅按流量，¥3/GB 起（1GB ¥20 起）", "HTTP(S) / SOCKS；账密或白名单", "200MB 流量", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["隧道代理", "提取可选 欧洲 / 欧美 区域", "并发不限流量 ¥270/月起，或按流量", "HTTP(S) / SOCKS；账密或白名单", "5 线程 4h 或 800MB", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["不限量动态住宅", "提取时整套设为英国，3–30 分钟轮转", "按端口不限流量并发，5 端口 ¥600/月起", "HTTP(S) / SOCKS；账密或白名单", "5 端口 2 小时", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["长效静态代理", "69 国清单中提取英国固定机房 IP", "按 IP 不限流量，¥40/月起（低至 ¥20）", "HTTP；仅代理账密", "不提供", { label: "查看长效静态", href: "/static-datacenter-proxy.html" }],
      ["长效静态住宅", "69 国清单中提取英国固定住宅 ISP IP", "按 IP 不限流量，¥80/月起（低至 ¥40）", "HTTP；仅代理账密", "不提供", { label: "查看静态住宅", href: "/static-residential-proxy.html" }]
    ],
    workloads: [
      { index: "01", title: "英国本土电商与金融公开资讯抓取", text: "指定 +gb 英国住宅出口访问英镑计价商品页、本地配送信息及英国公开市场数据。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
      { index: "02", title: "英国浏览器自动化长期运行任务", text: "Playwright / Selenium 页面并行加载资源多，使用不限量动态住宅每端口不限并发、不按 GB 计费更省预算。", meta: "推荐：不限量动态住宅", href: "/unlimited-residential-proxy.html", linkLabel: "查看不限量动态住宅" },
      { index: "03", title: "英国固定住宅身份与 API 白名单", text: "选择英国独享静态住宅 ISP 或静态机房 IP，周期内固定不变、不限流量（5–10Mbps）。", meta: "推荐：长效静态住宅 / 长效静态代理", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" }
    ],
    codeIntro: "英国在隧道住宅代理中的国家码为小写 gb（不是 uk），在代理用户名中附带 +gb 即可路由到英国住宅出口。",
    codeNotes: [
      "英国 ISO 两字母国家码为 +gb（全小写），请在控制台提取页确认生成后的完整用户名",
      "同时需要英国与其他欧洲多国轮换抓取时，可使用隧道代理并选择“欧洲”区域",
      "批量采购 3 个月享 9 折、6 个月或 12 个月享 8 折，具体库存以控制台为准"
    ],
    faqs: [
      ["英国隧道住宅代理的国家码是 +uk 还是 +gb？", "按标准 ISO 3166-1 规范，英国国家码为小写 +gb。建议直接通过 123Proxy 控制台提取页生成带国家码的完整代理用户名以避免拼写错误。"],
      ["英国住宅代理和英国静态住宅怎么选？", "大范围页面爬取、按流量灵活测试选隧道住宅（¥3/GB 起）；需要长期固定同一英国住宅 ISP 出口且不按 GB 计费选长效静态住宅（¥80/月起）。"],
      ["能否同时监控英国、德国、法国多个欧洲站点？", "可以。隧道住宅代理可在不同请求的用户名中分别指定 +gb、+de、+fr，同一份流量套餐通用 190+ 国家和地区。"]
    ]
  }),

  locationGermany: buildLocationPage({
    key: "location-germany",
    slug: "germany-proxy",
    regionName: "德国",
    countryCode: "de",
    tunnelPreset: "欧洲 / 欧美",
    title: "德国代理IP - 德国住宅代理、静态ISP住宅与欧洲爬虫代理 | 123Proxy",
    keywords: "德国代理IP,德国住宅代理IP,德国静态住宅IP,欧洲代理IP,德国爬虫代理",
    description: "123Proxy 提供德国海外代理 IP，支持德国动态住宅（+de 国家定向、¥3/GB 起）、不限量动态住宅端口及德国独享静态机房与静态住宅 ISP IP，助力欧洲电商与公开数据抓取。",
    h1: "德国海外代理 IP：欧洲核心住宅池与独享静态方案",
    lead: "面向德国及欧盟市场公开网页爬取、德语商品与价格监测、企业系统固定出口需求，提供德国动态住宅（+de）、欧洲隧道代理、不限量动态住宅与德国独享静态 IP。",
    heroFacts: [
      ["隧道住宅定向", "提取时指定 +de 与 SESSION"],
      ["隧道代理区域", "提取可选 欧洲 / 欧美 区域"],
      ["静态 IP 覆盖", "德国机房与德国住宅 ISP 均支持"],
      ["动态免费测试", "隧道 5 线程 4h / 住宅 200MB"]
    ],
    metrics: [
      ["+de 定向", "精准路由至德国真实住宅出口"],
      ["¥3/GB 起", "同一流量池通用 190+ 国家地区"],
      ["¥40/月起", "德国独享静态机房 IP（不限流量）"],
      ["¥80/月起", "德国独享静态住宅 ISP（不限流量）"]
    ],
    tableIntro: "购买套餐时不锁定德国，提取代理时按业务需要指定 +de 或欧洲区域。",
    tableRows: [
      ["隧道住宅代理", "提取指定 +de，支持 1–120 分钟 SESSION", "仅按流量，¥3/GB 起（1GB ¥20 起）", "HTTP(S) / SOCKS；账密或白名单", "200MB 流量", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["隧道代理", "提取可选 欧洲 / 欧美 区域", "并发不限流量 ¥270/月起，或按流量", "HTTP(S) / SOCKS；账密或白名单", "5 线程 4h 或 800MB", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["不限量动态住宅", "提取时整套设为德国，3–30 分钟轮转", "按端口不限流量并发，5 端口 ¥600/月起", "HTTP(S) / SOCKS；账密或白名单", "5 端口 2 小时", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["长效静态代理", "69 国清单中提取德国固定机房 IP", "按 IP 不限流量，¥40/月起（低至 ¥20）", "HTTP；仅代理账密", "不提供", { label: "查看长效静态", href: "/static-datacenter-proxy.html" }],
      ["长效静态住宅", "69 国清单中提取德国固定住宅 ISP IP", "按 IP 不限流量，¥80/月起（低至 ¥40）", "HTTP；仅代理账密", "不提供", { label: "查看静态住宅", href: "/static-residential-proxy.html" }]
    ],
    workloads: [
      { index: "01", title: "德国及欧盟电商公开数据抓取", text: "使用德国住宅代理（+de）准确获取欧元标价、德语商品参数及本地库存展示。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
      { index: "02", title: "欧洲多国批量网页与公开文档爬取", text: "若任务覆盖德、法、荷等多国公开网页且消耗流量大，选用隧道代理“欧洲”并发线程方案更具性价比。", meta: "推荐：隧道代理 / 高带宽代理", href: "/scraping-rotating-proxy.html", linkLabel: "查看隧道代理" },
      { index: "03", title: "德国固定机房与住宅 ISP 端点", text: "为德国合作方 API 白名单或长期固定会话任务分配独享德国固定 IP，周期内不自动轮换。", meta: "推荐：长效静态代理 / 长效静态住宅", href: "/static-datacenter-proxy.html", linkLabel: "查看长效静态代理" }
    ],
    codeIntro: "通过 residential.123proxy.cn:33000 网关并在完整用户名中携带 +de 即可指定德国动态住宅出口；静态端点在控制台分配后直连固定 IP。",
    codeNotes: [
      "德国动态住宅国家码为小写 +de，可与 1–120 分钟 SESSION 参数组合使用",
      "如需欧洲多国高并发大规模下载，可评估 10Gbps+ 不限流量高带宽代理项目",
      "所有爬取任务均须严格遵守欧盟及目标站点公开数据访问边界"
    ],
    faqs: [
      ["德国代理 IP 可以与欧洲其他国家共享一个套餐吗？", "隧道住宅代理的流量套餐可自由在 190+ 国家/地区间切换；不限量动态住宅按套餐统一设置单一地区；长效静态代理在提取每个固定 IP 时分别从 69 国清单中选择。"],
      ["德国静态机房 IP 支持加入合作方白名单吗？", "支持。长效静态代理分配独享固定出口 IP，可登记至合作方系统来源白名单；连接 123Proxy 代理本身使用分配的 HTTP 账密认证。"],
      ["如何验证德国代理在目标站点的连通率？", "动态类产品（隧道代理、隧道住宅、不限量动态住宅）均可申请免费测试，用真实目标 URL 实测响应时间与有效成功率后再扩容。"]
    ]
  }),

  locationSingapore: buildLocationPage({
    key: "location-singapore",
    slug: "singapore-proxy",
    regionName: "新加坡",
    countryCode: "sg",
    tunnelPreset: "亚洲",
    title: "新加坡代理IP - 新加坡住宅代理、静态ISP与亚太爬虫代理 | 123Proxy",
    keywords: "新加坡代理IP,新加坡住宅代理IP,新加坡静态住宅IP,东南亚代理IP,亚太爬虫代理",
    description: "123Proxy 提供新加坡海外代理 IP，覆盖新加坡动态住宅（+sg 国家定向、¥3/GB 起）、亚洲隧道代理、不限量动态住宅及新加坡独享静态 IP，适合东南亚电商监测与亚太低延迟爬虫。",
    h1: "新加坡海外代理 IP：亚太低延迟住宅与独享静态方案",
    lead: "面向东南亚公开电商数据、亚太金融与新闻资讯爬取，以及新加坡固定出口接入需求，提供新加坡动态住宅（+sg）、亚洲隧道代理、不限量动态住宅与新加坡独享固定 IP。",
    heroFacts: [
      ["隧道住宅定向", "提取时指定 +sg 与 SESSION"],
      ["隧道代理区域", "提取可选 亚洲 区域"],
      ["静态 IP 覆盖", "新加坡机房与住宅 ISP 均支持"],
      ["动态免费测试", "隧道 5 线程 4h / 住宅 200MB"]
    ],
    metrics: [
      ["+sg 定向", "精准匹配新加坡真实住宅出口"],
      ["¥3/GB 起", "按流量计费，190+ 国家通用"],
      ["¥40/月起", "新加坡独享静态机房 IP"],
      ["¥80/月起", "新加坡独享静态住宅 ISP"]
    ],
    tableIntro: "新加坡节点兼具东南亚本地化网络身份与亚太枢纽互联优势，可按流量、并发或固定 IP 灵活选型。",
    tableRows: [
      ["隧道住宅代理", "提取指定 +sg，支持 1–120 分钟 SESSION", "仅按流量，¥3/GB 起（1GB ¥20 起）", "HTTP(S) / SOCKS；账密或白名单", "200MB 流量", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["隧道代理", "提取可选 亚洲 区域", "并发不限流量 ¥270/月起，或按流量", "HTTP(S) / SOCKS；账密或白名单", "5 线程 4h 或 800MB", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["不限量动态住宅", "提取时整套设为新加坡，3–30 分钟轮转", "按端口不限流量并发，5 端口 ¥600/月起", "HTTP(S) / SOCKS；账密或白名单", "5 端口 2 小时", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["长效静态代理", "69 国清单中提取新加坡固定机房 IP", "按 IP 不限流量，¥40/月起（低至 ¥20）", "HTTP；仅代理账密", "不提供", { label: "查看长效静态", href: "/static-datacenter-proxy.html" }],
      ["长效静态住宅", "69 国清单中提取新加坡固定住宅 ISP IP", "按 IP 不限流量，¥80/月起（低至 ¥40）", "HTTP；仅代理账密", "不提供", { label: "查看静态住宅", href: "/static-residential-proxy.html" }]
    ],
    workloads: [
      { index: "01", title: "东南亚跨境电商与本地化公开数据", text: "使用 +sg 新加坡住宅代理及周边东南亚国家码（+my、+th、+id、+vn）统一爬取区域商品与价格信息。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
      { index: "02", title: "亚太公开网页高频并发抓取", text: "对单一国家身份要求宽松时，通过隧道代理“亚洲”并发线程套餐可不限流量持续运行。", meta: "推荐：隧道代理", href: "/scraping-rotating-proxy.html", linkLabel: "查看隧道代理" },
      { index: "03", title: "新加坡企业 API 白名单与固定出口", text: "使用新加坡独享固定数据中心 IP 或静态住宅 ISP，保持长期出口一致、不按 GB 扣费。", meta: "推荐：长效静态代理 / 长效静态住宅", href: "/static-datacenter-proxy.html", linkLabel: "查看长效静态代理" }
    ],
    codeIntro: "使用 residential.123proxy.cn:33000 并在代理用户名末尾附加 +sg 即可路由到新加坡动态住宅出口；同一套餐可无缝切换马来西亚、泰国、印尼等其他东南亚国家。",
    codeNotes: [
      "新加坡动态住宅国家码为小写 +sg，购买套餐时不锁定国家",
      "新加坡位于 69 个长效静态代理与长效静态住宅支持地区清单内",
      "所有标准海外代理均要求爬虫程序部署在海外网络环境，不提供国内代理 IP"
    ],
    faqs: [
      ["新加坡住宅代理可以用于同时抓取东南亚多国吗？", "可以。隧道住宅代理按流量购买，同一套餐可在提取或鉴权参数中随时指定 +sg、+my、+th、+vn、+id、+ph 等国家码。"],
      ["新加坡长效静态代理支持哪些协议和认证方式？", "支持 HTTP 协议与分配的代理账密认证（不支持 123Proxy 套餐 IP 白名单），单 IP 带宽 5–10Mbps 且方案内不限流量。"],
      ["动态代理如何申请免费测试？", "注册后在价格页或控制台选择免费测试并联系客服企业微信，确认资格即可开通测试额度。"]
    ]
  }),

  locationEuropeAmerica: buildLocationPage({
    key: "location-europe-america",
    slug: "europe-america-proxy",
    regionName: "欧美",
    countryCode: null,
    tunnelPreset: "欧美 / 北美 / 欧洲",
    title: "欧美代理IP - 欧美不限流量隧道代理、住宅代理与多国静态池 | 123Proxy",
    keywords: "欧美代理IP,欧美不限流量代理,欧美住宅代理IP,北美欧洲爬虫代理,海外欧美代理",
    description: "123Proxy 欧美代理 IP 覆盖美国、加拿大及欧洲主要互联网市场，提供欧美不限流量隧道并发代理（¥270/月起）、10Gbps+ 高带宽 AI 爬虫代理、欧美动态住宅与多国独享静态 IP。",
    h1: "欧美海外代理 IP：不限流量高并发与多国住宅覆盖",
    lead: "针对英文/欧语全网语料、跨境电商与大规模多模态 AI 数据爬取，123Proxy 在隧道代理中原生提供“欧美 / 北美 / 欧洲”区域预设，同时支持高带宽 10Gbps+ 定制池与欧美多国住宅、静态资源。",
    heroFacts: [
      ["隧道原生预设", "提取直选 欧美 / 北美 / 欧洲"],
      ["不限流量模式", "并发线程 / 端口 / 10Gbps+ 高带宽"],
      ["多国精准定向", "隧道住宅覆盖欧美全主要国家"],
      ["免费测试额度", "隧道 5 线程 4 小时 / 800MB"]
    ],
    metrics: [
      ["¥270/月起", "欧美隧道代理 5 并发线程不限流量"],
      ["200Gbps+", "全球代理网络总带宽支撑"],
      ["10Gbps+", "AI 视频/图片/代码单项目能力"],
      ["8000万+", "全球住宅 IP 池覆盖欧美核心市场"]
    ],
    tableIntro: "欧美大规模爬虫的核心决策在于“按大区不限流量高并发”还是“按单一国家精准住宅定向”，对比如下：",
    tableRows: [
      ["隧道代理（推荐主力）", "提取直选 欧美 / 北美 / 欧洲 区域", "并发不限流量 ¥270/月起，或 ¥3/GB 起", "HTTP(S) / SOCKS；账密或白名单", "5 线程 4h 或 800MB", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["高带宽代理 IP", "按欧美目标站点与任务定制代理池", "不限流量、10Gbps+ 单项目，项目制报价", "HTTP(S) / SOCKS；项目配置", "代表性任务 PoC", { label: "查看高带宽代理", href: "/high-bandwidth-proxy.html" }],
      ["隧道住宅代理", "按请求指定 +us/+gb/+de/+fr/+ca 等", "仅按实际传输流量，¥3/GB 起", "HTTP(S) / SOCKS；账密或白名单", "200MB 流量", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["不限量动态住宅", "提取时按套餐指定欧美目标国，3–30m 轮转", "每端口不限流量并发，5 端口 ¥600/月起", "HTTP(S) / SOCKS；账密或白名单", "5 端口 2 小时", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["长效静态 / 静态住宅", "69 国清单覆盖美、加、英、德、法、荷等", "机房 ¥40/月起，住宅 ISP ¥80/月起", "HTTP；仅代理账密", "不提供", { label: "查看静态住宅", href: "/static-residential-proxy.html" }]
    ],
    workloads: [
      { index: "01", title: "英文与多语种大模型训练数据爬取", text: "抓取欧美新闻、论坛、博客、公开文档、视频与代码仓库时，采用欧美高带宽代理或隧道并发线程方案可显著降低单 TB 成本。", meta: "推荐：高带宽代理 IP / 隧道代理", href: "/ai-data.html", linkLabel: "查看 AI 数据方案" },
      { index: "02", title: "欧美跨境电商与竞品价格持续监测", text: "不需要区分具体国家时用隧道代理“欧美”池高速轮换；需要按美/英/德分别比价时用隧道住宅按国家码精准路由。", meta: "推荐：隧道代理 / 隧道住宅代理", href: "/pricing.html", linkLabel: "查看实时报价" },
      { index: "03", title: "多国浏览器自动化与固定会话环境", text: "为不同欧美站点工作节点分配不限量动态住宅端口或独享静态住宅 ISP，保持稳定会话与可控预算。", meta: "推荐：不限量动态住宅 / 长效静态住宅", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" }
    ],
    codeIntro: "在隧道代理提取页选择“欧美”区域，爬虫代码只需连接固定隧道网关 proxy.123proxy.cn:36923，由云端完成双池自动轮换，无需本地维护 IP 列表。",
    codeNotes: [
      "隧道代理支持爬虫混合池（约 95% 住宅 + 5% 数据中心，速度更快）和 100% 纯住宅池（支持 SESSION）",
      "代码直连 HTTP 协议每个在途请求占用 1 个并发线程；浏览器每打开一个页面约占用 10–20 个并发线程",
      "单项目数据量达到 TB 级或涉及视频/图片批量下载时，建议直接评估高带宽代理 IP"
    ],
    faqs: [
      ["欧美不限流量代理有哪些计费方式？", "123Proxy 提供三种不限流量模式：① 隧道代理按并发线程（¥270/月起，适合 HTTP 高频代码爬虫）；② 不限量动态住宅按端口（5 端口 ¥600/月起，不限并发适合浏览器自动化）；③ 高带宽代理 IP 按项目带宽（10Gbps+，适合 AI 大规模数据下载）。"],
      ["欧美隧道代理和欧美住宅代理哪个更快？", "隧道代理的“爬虫混合池”含约 95% 住宅 IP + 5% 数据中心 IP，公开网页抓取速度通常快于隧道住宅代理；若目标严格要求单一国家纯住宅定向，则选隧道住宅代理。"],
      ["欧美代理适合 yt-dlp 或大规模图片下载吗？", "大规模音视频和图片数据集下载建议直接选用高带宽代理 IP（10Gbps+ 单项目不限流量 + 定制代理池），可先提交代表性样本进行 PoC 测试。"]
    ]
  }),

  compareUnlimitedVsTraffic: {
    key: "compare-unlimited-vs-traffic",
    kind: "compare",
    output: "compare/unlimited-vs-traffic-proxy/index.html",
    route: "/compare/unlimited-vs-traffic-proxy/",
    breadcrumbParent: { name: "选型与对比", href: "/compare/" },
    name: "不限流量代理 vs 按流量代理选型",
    serviceType: "海外代理计费方式对比指南",
    title: "不限流量代理 vs 按流量代理怎么选？并发线程/端口/高带宽成本对比 | 123Proxy",
    keywords: "不限流量代理vs按流量代理,不限流量代理IP怎么选,按并发线程和按流量区别,爬虫代理计费对比,大流量爬虫代理成本",
    description: "深入对比海外代理 IP 按 GB 流量计费与三类不限流量模式（并发线程、不限量住宅端口、10Gbps+ 高带宽），附真实起步价、并发换算公式与文本/浏览器/视频爬虫选型建议。",
    h1: "不限流量代理 vs 按流量代理：爬虫计费模型对比与选型",
    lead: "买代理最容易多花冤枉钱的地方不是单价，而是计费口径与任务特征错配。本页基于 123Proxy 真实套餐口径，对比按 GB 流量、按并发线程、按端口不限量与项目高带宽四种计费模式。",
    primaryCta: { label: "打开实时计价器", href: "/pricing.html", external: false },
    secondaryCta: { label: "申请免费测试对比", href: registerUrl, external: true },
    points: [
      "覆盖 4 种真实计费口径",
      "附并发线程与 QPS 换算逻辑",
      "区分 HTTP 代码爬虫与浏览器任务",
      "基于 123Proxy 公开价格与边界"
    ],
    panelTitle: "一句话选型结论",
    panelBadge: "成本优化指南",
    heroFacts: [
      ["纯文本 / 波动任务", "按流量（¥3/GB 起）最灵活"],
      ["高频 HTTP 代码爬虫", "隧道并发线程（¥270/月起）"],
      ["Playwright / 浏览器", "不限量端口（¥600/月起）"],
      ["视频 / 图片 / AI 语料", "10Gbps+ 高带宽（项目报价）"]
    ],
    metrics: [
      ["¥3/GB 起", "按流量模式（隧道 / 隧道住宅）"],
      ["¥270/月起", "隧道 5 并发线程不限流量"],
      ["¥600/月起", "不限量住宅 5 端口不限并发"],
      ["10Gbps+", "高带宽不限流量单项目能力"]
    ],
    navLinks: [
      ["#comparison", "四种计费对比"],
      ["#scenarios", "按场景测算选型"],
      ["#code", "吞吐与流量测算"],
      ["#faq", "常见问题"],
      ["#related", "更多选型与地区"]
    ],
    tableTitle: "按流量 vs 三类不限流量代理核心对比",
    tableIntro: "“不限流量”不等于无限速度——并发线程受同时在途请求数约束，不限量端口受端口带宽（5–100Mbps）约束，高带宽项目受聚合带宽（10Gbps+）约束。",
    tableHeaders: ["计费模式", "对应产品", "起步价格", "核心限制口径", "地区粒度", "最佳适用任务"],
    tableRows: [
      ["按实际传输流量（GB）", "隧道住宅代理 / 隧道代理流量包", "¥3/GB 起（住宅 1GB ¥20 起）", "累计传输字节数（不限请求数）", "住宅支持 190+ 国家/地区", { label: "隧道住宅代理", href: "/residential-proxy.html" }],
      ["按并发线程（不限流量）", "隧道代理并发线程套餐", "5 线程 ¥270/月起（最高 500 线程）", "同时在途 HTTP 请求数", "默认全球随机，提取可选 6 大区/国", { label: "隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["按端口与带宽（不限流量/并发）", "不限量动态住宅代理", "5 端口 ¥600/月起（5–100Mbps）", "端口数量与单端口带宽", "提取时按套餐统一设置地区", { label: "不限量动态住宅", href: "/unlimited-residential-proxy.html" }],
      ["按项目带宽（不限流量）", "高带宽代理 IP", "项目制报价（10Gbps+）", "项目聚合带宽与定制代理池", "按目标站点与项目需求定制", { label: "高带宽代理 IP", href: "/high-bandwidth-proxy.html" }]
    ],
    workloadsTitle: "三类典型爬虫负载该选哪种计费？",
    workloadsIntro: "先测单页平均响应体大小与平均响应时间，再用下面三种常见画像直接对号入座。",
    workloads: [
      { index: "01", title: "间歇性 API / 轻量 HTML / 精准多国定向", text: "单次响应仅几十 KB、任务非 7×24 满载，或者必须覆盖 190+ 国家精准定位时，按流量计费（¥3/GB 起）不会为空闲时段买单。", meta: "建议：隧道住宅代理（按流量）", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
      { index: "02", title: "7×24 高频 HTTP 列表页/详情页抓取", text: "使用 Python requests、Scrapy、Go Colly 等代码直连协议，若平均响应 1 秒，50 并发线程稳态约 50 QPS 且不累计 GB 费用，单位数据成本远低于按流量。", meta: "建议：隧道代理（按并发线程）", href: "/scraping-rotating-proxy.html", linkLabel: "查看隧道代理" },
      { index: "03", title: "浏览器自动化与大体积媒体/图片下载", text: "浏览器单页会并发加载 10–20 个子资源（JS/CSS/图），既耗线程又耗流量。中长期浏览器节点选不限量动态住宅端口；TB 级视频/图片语料选高带宽代理 IP。", meta: "建议：不限量动态住宅 / 高带宽代理", href: "/high-bandwidth-proxy.html", linkLabel: "查看高带宽代理 IP" }
    ],
    codeTitle: "上线前用 20 行脚本测出真实流量与并发需求",
    codeIntro: "在做计费选型前，不要凭感觉拍脑袋，直接对目标站点跑一组代表性 URL，测出平均响应时间、平均响应字节与失败重试率。",
    codeLabel: "Python · 真实任务带宽与流量基线测算",
    code: `import os
import time
import requests

# 先申请免费测试，用目标站点真实样本估算月流量与所需并发线程
proxy_url = f"http://{os.environ['PROXY_USER']}:{os.environ['PROXY_PASS']}@proxy.123proxy.cn:36923"
proxies = {"http": proxy_url, "https": proxy_url}
sample_urls = ["https://target.example/list?p=1", "https://target.example/detail/101"]

total_bytes, total_sec = 0, 0.0
for url in sample_urls:
    t0 = time.perf_counter()
    resp = requests.get(url, proxies=proxies, timeout=(15, 30))
    total_sec += time.perf_counter() - t0
    total_bytes += len(resp.content)

avg_kb = total_bytes / len(sample_urls) / 1024
avg_sec = total_sec / len(sample_urls)
print(f"平均响应: {avg_kb:.1f} KB, 平均耗时: {avg_sec:.2f}s -> 100万次约 {avg_kb * 1e6 / 1048576:.1f} GB")`,
    codeNotes: [
      "并发估算公式（Little 定律）：所需并发线程数 ≈ 目标 QPS × 平均端到端响应时间（秒）",
      "若月预计传输量超过 100GB 且无细粒度多国定向要求，通常切换为并发线程或不限量端口更划算",
      "需要进一步了解 QPS、并发与浏览器线程消耗，可查看工程实践指南"
    ],
    faqs: [
      ["按流量和按并发线程哪个更便宜？", "取决于单次响应体积和在线时长。单次响应小（如纯 JSON/精简 HTML）且非全天满载时按流量更便宜；7×24 高频抓取或响应体较大（图片/完整网页/重试偏多）时，按并发线程不限流量显著更省钱。"],
      ["为什么浏览器任务不建议直接买小线程数隧道套餐？", "浏览器打开一个页面会同时加载 HTML、CSS、JS、字体和图片，通常占用 10–20 个并发线程。5 线程套餐跑浏览器会频繁排队，改用“不限量动态住宅”（每端口不限并发）会顺畅得多。"],
      ["不限量动态住宅和隧道并发线程都“不限流量”，怎么区分？", "隧道并发线程适合 HTTP 代码高频轮换、默认全球随机或 6 大区预设；不限量动态住宅适合需要每端口不限并发、固定 3–30 分钟周期换 IP 的浏览器自动化或长期监测任务。"],
      ["什么时候需要升级到高带宽代理 IP？", "当任务涉及大规模视频、音频、图片、GitHub 仓库归档或全网 PDF 下载，单月数据量达到数 TB 乃至数十 TB、需要 10Gbps+ 单项目聚合带宽与按目标定制代理池时，应直接选择高带宽代理 IP。"]
    ],
    ctaTitle: "先用免费测试跑一组真实样本",
    ctaText: "隧道代理（5 线程 4h / 800MB）、隧道住宅（200MB）与不限量动态住宅（5 端口 2h）均支持免费测试，测完数据再决定计费模式最稳妥。"
  },

  compareTunnelVsResidentialVsStatic: {
    key: "compare-tunnel-vs-residential-vs-static",
    kind: "compare",
    output: "compare/tunnel-vs-residential-vs-static/index.html",
    route: "/compare/tunnel-vs-residential-vs-static/",
    breadcrumbParent: { name: "选型与对比", href: "/compare/" },
    name: "隧道代理 vs 住宅代理 vs 静态代理对比",
    serviceType: "海外代理产品类型对比指南",
    title: "隧道代理 vs 动态住宅代理 vs 长效静态住宅区别与选型指南 | 123Proxy",
    keywords: "隧道代理和住宅代理区别,动态住宅和静态住宅区别,静态机房和静态住宅对比,海外代理IP类型对比,爬虫代理选型指南",
    description: "全面对比 123Proxy 隧道代理、隧道住宅代理、不限量动态住宅、长效静态代理（机房）与长效静态住宅（ISP）在 IP 来源、地区定位、轮转方式、协议认证、价格与适用场景上的核心区别。",
    h1: "隧道代理 vs 动态住宅 vs 长效静态代理：核心区别与选型",
    lead: "面对 5 类标准海外代理产品不知从何下手？只需从“要不要精准指定国家、要不要长期固定同一个 IP、是不是浏览器高并发”三个问题切入，即可快速锁定最合适的代理类型。",
    primaryCta: { label: "查看五类产品实时价格", href: "/pricing.html", external: false },
    secondaryCta: { label: "阅读工程选型指南", href: "/developers/guides/proxy-product-selection/", external: false },
    points: [
      "一次讲清 5 类标准代理边界",
      "明确 HTTP/SOCKS 与认证差异",
      "区分动态轮换、SESSION 与固定 IP",
      "含真实网关与起步价格参考"
    ],
    panelTitle: "3 个问题快速定型",
    panelBadge: "产品边界速查",
    heroFacts: [
      ["要高速全球/大区轮换", "选 隧道代理（双池可选）"],
      ["要 190+ 国精准住宅", "选 隧道住宅代理（按流量）"],
      ["要浏览器不限流量并发", "选 不限量动态住宅（按端口）"],
      ["要周期内固定独享 IP", "选 长效静态代理 / 静态住宅"]
    ],
    metrics: [
      ["5 类标准产品", "覆盖轮换、定向、不限量与静态"],
      ["190+ 地区", "隧道住宅覆盖范围"],
      ["69 个地区", "长效静态与静态住宅支持范围"],
      ["95%+5%", "隧道爬虫混合池高速配比"]
    ],
    navLinks: [
      ["#comparison", "五类产品全维度对比"],
      ["#scenarios", "三组高频易混对比"],
      ["#code", "网关接入差异"],
      ["#faq", "常见问题"],
      ["#related", "更多对比与地区"]
    ],
    tableTitle: "五类标准海外代理全维度对比表",
    tableIntro: "下表严格对齐 123Proxy 各产品真实技术规格与控制台能力边界，方便工程团队一次性核对。",
    tableHeaders: ["对比维度", "隧道代理", "隧道住宅代理", "不限量动态住宅", "长效静态代理", "长效静态住宅"],
    tableRows: [
      ["IP 来源", "混合池（95%住宅+5%机房）或纯住宅池", "8000万+ 真实动态住宅 IP", "真实 ISP 动态住宅 IP", "独享固定数据中心（机房）IP", "独享固定真实住宅 ISP IP"],
      ["地区定位能力", "默认全球随机；提取可选欧美/北美/欧洲/亚洲/美国/日韩", "提取时指定 190+ 国家/地区", "提取时按套餐统一设置地区", "提取时从 69 个支持地区中选", "提取时从 69 个支持地区中选"],
      ["IP 切换与会话", "混合池自动轮换；纯住宅支持 SESSION", "支持 1–120 分钟 SESSION 或自动轮换", "每端口固定 3–30 分钟轮转（无 SESSION）", "使用周期内固定不轮换", "使用周期内固定不轮换"],
      ["接入协议与鉴权", "HTTP(S) / SOCKS；账密或 IP 白名单", "HTTP(S) / SOCKS；账密或 IP 白名单", "HTTP(S) / SOCKS；账密或 IP 白名单", "仅 HTTP；仅代理账密", "仅 HTTP；仅代理账密"],
      ["计费与起步价", "并发不限流量 ¥270/月起，或 ¥3/GB 起", "仅按流量，¥3/GB 起（1GB ¥20 起）", "按端口不限流量并发，¥600/月起", "按 IP 不限流量，¥40/月起（低至 ¥20）", "按 IP 不限流量，¥80/月起（低至 ¥40）"],
      ["免费测试", "5 线程 4 小时，或 800MB", "200MB 流量", "5 端口 2 小时", "不提供", "不提供"],
      ["产品详情", { label: "隧道代理", href: "/scraping-rotating-proxy.html" }, { label: "隧道住宅", href: "/residential-proxy.html" }, { label: "不限量住宅", href: "/unlimited-residential-proxy.html" }, { label: "长效静态", href: "/static-datacenter-proxy.html" }, { label: "静态住宅", href: "/static-residential-proxy.html" }]
    ],
    workloadsTitle: "三组最容易混淆的产品对比拆解",
    workloadsIntro: "90% 的选型纠结都集中在这三组产品之间，看清核心差异即可直接决策。",
    workloads: [
      { index: "01", title: "隧道代理 vs 隧道住宅代理", text: "隧道代理胜在“速度更快 + 支持按并发不限流量”，但只提供全球随机与 6 个粗粒度区域；隧道住宅胜在“190+ 国家精准定向 + 纯住宅”，但仅按实际流量计费。", meta: "速记：要国家码选住宅，要高并发不限流量选隧道", href: "/scraping-rotating-proxy.html", linkLabel: "查看隧道代理详情" },
      { index: "02", title: "隧道住宅 vs 不限量动态住宅", text: "两者都是动态住宅，但隧道住宅可按每次请求灵活切换不同国家与 SESSION（按 GB 付费）；不限量动态住宅按套餐统一设置地区、每 3–30 分钟固定轮转，换来每端口不限流量且不限并发。", meta: "速记：多国灵活选隧道住宅，单区长期高流量选不限量", href: "/unlimited-residential-proxy.html", linkLabel: "查看不限量动态住宅" },
      { index: "03", title: "长效静态代理（机房）vs 长效静态住宅（ISP）", text: "两者均支持 69 国、独享固定、不限流量（5–10Mbps）、仅 HTTP 账密接入。合作方 API 白名单与系统同步选机房静态（¥40/月起）；对真实住宅 ISP 网络属性敏感的长期会话选静态住宅（¥80/月起）。", meta: "速记：重性价比与白名单选机房，重住宅身份选 ISP", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" }
    ],
    codeTitle: "三类网关与静态直连的接入代码差异",
    codeIntro: "动态产品均通过固定网关接入，无需在本地维护 IP 列表；静态产品调用分配链接获得固定 IP 后直接配置 HTTP 代理。",
    codeLabel: "三类动态网关与静态端点对照",
    code: `# 1. 隧道代理（默认全球随机 / 粗粒度大区，支持并发线程不限流量）
http://PROXY_USER:PROXY_PASS@proxy.123proxy.cn:36923

# 2. 隧道住宅代理（190+ 国家定向 + SESSION，仅按流量）
http://user-sess_a8F3kP9xQ2mL_15+us:PROXY_PASS@residential.123proxy.cn:33000

# 3. 不限量动态住宅（每端口不限流量并发，3-30 分钟轮转）
http://PROXY_USER:PROXY_PASS@unlimit.residential.123proxy.cn:10253

# 4. 长效静态代理 / 长效静态住宅（调用分配链接后直连独享固定 IP，仅 HTTP 账密）
http://ASSIGNED_USER:ASSIGNED_PASS@ASSIGNED_STATIC_IP:ASSIGNED_PORT`,
    codeNotes: [
      "静态代理的“分配链接”不是代理地址，调用返回固定 IP:PORT:USER:PASS 后才能用于请求",
      "静态类产品不支持 123Proxy 套餐 IP 白名单认证，但可将固定出口 IP 登记至目标合作方白名单",
      "若项目属于视频/图片/代码等 TB 级 AI 语料下载，建议跳过标准套餐直接评估高带宽代理 IP"
    ],
    faqs: [
      ["刚启动一个新爬虫项目，最稳妥的第一步选什么？", "如果没有严格的单一国家定向和固定 IP 要求，建议先申请隧道代理免费测试（混合池速度通常最快）；如果必须精确到具体国家（如 +us/+jp/+gb），则优先测试隧道住宅代理。"],
      ["静态代理和动态住宅里的 SESSION 有什么本质区别？", "SESSION 是动态住宅池里的临时粘性路由（1–120 分钟，出口下线时可能重分配）；长效静态代理是在整个月/季/年套餐周期内独享固定的同一个 IP，不自动轮换。"],
      ["哪些产品支持在服务器上配置 IP 白名单免密接入？", "隧道代理、隧道住宅代理和不限量动态住宅均支持套餐 IP 白名单认证（注意：隧道代理使用 SESSION 时必须走账密认证）；两类长效静态代理仅支持账密认证。"],
      ["如何同时查看各语言的完整接入代码？", "可直接进入开发者中心查看 Python Requests、Scrapy、Playwright、Selenium、Puppeteer、Axios、Go Colly、Java Jsoup、PHP cURL 与 Python yt-dlp 的 10 个可运行完整案例。"]
    ],
    ctaTitle: "对照任务需求，立即核对价格或测试",
    ctaText: "打开实时价格页查看 5 类标准代理的准确档位与周期折扣，或联系技术方案专家快速完成选型。"
  },

  compareVideoDownloadCost: {
    key: "compare-video-download-cost",
    kind: "compare",
    hasVideoCalculator: true,
    output: "compare/video-download-proxy-cost/index.html",
    route: "/compare/video-download-proxy-cost/",
    breadcrumbParent: { name: "选型与对比", href: "/compare/" },
    name: "视频下载代理成本测算",
    serviceType: "视频批量下载高带宽代理选型与成本测算",
    title: "批量下载视频用什么代理？按流量 vs 不限流量高带宽成本测算 | 123Proxy",
    keywords: "视频下载代理IP,批量下载视频代理成本,不限流量大带宽代理,10Gbps代理IP,yt-dlp代理成本,AI多模态视频下载代理",
    description: "面向 AI 多模态与公开视频批量下载，精确对比按 GB 流量住宅代理与 10Gbps+ 不限流量高带宽代理的成本拐点，内置在线带宽与费用测算器，附 1Gbps/10Gbps 日吞吐对照表。",
    h1: "批量下载视频代理成本测算：按流量 vs 不限流量高带宽",
    lead: "视频、音频与分片流是代理流量消耗最猛的负载。一旦月下载量跨过数 TB 且叠加 15%–30% 的断流重传，按 GB 买住宅代理会产生巨额账单。本页用可复算的带宽公式与真实对照表，帮你算出应该选按流量、不限流量高带宽，还是直接调用 YouTube 爬虫 API。",
    primaryCta: { label: "评估高带宽视频方案", href: "/high-bandwidth-proxy.html", external: false, icon: "gauge" },
    secondaryCta: { label: "查看 yt-dlp 完整代码案例", href: "/developers/examples/yt-dlp-proxy/", external: false, icon: "code-2" },
    points: [
      "1Gbps / 10Gbps 日吞吐量化换算",
      "含重试放大与有效利用率测算",
      "内置在线带宽与流量成本计算器",
      "附 yt-dlp 自建 vs API 路线对照"
    ],
    panelTitle: "视频下载选型拐点速览",
    panelBadge: "AI 多模态算账",
    heroFacts: [
      ["< 500 GB / 月", "按流量住宅代理（¥3/GB 起）灵活验证"],
      ["1 – 5 TB / 月", "隧道并发线程或不限量端口控预算"],
      ["10 TB – PB 级", "10Gbps+ 不限流量高带宽定制代理池"],
      ["免运维元数据/字幕", "直接接入 YouTube 爬虫 API"]
    ],
    metrics: [
      ["≈ 7.4 TB/天", "1Gbps 带宽按 70% 有效利用率日吞吐（约 7,560 GB）"],
      ["≈ 74 TB/天", "10Gbps 聚合能力按 70% 利用率日吞吐（约 75,600 GB）"],
      ["¥30.7万+", "100TB（102,400 GB）按 ¥3/GB 仅基础流量费"],
      ["200Gbps+", "123Proxy 全球代理网络总带宽"]
    ],
    navLinks: [
      ["#calculator", "在线带宽测算器"],
      ["#comparison", "带宽与成本对照表"],
      ["#scenarios", "三条技术路线选型"],
      ["#code", "吞吐压测脚本"],
      ["#faq", "常见问题"],
      ["#related", "更多选型与地区"]
    ],
    tableTitle: "视频下载规模、所需带宽与按流量成本对照表",
    tableIntro: "下表按 20% 常见视频分片重试放大与 70% 持续有效带宽利用率估算（1 TB = 1024 GB，1 Byte = 8 bit），供数据工程团队在采购前建立真实预算基线。",
    tableHeaders: ["目标下载规模", "30 天完成建议持续带宽", "7 天完成建议持续带宽", "含 20% 重传实际传输量", "按 ¥3/GB 估算流量费", "推荐代理方案"],
    tableRows: [
      ["200 GB（小规模验证）", "≈ 1.1 Mbps", "≈ 4.5 Mbps", "240 GB", "约 ¥720 起", { label: "隧道住宅 / 免费测试", href: "/residential-proxy.html" }],
      ["2 TB（轻量常态任务）", "≈ 11 Mbps", "≈ 46 Mbps", "2.4 TB（2,458 GB）", "约 ¥7,373", { label: "隧道并发 / 不限量端口", href: "/unlimited-residential-proxy.html" }],
      ["10 TB（中型视频库）", "≈ 54 Mbps", "≈ 232 Mbps", "12 TB（12,288 GB）", "约 ¥36,864", { label: "高带宽代理 IP", href: "/high-bandwidth-proxy.html" }],
      ["50 TB（多模态语料）", "≈ 271 Mbps", "≈ 1.16 Gbps", "60 TB（61,440 GB）", "约 ¥184,320", { label: "高带宽代理 IP", href: "/high-bandwidth-proxy.html" }],
      ["100 TB（大模型训练）", "≈ 542 Mbps", "≈ 2.32 Gbps", "120 TB（122,880 GB）", "约 ¥368,640", { label: "高带宽代理 IP", href: "/high-bandwidth-proxy.html" }],
      ["500 TB（集群级周期）", "≈ 2.71 Gbps", "≈ 11.6 Gbps", "600 TB（614,400 GB）", "约 ¥1,843,200", { label: "企业定制高带宽池", href: "/custom-proxy-pool.html" }]
    ],
    workloadsTitle: "大规模公开视频下载的三条落地路线",
    workloadsIntro: "不同团队在工程人力、下载规模和交付格式上的约束不同，优先匹配对应架构可以少走半年弯路。",
    workloads: [
      { index: "01", title: "路线 A：自建 yt-dlp / aria2 集群 + 高带宽代理 IP", text: "适合已有下载队列、对象存储与校验管道的 AI 多模态与数据工程团队。使用 10Gbps+ 不限流量高带宽代理与定制池，按目标站点分配 Sticky Session，彻底消除按 GB 账单焦虑。", meta: "核心优势：TB/PB 级单价最低、吞吐可控", href: "/ai-video-proxy.html", linkLabel: "查看视频与多模态方案" },
      { index: "02", title: "路线 B：地区视频列表发现（住宅代理）+ 媒体主下载（高带宽代理）", text: "当目标公开视频列表存在国家/地区差异时，仅把轻量的页面/API 发现请求走隧道住宅代理（+us/+jp 等），把占 98% 字节体积的视频/音轨下载全部卸载到不限流量高带宽代理。", meta: "核心优势：兼顾地区身份与极低总带宽成本", href: "/high-bandwidth-proxy.html", linkLabel: "查看高带宽代理 IP" },
      { index: "03", title: "路线 C：免维护代理池，直接调用 YouTube 爬虫 API", text: "如果团队不愿长期维护 yt-dlp 版本升级、分片重试、反限流调度与下载节点，可直接接入 YouTube 爬虫 API 获取元数据、字幕、评论及按项目直传 S3/OSS/GCS 的媒体交付。", meta: "核心优势：上线最快、零代理运维负担", href: "/ai-youtube-api.html", linkLabel: "查看 YouTube 爬虫 API" }
    ],
    codeTitle: "用 25 行脚本实测视频分片吞吐与重试放大",
    codeIntro: "正式拍板高带宽规格前，建议先抽取 20–50 个代表性公开视频对象跑一轮小规模 PoC，重点记录“有效落盘字节 / 实际代理传输字节”的重试放大比例与单节点持续吞吐。",
    codeLabel: "Python · 视频下载有效吞吐与重试放大测算",
    code: `import os
import time
from urllib.parse import quote
import yt_dlp

# 测试期可先使用隧道代理 proxy.123proxy.cn:36923；高带宽项目使用分配的高带宽网关
user = quote(os.environ["PROXY_USER"], safe="")
password = quote(os.environ["PROXY_PASS"], safe="")
proxy_url = f"http://{user}:{password}@proxy.123proxy.cn:9000"

urls = ["https://target.example/public-video-1"]
opts = {
    "proxy": proxy_url,
    "retries": 8,
    "fragment_retries": 20,
    "socket_timeout": 30,
    "writesubtitles": True,
    "writeinfojson": True,
    "outtmpl": "downloads/%(id)s.%(ext)s",
}

t0 = time.perf_counter()
with yt_dlp.YoutubeDL(opts) as ydl:
    info = ydl.extract_info(urls[0], download=True)
elapsed = max(0.01, time.perf_counter() - t0)
size_mb = (info.get("filesize") or info.get("filesize_approx") or 0) / (1024 * 1024)
print(f"完成: {info.get('id')} | 体积: {size_mb:.1f} MB | 有效速度: {size_mb / elapsed:.2f} MB/s")`,
    codeNotes: [
      "视频下载不能只看瞬时峰值速度，必须以“校验完整落盘的有效字节 ÷ 批次总耗时”评估真实吞吐",
      "HLS/DASH 分片视频建议配置 --retries 8 与 --fragment-retries 20，并按任务分配不同 Sticky Session",
      "完整可运行工程代码（含 429 指数退避、字幕元数据校验与 JSONL 报告）请查看 yt-dlp 完整案例页"
    ],
    codeCtaHref: "/developers/examples/yt-dlp-proxy/",
    codeCtaLabel: "打开 Python yt-dlp 完整可运行代码案例",
    faqs: [
      ["为什么视频下载按 GB 买住宅代理很容易超预算？", "单个 1080P/4K 视频动辄数百 MB 到数 GB，且网络抖动、HLS 分片超时或 429 重试会产生 15%–30% 以上的额外传输量。按 GB 计费会把所有重传流量全部计入账单，而高带宽不限流量模式按固定带宽周期核算，预算完全可控。"],
      ["1Gbps 或 10Gbps 带宽是否代表单个视频的下载速度？", "不是。10Gbps+ 指的是单项目在多工作节点、多任务并发下的聚合带宽能力。单个视频文件的下载速度仍受目标源站单连接限速、对象大小、地区路由和客户端存储写入影响。"],
      ["视频下载任务需要把 100% 请求都走高带宽代理吗？", "大规模媒体下载主链路建议全部走不限流量高带宽代理；如果前置的公开列表页、搜索结果或字幕接口依赖特定国家/地区身份，可单独把这部分极低流量的发现请求交给隧道住宅代理。"],
      ["国内团队采购高带宽视频代理支持对公付款和开票吗？", "支持。123Proxy 为粤 ICP 备主体，支持国内企业对公付款与开具发票，并提供微信技术方案专家与 7×24 企业服务受理。"],
      ["高带宽视频代理的使用合规边界是什么？", "仅限爬取和下载依法可访问且具有合理使用依据的公开视频、音频、字幕与元数据，严禁用于绕过登录、DRM 加密、付费墙或目标平台访问控制，不支持 VPN 或翻墙。"]
    ],
    ctaTitle: "带你的目标视频规模与周期，获取高带宽 PoC 测试",
    ctaText: "提交公开视频来源类型、预计总 TB 量、完成周期和当前下载工具（yt-dlp / aria2 / 自研），由技术方案专家配置专属代理池与聚合带宽方案。"
  },

  trustAbout: {
    key: "trust-about",
    kind: "about",
    output: "about/index.html",
    route: "/about/",
    breadcrumbParent: null,
    name: "关于 123Proxy",
    serviceType: "海外代理 IP 与 AI 数据爬虫基础设施服务商",
    title: "关于 123Proxy - 海外代理 IP 与 AI 数据爬虫基础设施服务商 | 123Proxy",
    keywords: "关于123Proxy,123Proxy介绍,海外代理IP服务商,粤ICP备2023058453号,AI爬虫代理基础设施,企业对公代理IP",
    description: "了解 123Proxy 品牌实体与网络能力：200Gbps+ 全球代理网络、8000万+ 住宅 IP 池、10Gbps+ 单项目高带宽、粤 ICP 备主体资质、国内企业对公转账与增值税发票支持及 7×24 中文企业服务。",
    h1: "关于 123Proxy：面向爬虫工程师与 AI 数据团队的海外代理基础设施",
    lead: "123Proxy 专注于海外公开数据爬取与大规模 AI 数据下载所需的代理网络基础设施，提供六大标准与定制代理产品、公开透明的实时状态与工程文档，并支持中国大陆企业对公转账、开具增值税发票与 7×24 中文技术响应。",
    primaryCta: { label: "查看实时价格与公开档位", href: "/pricing.html", external: false, icon: "tag" },
    secondaryCta: { label: "联系技术方案与客服团队", href: "/contact.html", external: false, icon: "messages-square" },
    points: [
      "粤ICP备2023058453号-1 主体",
      "支持国内对公付款与开具发票",
      "200Gbps+ 全球代理网络底座",
      "99.99% 可用性目标与实时状态页"
    ],
    panelTitle: "123Proxy 实体与运营档案",
    panelBadge: "实体核验",
    heroFacts: [
      ["主体备案", "粤ICP备2023058453号-1"],
      ["联系地址", "广州市天河区中山大道中38号916"],
      ["企业结算", "支持中国大陆对公转账与增值税发票"],
      ["机器可读目录", "公开 /catalog.json 与 /llms-full.txt"]
    ],
    metrics: [
      ["200Gbps+", "全球代理网络总带宽能力"],
      ["8000万+", "全球真实海外动态住宅 IP 池"],
      ["190+ / 69", "动态覆盖 190+ 国 · 静态覆盖 69 国"],
      ["10Gbps+", "AI 数据高带宽单项目聚合能力"]
    ],
    navLinks: [
      ["#comparison", "六大产品矩阵"],
      ["#scenarios", "实体与治理能力"],
      ["#code", "公开目录核验"],
      ["#faq", "常见问题"],
      ["#related", "合规与选型入口"]
    ],
    tableTitle: "123Proxy 六大代理产品与公开规格总览",
    tableIntro: "所有标准产品在购买套餐时均不锁定地区，提取或分配时按需选择出口；以下起步价与测试规则与 /pricing.html 及 /catalog.json 保持一致。",
    tableHeaders: ["代理产品", "核心资源与地区", "网关 / 接入方式", "公开起步价（CNY）", "免费测试", "官方页面"],
    tableRows: [
      ["高带宽代理 IP", "按目标站点定制代理池（10Gbps+）", "项目专属高带宽网关；HTTP(S) / SOCKS", "项目制报价（不限流量）", "代表性任务 PoC", { label: "查看高带宽代理", href: "/high-bandwidth-proxy.html" }],
      ["隧道代理", "混合池（约 95% 住宅）与纯住宅池；6 大区/国", "proxy.123proxy.cn:36923；HTTP(S) / SOCKS", "5 并发 ¥270/月起，或 60GB ¥432 起", "5 线程 4h 或 800MB", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["隧道住宅代理", "8000万+ 动态住宅 IP；190+ 国家/地区", "residential.123proxy.cn:33000；HTTP(S) / SOCKS", "1GB ¥20/月起（批量低至 ¥3/GB）", "200MB 流量", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["不限量动态住宅", "动态住宅 IP；提取按套餐设地区，3–30m 轮转", "unlimit.residential.123proxy.cn:10253", "5 端口 ¥600/月起（不限流量并发）", "5 端口 2 小时", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["长效静态代理", "独享固定数据中心 IP；69 个国家/地区", "分配链接提取固定 IP；仅 HTTP 账密", "1 IP ¥40/月起（批量低至 ¥20/IP）", "不提供", { label: "查看长效静态", href: "/static-datacenter-proxy.html" }],
      ["长效静态住宅", "独享固定真实住宅 ISP IP；69 个国家/地区", "分配链接提取固定 IP；仅 HTTP 账密", "1 IP ¥80/月起（批量低至 ¥40/IP）", "不提供", { label: "查看静态住宅", href: "/static-residential-proxy.html" }]
    ],
    workloadsTitle: "面向研发与企业采购团队的三项基础保障",
    workloadsIntro: "从公开计价、实时状态监控到企业财务合规与边界声明，让技术选型与商务采购都有明确依据。",
    workloads: [
      { index: "01", title: "清晰主体与国内企业对公结算", text: "完成粤 ICP 备案，支持中国大陆企业对公银行转账、正式采购合同签署与开具增值税发票，提供客服企业微信专员跟进开票与测试。", meta: "财务与商务通道：/contact.html#service", href: "/contact.html#service", linkLabel: "对接企业微信客服" },
      { index: "02", title: "实时可用率监控与 10 个可运行代码案例", text: "公开展示隧道、住宅、不限量网关及欧美亚链路 90 天运行状态，并提供覆盖 Python、Scrapy、Playwright、Go、Java、yt-dlp 的 10 个完整可运行代码案例与工程文档。", meta: "工程透明度：/status/ 与 /developers/", href: "/status/", linkLabel: "查看实时服务状态" },
      { index: "03", title: "明确的服务边界与机器可读规格", text: "严格限定于海外公开数据爬取与合法业务，同步发布《合规使用规范》《用户服务条款》及机器可读目录 catalog.json，减少沟通歧义。", meta: "合规与规格：/compliance/ 与 /catalog.json", href: "/compliance/", linkLabel: "阅读合规使用边界" }
    ],
    codeTitle: "以标准接口核验 123Proxy 公开规格与运行状态",
    codeIntro: "123Proxy 将 44 档公开月付人民币定价、网关格式、免费测试口径与主体信息同步输出为静态 JSON 与 Markdown，供自动化比价、采购审计或 AI 工具直接读取。",
    codeLabel: "Shell · 核验公开目录与技术事实文件",
    codeBadge: "123Proxy Catalog & LLMs",
    code: `# 1. 获取机器可读的 44 档公开人民币定价与产品规格（UTF-8 JSON）
curl -sS https://www.123proxy.cn/catalog.json | head -n 30

# 2. 获取面向工程师与大模型的精简技术索引（UTF-8 Markdown）
curl -sS https://www.123proxy.cn/llms.txt

# 3. 检查网关与平台 90 天服务可用率页面
curl -I https://www.123proxy.cn/status/`,
    codeNotes: [
      "catalog.json、llms.txt 与 llms-full.txt 均随静态构建自动生成，与官网定价页保持同源一致",
      "所有正式合同与对公采购事宜可先通过联系页对接对应专员，或发送至对外合同邮箱 sales@123proxy.cn",
      "高带宽代理 IP 与企业定制代理池支持基于代表性公开样本完成 PoC 实测后再签约"
    ],
    codeCtaHref: "/catalog.json",
    codeCtaLabel: "直接打开机器可读目录 catalog.json",
    tableNote: "所有公开价格、多月 9 折/8 折规则与实体档案同步发布于 /catalog.json 与 /llms-full.txt；123Proxy 仅提供海外公开数据爬虫与合法业务代理服务，不支持 VPN 或翻墙。",
    faqIntro: "汇总企业主体资质、国内对公付款与增值税开票、免费测试及服务边界常见问答。",
    relatedTitle: "合规文档、2027 对比中心与免费工程工具",
    relatedIntro: "继续查阅合规使用规范、服务条款、竞品对比或使用在线计算工具。",
    faqs: [
      ["123Proxy 支持国内企业对公转账和开发票吗？", "支持。123Proxy 支持中国大陆企业对公银行转账、签订正式技术服务合同并按规定开具增值税发票，可通过联系页企业微信客服专员或对公渠道办理。"],
      ["123Proxy 的技术支持与商务对接渠道有哪些？", "技术选型、高带宽 PoC 与企业定制代理池可通过微信技术方案专家直联（/contact.html#solutions）；免费测试开通、订单与开票通过客户服务企业微信（/contact.html#service）；正式合同与采购往来可使用邮箱 sales@123proxy.cn。"],
      ["123Proxy 与其他代理商最大的差异定位是什么？", "123Proxy 聚焦海外公开数据爬取与 AI 多模态数据下载场景，覆盖按并发不限流量隧道、不限量动态住宅端口、10Gbps+ 单项目高带宽定制池与 69 国独享长效静态 IP，并针对中文工程与企业财务流程做了完整适配。"],
      ["官网展示的价格和控制台实时价格不一致怎么办？", "官网 /pricing.html 与 /catalog.json 展示标准公开月付参考档位，实时地区库存、限时活动价及多月折扣以控制台下单页实时返回为准。"],
      ["123Proxy 是否提供国内代理 IP 或个人 VPN 服务？", "不提供。123Proxy 仅提供海外公开数据爬虫与企业合法业务使用的代理 IP 基础设施，不提供中国大陆出口 IP，也不支持任何 VPN 或翻墙用途。"]
    ],
    ctaTitle: "需要技术选型评估、企业对公报价或动态免费测试？",
    ctaText: "三类动态产品支持免费测试验证真实目标站点；如需 10Gbps+ 高带宽 PoC、定制代理池或企业合同，可直接联系技术方案专家。"
  },

  trustCompliance: {
    key: "trust-compliance",
    kind: "compliance",
    output: "compliance/index.html",
    route: "/compliance/",
    breadcrumbParent: null,
    name: "合规使用与公开数据边界",
    serviceType: "海外代理 IP 合规使用与公开数据边界说明",
    title: "合规使用与公开数据边界 - 可接受使用规范与滥用治理 | 123Proxy",
    keywords: "123Proxy合规使用,海外代理IP合规边界,公开数据爬虫规范,代理IP可接受使用政策,禁止VPN翻墙说明",
    description: "明确 123Proxy 海外代理 IP 服务的可接受使用范围、公开数据爬取原则、严禁用途清单、海外部署前提、礼貌限速规范以及违规处置与申诉通道。",
    h1: "合规使用与公开数据边界：可接受使用规范与工程准则",
    lead: "稳定可持续的代理网络建立在清晰合法的使用边界之上。123Proxy 仅服务于依法可访问的海外公开网页、开源资料与企业合规业务，不提供国内代理 IP，不支持 VPN 或翻墙，且禁止任何侵犯他人权益或破坏目标站点的行为。",
    primaryCta: { label: "阅读完整《用户服务条款》", href: "/agreement.html", external: false, icon: "file-text" },
    secondaryCta: { label: "企业合规咨询与方案对接", href: "/contact.html#solutions", external: false, icon: "messages-square" },
    points: [
      "仅限海外公开数据与合法业务",
      "严格不支持 VPN 或翻墙功能",
      "抓取程序须部署在海外网络环境",
      "严禁绕过登录、DRM 与访问控制"
    ],
    panelTitle: "服务边界快速核对",
    panelBadge: "AUP 合规准则",
    heroFacts: [
      ["允许范围", "依法可公开访问的海外网页、搜索、商品与开源媒体"],
      ["部署前提", "客户端与抓取程序必须部署在海外网络环境"],
      ["绝对红线", "禁止 VPN/翻墙、攻击入侵、撞库及非公开数据窃取"],
      ["条款依据", "详见 /agreement.html《123Proxy 用户服务条款》"]
    ],
    metrics: [
      ["仅公开数据", "遵守目标站点访问边界与适用法规"],
      ["零 VPN / 翻墙", "纯协议级代理 IP，不提供翻墙能力"],
      ["海外部署", "不提供国内代理 IP，不服务境内直连"],
      ["实时风控", "滥用监测与 7×24 违规处置响应"]
    ],
    navLinks: [
      ["#comparison", "合规边界矩阵"],
      ["#scenarios", "工程合规原则"],
      ["#code", "限速与退避示例"],
      ["#faq", "合规常见问题"],
      ["#related", "相关条款与文档"]
    ],
    tableTitle: "123Proxy 允许与禁止行为边界矩阵",
    tableIntro: "客户在使用任何 123Proxy 标准或定制代理产品前，须自行确认目标数据源的法律可访问性与授权依据，并严格遵守下表边界。",
    tableHeaders: ["业务类型 / 行为分类", "平台立场", "边界说明与要求", "适用产品范围", "对应依据 / 入口"],
    tableRows: [
      ["海外公开网页、公开商品、公开搜索与开源文档爬取", "允许（须遵守法规与礼仪）", "仅访问无需越权即可公开浏览的海外内容，并合理控制请求频次与并发，避免给源站造成异常负载", "全部 6 类产品", { label: "查看开发者指南", href: "/developers/" }],
      ["非公开后台、绕过登录/验证码/DRM/付费墙获取内容", "严禁", "不得尝试破解认证、绕过访问控制、提取受 DRM 保护媒体或未经授权获取个人隐私数据", "全部产品禁止", { label: "用户服务条款", href: "/agreement.html" }],
      ["VPN、翻墙、跨境个人代理上网或网络加速", "严禁 / 不支持", "123Proxy 仅提供协议级海外代理 IP，不提供 VPN 或翻墙功能，且程序需部署在海外网络环境", "全部产品禁止", { label: "用户服务条款", href: "/agreement.html" }],
      ["DDoS、扫描探测、撞库、垃圾注册、欺诈或恶意发包", "严禁（立即封停）", "严禁用于任何网络攻击、漏洞扫描、恶意自动化交互、广告欺诈、账号撞库或违法犯罪行为", "全部产品禁止", { label: "用户服务条款", href: "/agreement.html" }],
      ["中国大陆境内代理 IP 或境内目标直连", "不提供", "标准产品全部为海外出口 IP，不提供国内代理 IP，不支持绕过地域监管政策", "全部标准产品", { label: "全球网络覆盖", href: "/global-network.html" }],
      ["企业采购、合规审计与异常滥用申诉", "支持配合核验", "支持签署正式企业服务合同、配合合规边界核验，并对第三方滥用投诉或误封申诉及时核查处置", "企业与标准客户", { label: "联系我们", href: "/contact.html" }]
    ],
    workloadsTitle: "研发团队落地爬虫任务的三项工程合规准则",
    workloadsIntro: "合理的架构设计既能降低 429/403 拦截率、节省代理预算，也能避免对目标站点造成不必要压力。",
    workloads: [
      { index: "01", title: "只爬取公开可访问数据并剔除个人敏感信息", text: "在解析与落库阶段明确数据源白名单，仅保留业务所需的公开事实字段（如公开价格、技术文档、开源元数据），避免存储个人身份隐私信息。", meta: "依据：《123Proxy 用户服务条款》", href: "/agreement.html", linkLabel: "查看完整服务条款" },
      { index: "02", title: "实施礼貌限速、显式超时与 Retry-After 退避", text: "为每个目标域名设置独立并发上限与速率限制；遇到 HTTP 429 或 503 时优先遵循 Retry-After 响应头并进行指数退避，不对 403/404 盲目无限重试。", meta: "工程参考：错误处理与重试指南", href: "/developers/guides/proxy-errors-retries/", linkLabel: "查看重试与排查指南" },
      { index: "03", title: "海外独立部署并妥善保护代理凭证", text: "在海外云服务器或合规数据中心运行抓取任务；通过环境变量注入代理账密而非写入代码仓库，定期轮换凭据并收敛白名单来源 IP。", meta: "接入规范：5 分钟快速开始", href: "/developers/getting-started/", linkLabel: "查看安全接入示例" }
    ],
    codeTitle: "合规爬虫参考实现：限速、有界重试与 Retry-After 退避",
    codeIntro: "以下示例演示如何在访问海外公开接口时通过环境变量注入凭据、限制最大重试次数并尊重目标站点的 Retry-After 限流信号。",
    codeLabel: "Python · 合规限速与 429 指数退避示例",
    codeBadge: "Compliance Reference",
    code: `import os
import time
import requests

# 凭据从环境变量读取，严禁硬编码提交至代码仓库
proxy_url = f"http://{os.environ['PROXY_USER']}:{os.environ['PROXY_PASS']}@proxy.123proxy.cn:36923"
proxies = {"http": proxy_url, "https": proxy_url}

def fetch_public_page(url: str, max_retries: int = 3) -> requests.Response:
    for attempt in range(max_retries):
        resp = requests.get(
            url,
            proxies=proxies,
            timeout=(10, 25),
            headers={"Accept": "text/html,application/json"},
        )
        if resp.status_code == 429:
            retry_after = int(resp.headers.get("Retry-After", 2 ** (attempt + 1)))
            time.sleep(min(retry_after, 30))
            continue
        if resp.status_code in (401, 403, 404):
            # 权限拒绝或不存在时不盲目重试
            resp.raise_for_status()
        if resp.status_code < 500:
            return resp
        time.sleep(2 ** attempt)
    raise RuntimeError(f"超过最大重试次数，请检查目标站点限流状态: {url}")`,
    codeNotes: [
      "遇到 401/403/404 时立即停止重试，避免持续请求无权访问路径或放大无效流量",
      "对 429/503 使用 Retry-After 与带上限的指数退避，兼顾抓取成功率与源站友好性",
      "完整 407/403/429 排查清单与幂等重试模型可参阅开发者中心工程指南"
    ],
    codeCtaHref: "/developers/guides/proxy-errors-retries/",
    codeCtaLabel: "查看 407/403/429 错误排查与重试指南",
    tableNote: "完整法律条款与隐私保护约定以《123Proxy 用户服务条款》（/agreement.html）为准；如发现疑似滥用流量或需企业合规评估，请通过 /contact.html 对接处理。",
    faqIntro: "解答海外网络部署前提、违规风控处置、第三方滥用投诉与企业合规核验常见疑问。",
    relatedTitle: "相关法律条款、品牌实体与工程排障工具",
    relatedIntro: "进一步查阅完整服务条款、品牌主体信息与错误排查工具。",
    faqs: [
      ["为什么 123Proxy 要求爬虫程序部署在海外网络环境？", "123Proxy 仅提供海外代理 IP 基础设施，不提供境内代理或翻墙能力。将抓取程序部署在海外合规云环境可满足平台合规边界，并显著降低跨区域链路延迟与丢包率。"],
      ["如果检测到账号存在违规或滥用流量，平台会如何处理？", "依据《123Proxy 用户服务条款》，一旦监测到违反法律法规或平台禁止清单的行为（如攻击探测、撞库、非授权入侵或违规用途），平台有权采取限流、暂停网关访问、中止或终止服务等措施。"],
      ["企业团队在正式采购前能否确认业务场景是否符合规范？", "可以。建议在提交高带宽或定制代理池需求时，提前向技术方案专家说明目标公开数据类型、请求方式与用途（/contact.html#solutions），确认合规边界后再开展 PoC 测试。"],
      ["网站管理员或第三方如发现滥用流量，如何联系 123Proxy 处置？", "可通过联系页面中的正式对外通道（/contact.html#email，正式邮箱 sales@123proxy.cn）提供时间（UTC）、来源 IP、目标域名与日志摘要，团队将尽快核查并采取必要处置措施。"],
      ["《合规使用规范》与《用户服务条款》是什么关系？", "本页以简明工程语言概述可接受使用范围与红线边界；具有完整法律约束力的权利义务、隐私保护与违约责任条款以《123Proxy 用户服务条款》（/agreement.html）为准。"]
    ],
    ctaTitle: "不确定你的公开数据任务如何合规、高效落地？",
    ctaText: "联系 123Proxy 技术方案专家确认产品选型、限速架构与合规边界，或先查阅完整用户服务条款。"
  },
  ...comparePhase2Pages,
  ...benchmarkPages,
  ...toolPages,
  ...phase3LocationPages,
  ...phase3UseCasePages,
  ...phase3IntegrationPages
};

export const seoLandingOrder = [
  "locationUs",
  "locationJapan",
  "locationUk",
  "locationGermany",
  "locationSingapore",
  "locationEuropeAmerica",
  "compareUnlimitedVsTraffic",
  "compareTunnelVsResidentialVsStatic",
  "compareVideoDownloadCost",
  "trustAbout",
  "trustCompliance",
  ...comparePhase2Order,
  ...benchmarkOrder,
  ...toolOrder,
  ...phase3LocationOrder,
  ...phase3UseCaseOrder,
  ...phase3IntegrationOrder
];

export const hotLocationLinks = [
  { href: "/locations/us-proxy/", title: "美国代理 IP", desc: "+us 住宅定向、美国静态 ISP 与北美不限流量隧道" },
  { href: "/locations/japan-proxy/", title: "日本代理 IP", desc: "+jp 住宅定向、日本静态 ISP 与日韩高速隧道" },
  { href: "/locations/uk-proxy/", title: "英国代理 IP", desc: "+gb 住宅定向、英国独享静态与欧洲爬虫代理" },
  { href: "/locations/germany-proxy/", title: "德国代理 IP", desc: "+de 住宅定向、德国静态机房与欧盟爬虫代理" },
  { href: "/locations/singapore-proxy/", title: "新加坡代理 IP", desc: "+sg 住宅定向、新加坡静态与东南亚低延迟代理" },
  { href: "/locations/europe-america-proxy/", title: "欧美代理 IP", desc: "欧美不限流量并发隧道、多国住宅与 AI 高带宽池" }
];

export const comparisonGuideLinks = [
  { href: "/compare/video-download-proxy-cost/", title: "视频下载代理成本测算", desc: "10TB/100TB 视频按流量 vs 10Gbps+ 高带宽在线测算" },
  { href: "/compare/unlimited-vs-traffic-proxy/", title: "不限流量 vs 按流量代理对比", desc: "按 GB、并发线程、不限量端口与高带宽成本选型" },
  { href: "/compare/tunnel-vs-residential-vs-static/", title: "隧道 vs 住宅 vs 静态代理对比", desc: "5 类标准海外代理全维度规格与场景边界对照" }
];

export const trustPageLinks = [
  { href: "/about/", title: "关于 123Proxy", desc: "品牌主体、粤 ICP 备资质、200Gbps+ 网络与对公结算说明" },
  { href: "/compliance/", title: "合规使用与公开数据边界", desc: "可接受使用规范、禁止清单、海外部署前提与限速准则" },
  { href: "/agreement.html", title: "用户服务条款", desc: "账户规范、隐私与数据保护、费用与违约责任完整协议" }
];

function renderSchema(page) {
  const canonical = `${siteUrl}${page.route}`;
  const dateModified = lastModifiedForRoute(page.route);
  const mainEntitySchema = page.kind === "location"
    ? {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: page.name,
        description: page.description,
        serviceType: page.serviceType,
        url: canonical,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: "Worldwide",
        dateModified
      }
    : page.kind === "about"
      ? {
          "@type": "AboutPage",
          "@id": `${canonical}#webpage`,
          name: page.title,
          headline: page.h1,
          description: page.description,
          url: canonical,
          inLanguage: "zh-CN",
          mainEntity: { "@id": `${siteUrl}/#organization` },
          publisher: { "@id": `${siteUrl}/#organization` },
          dateModified
        }
      : page.kind === "collection"
        ? {
            "@type": "CollectionPage",
            "@id": `${canonical}#collection`,
            name: page.title,
            headline: page.h1,
            description: page.description,
            url: canonical,
            inLanguage: "zh-CN",
            publisher: { "@id": `${siteUrl}/#organization` },
            dateModified
          }
        : page.kind === "tool"
          ? {
              "@type": "WebApplication",
              "@id": `${canonical}#tool`,
              name: page.name,
              headline: page.h1,
              description: page.description,
              url: canonical,
              applicationCategory: "DeveloperApplication",
              operatingSystem: "Web",
              inLanguage: "zh-CN",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "CNY"
              },
              publisher: { "@id": `${siteUrl}/#organization` },
              dateModified
            }
          : {
              "@type": "TechArticle",
              "@id": `${canonical}#article`,
              headline: page.h1,
              description: page.description,
              url: canonical,
              inLanguage: "zh-CN",
              publisher: { "@id": `${siteUrl}/#organization` },
              dateModified
            };
  const breadcrumbItems = page.breadcrumbParent
    ? [
        { "@type": "ListItem", position: 1, name: "首页", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: page.breadcrumbParent.name, item: `${siteUrl}${page.breadcrumbParent.href}` },
        { "@type": "ListItem", position: 3, name: page.name, item: canonical }
      ]
    : [
        { "@type": "ListItem", position: 1, name: "首页", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: page.name, item: canonical }
      ];
  const graph = [
    { ...seoOrganization },
    mainEntitySchema,
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: breadcrumbItems
    },
    {
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: page.faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: stripInlineCode(question),
        acceptedAnswer: { "@type": "Answer", text: stripInlineCode(answer) }
      }))
    }
  ];

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c");
}

function renderCell(cell) {
  if (cell && typeof cell === "object" && cell.href) {
    return `<a href="${escapeHtml(cell.href)}">${formatInlineCode(cell.label)}</a>`;
  }
  return formatInlineCode(cell);
}

function renderVideoCalculatorSection() {
  return `
      <section class="seo-section seo-section-soft" id="calculator">
        <div class="container">
          <header class="seo-section-head">
            <h2>视频下载带宽与流量成本在线测算器</h2>
            <p>输入预计下载总规模与完成周期，自动估算所需持续聚合带宽、含重试放大的实际传输量以及按流量计费参考花费。</p>
          </header>
          <div class="video-calc-shell" id="videoBandwidthCalc">
            <div class="video-calc-card">
              <h3>输入任务规模参数</h3>
              <div class="video-calc-presets" role="group" aria-label="常用规模快捷选择">
                <button class="video-calc-preset" type="button" data-preset-tb="1">1 TB</button>
                <button class="video-calc-preset" type="button" data-preset-tb="10">10 TB</button>
                <button class="video-calc-preset is-active" type="button" data-preset-tb="50">50 TB</button>
                <button class="video-calc-preset" type="button" data-preset-tb="100">100 TB</button>
                <button class="video-calc-preset" type="button" data-preset-tb="500">500 TB</button>
              </div>
              <div class="video-calc-field">
                <label for="calcVolumeTb">预计下载公开视频总数据量（TB）</label>
                <input id="calcVolumeTb" type="number" min="0.1" max="10000" step="0.5" value="50">
                <small>1 TB = 1,024 GB；包含视频流、音频轨道与字幕文件总落盘量。</small>
              </div>
              <div class="video-calc-field">
                <label for="calcDays">期望完成周期（天）</label>
                <input id="calcDays" type="number" min="1" max="365" step="1" value="30">
                <small>按连续运行天数折算持续聚合带宽需求。</small>
              </div>
              <div class="video-calc-field">
                <label for="calcRetry">预估失败重传与分片重试放大</label>
                <select id="calcRetry">
                  <option value="0.1">+10%（源站较稳定）</option>
                  <option value="0.2" selected>+20%（常规视频与 HLS 分片）</option>
                  <option value="0.3">+30%（高限流 / 大文件长连接）</option>
                </select>
              </div>
              <div class="video-calc-field">
                <label for="calcUtil">有效链路带宽利用率</label>
                <select id="calcUtil">
                  <option value="0.6">60%（保守冗余估算）</option>
                  <option value="0.7" selected>70%（工程常态推荐值）</option>
                  <option value="0.8">80%（多节点满载调优）</option>
                </select>
              </div>
            </div>
            <div class="video-calc-card is-result" aria-live="polite">
              <h3>测算结果与选型建议</h3>
              <div class="video-calc-metrics">
                <div class="video-calc-metric is-highlight">
                  <span>建议持续聚合带宽</span>
                  <strong id="calcBandwidth">271 Mbps</strong>
                </div>
                <div class="video-calc-metric">
                  <span>按 ¥3/GB 估算流量费</span>
                  <strong id="calcTrafficCost">¥184,320</strong>
                </div>
                <div class="video-calc-metric">
                  <span>含重试实际代理传输量</span>
                  <strong id="calcEffectiveTb">60.0 TB（约 61,440 GB）</strong>
                </div>
                <div class="video-calc-metric">
                  <span>日均有效吞吐目标</span>
                  <strong id="calcDailyTb">2.00 TB / 天</strong>
                </div>
              </div>
              <div class="video-calc-rec">
                <small>系统推荐方案</small>
                <strong id="calcRecommendation">高带宽代理 IP（10Gbps+ 不限流量定制池）</strong>
                <p id="calcRecommendationNote">预计传输量已进入 TB 级高吞吐区间，按 GB 计费会随重传线性放大；建议采用不限流量高带宽代理，按目标站点做 PoC 并锁定固定周期成本。</p>
              </div>
              <div class="video-calc-actions">
                <a class="btn btn-primary" id="calcPrimaryAction" href="/contact.html#solutions">联系架构师评估高带宽 PoC</a>
                <button class="btn btn-on-dark" id="calcCopySummary" type="button">复制测算摘要</button>
              </div>
              <p class="video-calc-feedback" id="calcCopyFeedback" role="status"></p>
            </div>
          </div>
        </div>
      </section>`;
}

export function renderSeoLandingDocument(page, { header, footer, assetVersion, seoLandingAssetVersion = assetVersion, refinementAssetVersion }) {
  const canonical = `${siteUrl}${page.route}`;
  const normalizedHeader = normalizeRootRelativeMarkup(
    header
      .replace('class="nav-trigger is-active"', 'class="nav-trigger"')
      .replace(/(<a class="mega-link(?: is-featured)?" href="[^"]+") aria-current="page"/g, "$1")
  );
  const normalizedFooter = normalizeRootRelativeMarkup(footer);
  const isTrustPage = page.kind === "about" || page.kind === "compliance";
  const isBenchmarkPage = page.kind === "benchmark" || page.route === "/benchmarks/";
  const isToolPage = page.kind === "tool" || page.route === "/tools/";
  const isComparePage = page.kind === "compare" || page.route === "/compare/";
  const isLocationPage = page.kind === "location" || page.route === "/locations/";
  const isUseCasePage = page.kind === "usecase" || page.route === "/use-cases/";
  const isIntegrationPage = page.kind === "integration" || page.route === "/integrations/";

  function cyclicNeighbors(items, currentRoute, count = 5) {
    const idx = items.findIndex((item) => item.href === currentRoute);
    if (idx < 0) return items.slice(0, count);
    return Array.from({ length: count }, (_, offset) => items[(idx + 1 + offset) % items.length]);
  }

  const allCompareSubLinks = [...comparePhase2Links.slice(1), ...comparisonGuideLinks];
  const allLocationSubLinks = [...hotLocationLinks, ...phase3LocationLinks.slice(1)];
  const allUseCaseSubLinks = phase3UseCaseLinks.slice(1);
  const allIntegrationSubLinks = phase3IntegrationLinks.slice(1);

  const rawRelatedLinks = isTrustPage
    ? [...trustPageLinks, comparePhase2Links[0], benchmarkLinks[0], toolLinks[0], phase3UseCaseLinks[0], phase3LocationLinks[0]]
    : isBenchmarkPage
      ? [...benchmarkLinks, comparisonGuideLinks[0], comparePhase2Links[11], toolLinks[1], toolLinks[2]]
      : isToolPage
        ? [...toolLinks, comparisonGuideLinks[0], benchmarkLinks[1], phase3IntegrationLinks[0]]
        : isComparePage
          ? [comparePhase2Links[0], ...cyclicNeighbors(allCompareSubLinks, page.route, 5), benchmarkLinks[1], toolLinks[1]]
          : isUseCasePage
            ? [phase3UseCaseLinks[0], ...cyclicNeighbors(allUseCaseSubLinks, page.route, 5), phase3IntegrationLinks[0], toolLinks[1]]
            : isIntegrationPage
              ? [phase3IntegrationLinks[0], ...cyclicNeighbors(allIntegrationSubLinks, page.route, 5), phase3UseCaseLinks[0], toolLinks[3]]
              : isLocationPage
                ? [phase3LocationLinks[0], ...cyclicNeighbors(allLocationSubLinks, page.route, 5), phase3UseCaseLinks[0], toolLinks[3]]
                : [...hotLocationLinks, ...comparisonGuideLinks, comparePhase2Links[0], toolLinks[0]];
  const seenRelated = new Set([page.route]);
  const relatedLinks = rawRelatedLinks.filter((item) => {
    if (!item || seenRelated.has(item.href)) return false;
    seenRelated.add(item.href);
    return true;
  }).slice(0, 8);
  const relatedTitle = page.relatedTitle || "热门海外地区代理与选型专题";
  const relatedIntro = page.relatedIntro || "按目标国家、业务场景或框架继续浏览对应方案。";
  const faqIntro = page.faqIntro || "上线前确认产品边界、地区定向方式与计费口径，减少试错成本。";
  const tableNote = page.tableNote || "合规说明：123Proxy 仅提供海外公开数据爬虫与合法业务代理 IP 服务，不支持任何 VPN 或翻墙功能，不提供国内代理 IP，爬虫程序需部署在海外网络环境。";

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
  <meta name="description" content="${escapeHtml(page.description)}">
  <meta name="keywords" content="${escapeHtml(page.keywords)}">
  <title>${escapeHtml(page.title)}</title>
  <meta name="robots" content="index,follow,max-image-preview:large">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="${["compare", "compliance", "benchmark", "usecase", "integration"].includes(page.kind) ? "article" : "website"}">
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
  <link rel="stylesheet" href="/assets/product-detail.css?v=${assetVersion}">
  <link rel="stylesheet" href="/assets/seo-landing.css?v=${seoLandingAssetVersion}">
  <link rel="stylesheet" href="/assets/visual-refinement.css?v=${refinementAssetVersion}">
  <script type="application/ld+json">${renderSchema(page)}</script>
</head>
<body class="site-refined" data-seo-landing="${escapeHtml(page.key)}">
  <div class="page">
    ${normalizedHeader}
    <main class="seo-landing-main">
      <section class="seo-hero">
        <div class="container">
          <nav class="seo-breadcrumb" aria-label="面包屑导航">
            <a href="/">首页</a><span>/</span>
            ${page.breadcrumbParent ? `<a href="${escapeHtml(page.breadcrumbParent.href)}">${escapeHtml(page.breadcrumbParent.name)}</a><span>/</span>` : ""}
            <strong>${escapeHtml(page.name)}</strong>
          </nav>
          <div class="seo-hero-grid">
            <div class="seo-hero-copy">
              <h1>${escapeHtml(page.h1)}</h1>
              <p class="seo-hero-lead">${formatInlineCode(page.lead)}</p>
              <div class="seo-hero-actions">
                <a class="btn btn-primary" href="${escapeHtml(page.primaryCta.href)}"${page.primaryCta.external ? ' target="_blank" rel="noreferrer"' : ""}>${icon(page.primaryCta.icon || "flask-conical")}${escapeHtml(page.primaryCta.label)}</a>
                <a class="btn" href="${escapeHtml(page.secondaryCta.href)}"${page.secondaryCta.external ? ' target="_blank" rel="noreferrer"' : ""}>${icon(page.secondaryCta.icon || "tag")}${escapeHtml(page.secondaryCta.label)}</a>
              </div>
              <div class="seo-hero-points">
                ${page.points.map((point) => `<span class="seo-hero-point">${icon("circle-check")}${formatInlineCode(point)}</span>`).join("")}
              </div>
            </div>
            <aside class="seo-hero-panel" aria-label="${escapeHtml(page.panelTitle)}">
              <div class="seo-hero-panel-head">
                <strong>${escapeHtml(page.panelTitle)}</strong>
                <span>${escapeHtml(page.panelBadge)}</span>
              </div>
              <dl class="seo-panel-facts">
                ${page.heroFacts.map(([term, detail]) => `<div><dt>${formatInlineCode(term)}</dt><dd>${formatInlineCode(detail)}</dd></div>`).join("")}
              </dl>
            </aside>
          </div>
          <div class="seo-metrics">
            ${page.metrics.map(([value, label]) => `<div class="seo-metric-item"><strong>${escapeHtml(value)}</strong><span>${formatInlineCode(label)}</span></div>`).join("")}
          </div>
        </div>
      </section>

      <nav class="seo-subnav" aria-label="页面导航">
        <div class="container seo-subnav-inner">
          ${page.navLinks.map(([href, label]) => `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`).join("")}
        </div>
      </nav>

      ${page.hasVideoCalculator ? renderVideoCalculatorSection() : ""}
      ${page.toolWidget ? renderToolWidget(page.toolWidget) : ""}

      <section class="seo-section" id="comparison">
        <div class="container">
          <header class="seo-section-head">
            <h2>${formatInlineCode(page.tableTitle)}</h2>
            <p>${formatInlineCode(page.tableIntro)}</p>
          </header>
          <div class="seo-table-wrap">
            <table class="seo-table">
              <thead>
                <tr>${page.tableHeaders.map((headerCell) => `<th scope="col">${formatInlineCode(headerCell)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${page.tableRows.map(([firstCell, ...rest]) => `<tr><th scope="row">${formatInlineCode(firstCell)}</th>${rest.map((cell) => `<td>${renderCell(cell)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
          <div class="seo-compliance-note">${formatInlineCode(tableNote)}</div>
        </div>
      </section>

      <section class="seo-section seo-section-soft" id="scenarios">
        <div class="container">
          <header class="seo-section-head">
            <h2>${formatInlineCode(page.workloadsTitle)}</h2>
            <p>${formatInlineCode(page.workloadsIntro)}</p>
          </header>
          <div class="seo-card-grid">
            ${page.workloads.map((item) => `
              <article class="seo-card">
                <span class="seo-card-index">${escapeHtml(item.index)}</span>
                <h3>${formatInlineCode(item.title)}</h3>
                <p>${formatInlineCode(item.text)}</p>
                <div class="seo-card-meta">${formatInlineCode(item.meta)}</div>
                <a class="seo-card-link" href="${escapeHtml(item.href)}">${escapeHtml(item.linkLabel)}${icon("arrow-right")}</a>
              </article>`).join("")}
          </div>
        </div>
      </section>

      <section class="seo-section" id="code">
        <div class="container seo-code-layout">
          <div>
            <header class="seo-section-head">
              <h2>${formatInlineCode(page.codeTitle)}</h2>
              <p>${formatInlineCode(page.codeIntro)}</p>
            </header>
            <ul class="seo-code-notes">
              ${page.codeNotes.map((note) => `<li>${icon("check")}<span>${formatInlineCode(note)}</span></li>`).join("")}
            </ul>
            <p style="margin-top:20px;"><a class="seo-card-link" href="${escapeHtml(page.codeCtaHref || "/developers/")}">${escapeHtml(page.codeCtaLabel || "进入开发者中心查看 10 个完整代码案例")}${icon("arrow-right")}</a></p>
          </div>
          <div class="seo-code-box">
            <div class="seo-code-head">
              <span>${escapeHtml(page.codeLabel)}</span>
              <span>${escapeHtml(page.codeBadge || "123Proxy Gateway")}</span>
            </div>
            <pre><code>${escapeHtml(page.code)}</code></pre>
          </div>
        </div>
      </section>

      <section class="seo-section seo-section-soft" id="faq">
        <div class="container">
          <header class="seo-section-head">
            <h2>常见问题</h2>
            <p>${formatInlineCode(faqIntro)}</p>
          </header>
          <div class="seo-faq-list">
            ${page.faqs.map(([question, answer], index) => `
              <details class="seo-faq-item"${index === 0 ? " open" : ""}>
                <summary>${formatInlineCode(question)}</summary>
                <p>${formatInlineCode(answer)}</p>
              </details>`).join("")}
          </div>
        </div>
      </section>

      <section class="seo-section" id="related">
        <div class="container">
          <header class="seo-section-head">
            <h2>${formatInlineCode(relatedTitle)}</h2>
            <p>${formatInlineCode(relatedIntro)}</p>
          </header>
          <div class="seo-related-grid">
            ${relatedLinks.map((item) => `
              <a class="seo-related-link" href="${escapeHtml(item.href)}">
                <strong>${escapeHtml(item.title)}</strong>
                <span>${formatInlineCode(item.desc)}</span>
              </a>`).join("")}
          </div>
        </div>
      </section>

      <section class="seo-cta">
        <div class="container seo-cta-inner">
          <div>
            <h2>${formatInlineCode(page.ctaTitle)}</h2>
            <p>${formatInlineCode(page.ctaText)}</p>
          </div>
          <div class="seo-cta-actions">
            <a class="btn btn-primary" href="${registerUrl}" target="_blank" rel="noreferrer">${icon("flask-conical")}免费测试动态代理</a>
            <a class="btn btn-on-dark" href="/contact.html#solutions">${icon("messages-square")}联系技术方案专家</a>
          </div>
        </div>
      </section>
    </main>
    ${normalizedFooter}
  </div>
  <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js"></script>
  <script src="/assets/product-static.js?v=${assetVersion}"></script>
  ${page.hasVideoCalculator ? `<script src="/assets/video-bandwidth-calc.js?v=${seoLandingAssetVersion}"></script>` : ""}
  ${page.extraScript ? `<script src="${escapeHtml(page.extraScript)}?v=${seoLandingAssetVersion}"></script>` : ""}
</body>
</html>`;
}
