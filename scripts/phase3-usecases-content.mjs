const registerUrl = "https://console.123proxy.cn/register.html";

function buildUseCasePage({
  key,
  slug,
  name,
  title,
  keywords,
  description,
  h1,
  lead,
  badge,
  heroFacts,
  metrics,
  tableTitle,
  tableIntro,
  tableRows,
  workloadsTitle,
  workloadsIntro,
  workloads,
  codeTitle,
  codeIntro,
  codeLabel,
  codeBadge,
  code,
  codeNotes,
  codeCtaHref,
  codeCtaLabel,
  faqs,
  ctaTitle,
  ctaText
}) {
  return {
    key: `use-case-${key}`,
    kind: "usecase",
    output: `use-cases/${slug}/index.html`,
    route: `/use-cases/${slug}/`,
    breadcrumbParent: { name: "业务场景", href: "/use-cases/" },
    name,
    serviceType: `${name}海外代理 IP 解决方案`,
    title,
    keywords,
    description,
    h1,
    lead,
    primaryCta: { label: "申请免费测试动态代理", href: registerUrl, external: true, icon: "flask-conical" },
    secondaryCta: { label: "测算该场景人民币月费", href: "/tools/bandwidth-cost-calculator/", external: false, icon: "calculator" },
    points: [
      "严格限定海外公开数据与合法业务",
      "支持 HTTP(S) / SOCKS5（静态仅 HTTP）",
      "公开 44 档人民币月付价与多月折扣",
      "支持国内企业对公转账与开具增值税发票"
    ],
    panelTitle: `${name}选型速查`,
    panelBadge: badge,
    heroFacts,
    metrics,
    navLinks: [
      ["#comparison", "子任务与代理匹配"],
      ["#scenarios", "落地架构建议"],
      ["#code", "工程参考代码"],
      ["#faq", "场景常见问答"],
      ["#related", "相关场景与工具"]
    ],
    tableTitle,
    tableIntro,
    tableHeaders: ["子任务类型", "核心瓶颈与要求", "推荐 123Proxy 产品", "参考起步价（CNY）", "接入详情"],
    tableRows,
    tableNote: "合规提示：本方案仅适用于依法可公开访问的海外数据或已获明确授权的企业业务，严禁绕过登录、验证码、DRM、付费墙或用于任何违法用途（详见 /compliance/）。",
    workloadsTitle,
    workloadsIntro,
    workloads,
    codeTitle,
    codeIntro,
    codeLabel,
    codeBadge,
    code,
    codeNotes,
    codeCtaHref,
    codeCtaLabel,
    faqIntro: `针对${name}落地过程中的代理选型、稳定性与合规边界进行解答。`,
    faqs,
    relatedTitle: "更多行业落地场景、集成指南与在线工具",
    relatedIntro: "按你的技术栈与目标市场继续查看对应集成代码或测算月度预算。",
    ctaTitle,
    ctaText
  };
}

export const phase3UseCasePages = {
  useCaseHub: {
    key: "use-case-hub",
    kind: "collection",
    output: "use-cases/index.html",
    route: "/use-cases/",
    breadcrumbParent: null,
    name: "海外代理 IP 核心业务场景",
    serviceType: "2027 海外代理 IP 十大垂直业务场景解决方案中心",
    title: "海外代理 IP 应用场景指南（2027）- 跨境电商、SEO、AI 语料与自动化测试 | 123Proxy",
    keywords: "海外代理IP应用场景,跨境电商爬虫代理,SERP监测代理,大模型训练语料代理,自动化测试代理IP",
    description: "2027 123Proxy 十大海外代理 IP 业务场景落地指南：覆盖跨境电商比价、SERP/SEO 监测、广告核验、差旅票价、大模型语料、社媒公开趋势、金融另类数据、安全研究、自动化测试与高校科研。",
    h1: "2027 海外代理 IP 十大业务场景与架构落地中心",
    lead: "不同业务对出口身份（住宅 vs 机房）、国家粒度、会话时长与吞吐成本的要求截然不同。选择你所在的业务场景，直接查看对应的 123Proxy 产品组合、避坑架构与可运行参考代码。",
    primaryCta: { label: "用在线工具匹配代理型号", href: "/tools/bandwidth-cost-calculator/", external: false, icon: "calculator" },
    secondaryCta: { label: "查看 44 档人民币公开价", href: "/pricing.html#published-tiers", external: false, icon: "tag" },
    points: [
      "覆盖 10 大主流海外公开数据场景",
      "每个场景附代理选型矩阵与可运行代码",
      "全线遵循公开数据与合法合规边界",
      "支持企业/高校对公转账与增值税开票"
    ],
    panelTitle: "高频场景直达",
    panelBadge: "10 大业务场景",
    heroFacts: [
      ["电商比价 & SERP", "隧道住宅（+us/+jp/+gb）+ 隧道并发"],
      ["AI 大模型与多模态", "10Gbps+ 高带宽代理 IP 不限流量"],
      ["浏览器巡检 & QA", "不限量动态住宅（5 端口 ¥600/月起）"],
      ["固定白名单 & 科研", "69 国长效静态 + 国内对公转账开票"]
    ],
    metrics: [
      ["10 大场景", "覆盖电商、搜索、AI、金融、安全与科研"],
      ["6 类产品", "按需自由组合路由降低 50%+ 成本"],
      ["190+ / 69", "动态覆盖 190+ 国 · 独享静态覆盖 69 国"],
      ["99.99%", "可用率目标 + 7×24 中文技术响应"]
    ],
    navLinks: [
      ["#comparison", "十大场景总览表"],
      ["#scenarios", "三大组合路由范式"],
      ["#code", "场景路由分发示例"],
      ["#faq", "落地常见问答"],
      ["#related", "地区与框架集成"]
    ],
    tableTitle: "123Proxy 十大海外代理 IP 业务场景与推荐产品速查",
    tableIntro: "点击任意场景进入完整架构拆解、产品对照与可运行参考代码：",
    tableHeaders: ["业务场景", "核心技术需求", "主力推荐产品", "公开起步参考（CNY）", "查看方案"],
    tableRows: [
      ["跨境电商价格与商品监测", "多国真实本地定价、库存与公开评价", "隧道住宅代理 + 隧道并发", "¥20/GB 或 ¥270/月起", { label: "进入方案", href: "/use-cases/ecommerce-price-monitoring/" }],
      ["SERP 与海外 SEO 排名追踪", "190+ 国本地搜索结果、GEO 引用核查", "隧道住宅代理 + 不限量端口", "¥3/GB 起或 ¥600/月起", { label: "进入方案", href: "/use-cases/serp-seo-rank-tracking/" }],
      ["广告落地页核验与品牌保护", "真实住宅视角校验跳转链路与公开侵权", "隧道住宅 + 不限量动态住宅", "¥20 起或 ¥600/月起", { label: "进入方案", href: "/use-cases/ad-verification-brand-protection/" }],
      ["机票、酒店与差旅票价聚合", "多币种/地区差价实时刷新与短会话", "隧道住宅（SESSION）+ 隧道并发", "¥270/月起或 ¥3/GB 起", { label: "进入方案", href: "/use-cases/travel-fare-aggregation/" }],
      ["大模型预训练与 RAG 语料", "TB–PB 级网页、论文、视频与代码下载", "高带宽代理 IP（10Gbps+）", "项目制不限流量报价", { label: "进入方案", href: "/use-cases/ai-llm-training-data/" }],
      ["海外社媒公开趋势洞察", "公开帖文、趋势话题与视频公开元数据", "隧道住宅 / YouTube 爬虫 API", "¥3/GB 起或项目报价", { label: "进入方案", href: "/use-cases/social-media-public-data/" }],
      ["金融另类数据与企业公开监测", "高稳定定时抓取公告、招聘与消费热度", "隧道并发 + 长效静态代理", "¥270/月起或 ¥40/IP 起", { label: "进入方案", href: "/use-cases/financial-alternative-data/" }],
      ["安全研究与公开威胁情报", "合法授权下的钓鱼页核验与公开情报", "隧道住宅 + 独享长效静态", "¥20 起或 ¥40/IP 起", { label: "进入方案", href: "/use-cases/cybersecurity-threat-intel/" }],
      ["Playwright/Selenium 跨区 QA", "浏览器多国 UI 回归、资源加载与性能巡检", "不限量动态住宅 + 静态住宅", "¥600/月起或 ¥80/IP 起", { label: "进入方案", href: "/use-cases/browser-automation-qa/" }],
      ["高校科研与开源语料归档", "多语种公开文献抓取、合规报销与开票", "隧道代理 / 隧道住宅 / 高带宽", "¥20 起（支持对公开票）", { label: "进入方案", href: "/use-cases/academic-open-research/" }]
    ],
    tableNote: "123Proxy 所有场景均坚持“仅访问依法公开数据或合法授权目标、严禁绕过登录/DRM/付费墙、不支持 VPN 或翻墙”的合规底线。",
    workloadsTitle: "跨行业通用的三种高性价比代理路由范式",
    workloadsIntro: "无论身处哪个行业，把请求按“国家精度 × 体积大小 × 渲染需求”分层，总能大幅降低月度支出：",
    workloads: [
      { index: "01", title: "轻发现（住宅）+ 重下载（高带宽/并发）", text: "用极少流量的隧道住宅完成精准国家搜索/列表发现，再把大体积商品详情、图片与视频交给隧道并发或 10Gbps+ 高带宽代理。", meta: "量化依据：2027 每 TB 成本基准", href: "/benchmarks/cost-per-tb-2027/", linkLabel: "阅读每 TB 成本基准" },
      { index: "02", title: "纯 HTML（隧道并发）+ 强 JS（不限量端口）", text: "80% 静态 HTML 用隧道并发线程高速跑完，20% 必须执行 JS 的页面交给 Playwright + 不限量动态住宅端口，避免按次/按 GB 账单爆炸。", meta: "量化依据：Playwright vs HTTP 基准", href: "/benchmarks/playwright-vs-http-bandwidth-2027/", linkLabel: "查看浏览器基准报告" },
      { index: "03", title: "固定白名单（长效静态）+ 弹性扩展（动态池）", text: "合作方 API 与长期固定巡检用 69 国独享静态（¥40/¥80 起），公网大规模并发轮换用隧道/住宅动态池，互不干扰。", meta: "产品对比：静态 ISP vs 机房 vs 动态", href: "/compare/static-isp-vs-datacenter-vs-residential/", linkLabel: "查看静态与动态对比" }
    ],
    codeTitle: "按任务类型自动分发至对应 123Proxy 网关的路由封装",
    codeIntro: "在大型爬虫调度层中维护一个轻量的网关映射表，即可让同一套业务框架无缝混用多类代理：",
    codeLabel: "Python · 多场景代理网关路由器封装",
    codeBadge: "Multi-Tier Router",
    code: `import os
from urllib.parse import quote

def build_proxy_url(tier: str, country: str | None = None) -> str:
    pw = quote(os.environ["PROXY_PASS"], safe="")
    if tier == "geo_residential":
        user = os.environ["RES_USER"] + (f"+{country.lower()}" if country else "")
        return f"http://{quote(user, safe='')}:{pw}@residential.123proxy.cn:33000"
    if tier == "browser_unlimited":
        return f"http://{quote(os.environ['UNLIM_USER'], safe='')}:{pw}@unlimit.residential.123proxy.cn:10253"
    return f"http://{quote(os.environ['TUNNEL_USER'], safe='')}:{pw}@proxy.123proxy.cn:36923"

print("电商美国定向:", build_proxy_url("geo_residential", "us"))
print("高频 HTML 爬取:", build_proxy_url("tunnel"))`,
    codeNotes: [
      "一套代码根据任务标签自动选择最便宜且成功率最高的 123Proxy 网关",
      "可结合 /integrations/ 中的 Crawl4AI、Crawlee、httpx 与 Docker/K8s 模板直接部署",
      "若团队缺乏研发人手，也可直接评估 123Proxy 企业公开数据爬虫交付服务"
    ],
    codeCtaHref: "/integrations/",
    codeCtaLabel: "进入 2027 开发者与 AI 框架集成中心",
    faqIntro: "回答跨行业选型、企业合规核验与定制交付的常见问题。",
    faqs: [
      ["如果我们的业务同时涉及多个场景（例如电商监测 + AI 训练数据），可以共用账号和对公合同吗？", "完全可以。所有 6 类代理产品均在同一个 123Proxy 控制台账号下统一管理、充值、对公转账与合并开具增值税发票。"],
      ["对于未列出的垂直行业公开数据抓取，123Proxy 支持吗？", "只要属于依法可公开访问的海外数据且符合 /compliance/ 合规边界，均可使用 123Proxy 标准或定制代理池；上线前可先用动态产品免费测试验证目标站点。"],
      ["高带宽定制池和企业爬虫交付服务如何选择？", "已有自研抓取代码与存储管线的团队优选高带宽代理 IP（10Gbps+ 不限流量）；不想投入研发维护解析器的企业可直接由 123Proxy 企业爬虫服务按质量验收交付公开数据。"],
      ["高校、研究所或国企采购支持公对公流程和正规发票吗？", "支持。123Proxy 具备粤 ICP 备主体，可配合出具标准技术服务合同、支持对公银行转账并按规定开具增值税发票。"]
    ],
    relatedTitle: "延伸探索：地区代理中心与 2027 框架集成",
    relatedIntro: "按目标国家或你使用的编程语言框架继续查看接入详情。",
    ctaTitle: "不确定你的业务场景该用哪种代理组合？",
    ctaText: "向 123Proxy 技术方案专家说明目标站点类型、日抓取量与地区要求，免费获取最优组合建议与动态免费测试。"
  },

  useCaseEcommerce: buildUseCasePage({
    key: "ecommerce-price-monitoring",
    slug: "ecommerce-price-monitoring",
    name: "跨境电商价格与商品监测",
    title: "跨境电商价格监测与商品爬取代理方案（2027）- 多国住宅定向 | 123Proxy",
    keywords: "跨境电商爬虫代理,亚马逊价格监测代理,海外电商住宅代理,竞品价格监控IP,Shopify公开数据爬取",
    description: "面向跨境卖家、品牌方与电商 SaaS 的 2027 海外代理方案：支持美、日、英、德、法、巴西、东南亚多国真实住宅定向（+us/+jp/+gb/+de），精准获取本地标价、库存与公开评价。",
    h1: "跨境电商价格监测与公开商品数据爬取代理方案",
    lead: "海外电商平台会根据访客所在国家甚至 IP 归属（住宅 vs 机房）展示不同币种、配送费、促销价或直接拦截机房访问。123Proxy 结合 8000万+ 多国住宅池与高并发隧道，助你稳定还原各站真实前台数据。",
    badge: "跨境电商监测",
    heroFacts: [
      ["多国价格还原", "隧道住宅 190+ 国小写码（+us/+jp/+gb/+de/+br）"],
      ["详情页高频监控", "隧道代理并发线程（欧美/美国/日韩 ¥270/月起）"],
      ["防跨页重置", "支持 1–120 分钟 SESSION 保持同一国家住宅"],
      ["全站动态免费测", "先拿目标 SKU 列表实测通过率再扩容"]
    ],
    metrics: [
      ["190+ 国家", "覆盖北美、欧洲、日韩、东南亚与拉美站群"],
      ["¥3/GB 起", "隧道住宅大流量按需切换全部站点"],
      ["¥270/月起", "欧美/美国/日韩高频不限流量隧道并发"],
      ["99.99%", "大促高峰期高可用代理底座"]
    ],
    tableTitle: "跨境电商不同监测子任务的 123Proxy 产品选型矩阵",
    tableIntro: "按目标站点的反爬强度、地区精度和日均 SKU 巡检量拆分路由，通常可省 50% 以上预算：",
    tableRows: [
      ["多国本地化 SKU 价格与配送校验", "必须真实本地住宅 IP，否则币种/邮费失真", "隧道住宅代理（+us/+jp/+gb/+de）", "1GB ¥20 起（低至 ¥3/GB）", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["大批量公开商品页与类目榜高频刷新", "每日数十万至数百万次请求，按 GB 偏贵", "隧道代理（按并发线程不限流量）", "5 并发 ¥270/月起", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["强前端渲染独立站 / 复杂筛选页", "需 Playwright 渲染且单页含大量商品图", "不限量动态住宅（按端口不限并发）", "5 端口 ¥600/月起", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["海量商品主图与详情图多模态下载", "单月数 TB 图片，按 GB 重传费用高", "高带宽代理 IP（10Gbps+）", "项目制不限流量", { label: "查看图片方案", href: "/ai-image-proxy.html" }]
    ],
    workloadsTitle: "跨境电商监控系统降低 403/503 与成本的三条经验",
    workloadsIntro: "结合 123Proxy 客户高频实践总结的电商公开数据抓取优化要点：",
    workloads: [
      { index: "01", title: "按站点语言与地区匹配请求头与国家码", text: "请求德国站用 +de 搭配 de-DE Accept-Language，请求日本站用 +jp 搭配 ja-JP，避免“美国 IP + 日语头”触发额外验证。", meta: "地区指南：美国 / 日本 / 德国", href: "/locations/us-proxy/", linkLabel: "查看美国代理指南" },
      { index: "02", title: "大促（黑五/Prime Day）前用并发换算器预留冗余", text: "促销期高频刷新 SKU 库存时响应延迟易升高，提前按 1.5× 冗余配置并发线程，并用 1 周短期套餐平滑覆盖大促峰值。", meta: "容量工具：并发线程换算器", href: "/tools/concurrency-port-calculator/", linkLabel: "打开并发换算器" },
      { index: "03", title: "图片与 HTML 分离路由", text: "HTML 详情页用住宅精准抓取，若需批量下载商品图做视觉比价或训练，切高带宽或隧道并发避免烧光住宅流量。", meta: "成本基准：2027 每 TB 成本", href: "/benchmarks/cost-per-tb-2027/", linkLabel: "阅读每 TB 成本基准" }
    ],
    codeTitle: "多国电商公开页面本地化比价请求模板",
    codeIntro: "同一份隧道住宅流量只需动态切换 +us / +gb / +de / +jp 国家码与语言头，即可批量比对各国前台公开展示：",
    codeLabel: "Python requests · 多站点电商本地化公开抓取示例",
    codeBadge: "E-Commerce Monitor",
    code: `import os
from urllib.parse import quote
import requests

base_user = os.environ["PROXY_USER"]
password = quote(os.environ["PROXY_PASS"], safe="")

MARKETS = [
    ("us", "en-US,en;q=0.9", "https://books.toscrape.com/"),
    ("gb", "en-GB,en;q=0.9", "https://books.toscrape.com/"),
    ("jp", "ja-JP,ja;q=0.9", "https://books.toscrape.com/"),
]

for country, lang, url in MARKETS:
    user = quote(f"{base_user}+{country}", safe="")
    proxy = f"http://{user}:{password}@residential.123proxy.cn:33000"
    r = requests.get(url, proxies={"http": proxy, "https": proxy}, headers={"Accept-Language": lang}, timeout=(10, 25))
    print(f"[{country.upper()}] HTTP {r.status_code} | bytes={len(r.content)}")`,
    codeNotes: [
      "切记英国使用标准小写码 +gb，所有国家码必须位于用户名末尾",
      "对仅监测价格变化的商品页，使用无图 HTTP 直连可比无头浏览器节省 90% 以上流量",
      "请严格遵守目标站点公开浏览边界，仅监测公开商品价格与在售状态"
    ],
    codeCtaHref: "/integrations/crawlee-apify-proxy/",
    codeCtaLabel: "查看 Crawlee 电商队列与代理集成教程",
    faqs: [
      ["同一份隧道住宅套餐可以同时监控美、英、德、日、法多个电商站吗？", "可以。隧道住宅代理购买时不锁定国家，同一套餐内按请求附加 +us、+gb、+de、+jp、+fr 即可覆盖 190+ 国家和地区。"],
      ["为什么监测部分海外电商必须用住宅代理而不是机房代理？", "大型海外电商普遍对数据中心（机房）ASN 实施严格限流或返回验证页；使用 123Proxy 8000万+ 真实住宅池或约 95% 住宅的隧道混合池可显著提升有效通过率。"],
      ["大促期间只需临时扩容 1 周可以吗？", "可以。隧道代理并发线程支持 1 天、1 周等短期套餐，不限量动态住宅支持 1 周短期套餐，可灵活应对黑五、网一等短期高峰。"],
      ["是否支持对公付款给电商 SaaS 企业开具增值税发票？", "支持。123Proxy 支持国内企业对公转账与开具增值税发票。"]
    ],
    ctaTitle: "带你的目标电商站点与日均 SKU 量，免费实测通过率",
    ctaText: "申请隧道住宅（200MB）或隧道代理（5 线程 4h / 800MB）免费测试，验证真实商品页有效抓取率后再按需下单。"
  }),

  useCaseSerp: buildUseCasePage({
    key: "serp-seo-rank-tracking",
    slug: "serp-seo-rank-tracking",
    name: "SERP 与海外 SEO/GEO 排名监测",
    title: "海外搜索引擎 SERP 与 SEO/GEO 排名监测代理方案（2027）| 123Proxy",
    keywords: "SERP爬虫代理,Google排名监测代理,海外SEO监控住宅IP,GEO引用追踪代理,搜索引擎抓取代理",
    description: "2027 海外 SERP、SEO 排名与 AI GEO 引用监测代理方案：支持 190+ 国家精准住宅出口、高并发不限流量轮换与无头浏览器端口，真实还原各国家本地搜索结果。",
    h1: "海外 SERP、SEO 排名与 AI 搜索引用监测代理方案",
    lead: "搜索引擎和 AI 问答引擎会依据访客所在国家返回截然不同的自然排名、精选摘要与本地广告。123Proxy 提供 190+ 国家真实住宅池与高并发固定网关，助力 SEO SaaS 与跨境增长团队稳定追踪关键词排名。",
    badge: "SERP & SEO / GEO",
    heroFacts: [
      ["多国本地结果", "190+ 国家精准住宅出口（+us/+gb/+jp/+de 等）"],
      ["高并发批量查词", "隧道代理纯住宅/混合池固定网关自动轮换"],
      ["JS 摘要与 AI 卡片", "Playwright + 不限量动态住宅端口不按 GB 计费"],
      ["低成本对比", "千万级查词较托管 SERP API 节省 60%–85%"]
    ],
    metrics: [
      ["190+ 国", "真实本地住宅视角还原 SERP 排名"],
      ["¥3/GB 起", "按流量住宅精准覆盖长尾国家市场"],
      ["¥600/月起", "不限量动态住宅 5 端口跑 JS 渲染页"],
      ["60%–85%", "大规模自建 SERP 管线较 API 常见省幅"]
    ],
    tableTitle: "SEO / SERP / GEO 监测任务与 123Proxy 代理匹配",
    tableIntro: "按查词量、目标国家数量以及是否需要解析动态 AI 摘要选择对应代理：",
    tableRows: [
      ["多国精准本地关键词排名监测", "必须匹配目标国家真实住宅出口", "隧道住宅代理（+国家码）", "1GB ¥20 起（低至 ¥3/GB）", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["全天候大批量公开网页索引与外链巡检", "每日数百万次 HTTP HEAD/GET 请求", "隧道代理并发线程（不限流量）", "5 并发 ¥270/月起", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["需完整浏览器渲染的动态结果与截图存档", "单页资源大、子请求多，按 GB 偏贵", "不限量动态住宅端口", "5 端口 ¥600/月起", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["固定国家长期趋势基准监控节点", "保持单一住宅 ISP 出口对比长期波动", "长效静态住宅（69 国）", "1 IP ¥80/月起", { label: "查看静态住宅", href: "/static-residential-proxy.html" }]
    ],
    workloadsTitle: "构建高稳定 SERP 监测管线的三项工程建议",
    workloadsIntro: "避免频繁触发验证页的同时控制代理预算：",
    workloads: [
      { index: "01", title: "每次查询使用独立短连接或全新出口，不复用旧 Cookie", text: "SERP 排名查询不应携带个性化历史 Cookie；关闭 HTTP Keep-Alive 复用让网关每次分配新鲜住宅出口，获得纯净自然排名。", meta: "路由原理：SESSION 与轮转指南", href: "/developers/guides/session-geo-rotation/", linkLabel: "查看轮转与连接池指南" },
      { index: "02", title: "对比自建代理与托管 SERP API 的 TCO 拐点", text: "当月查询量超过 100 万次关键词时，按次计费的 SERP API 账单迅速攀升，切自建 + 123Proxy 不限流量架构可大幅压缩 TCO。", meta: "成本模型：2027 抓取 API vs 自建 TCO", href: "/benchmarks/scraping-api-vs-proxy-tco-2027/", linkLabel: "查看 TCO 对比模型" },
      { index: "03", title: "Playwright 仅保留核心 DOM，拦截无关媒体资源", text: "需要渲染动态搜索模块时，在 Playwright 中拦截图片与字体，既省带宽又加速单页返回。", meta: "实测代码：Playwright 省流基准", href: "/benchmarks/playwright-vs-http-bandwidth-2027/", linkLabel: "查看省流拦截代码" }
    ],
    codeTitle: "多国 SERP / 公开页面本地化响应状态检测示例",
    codeIntro: "通过 `Connection: close` 确保每次查询走全新国家住宅出口，避免连接池复用导致连续命中同一出口 IP：",
    codeLabel: "Python · 无状态短连接多国 SEO 巡检模板",
    codeBadge: "Stateless SERP Check",
    code: `import os
from urllib.parse import quote
import requests

def fetch_localized(url: str, country: str, accept_lang: str) -> int:
    user = quote(f"{os.environ['PROXY_USER']}+{country.lower()}", safe="")
    pw = quote(os.environ["PROXY_PASS"], safe="")
    proxy = f"http://{user}:{pw}@residential.123proxy.cn:33000"
    r = requests.get(
        url,
        proxies={"http": proxy, "https": proxy},
        headers={"Accept-Language": accept_lang, "Connection": "close"},
        timeout=(10, 25),
    )
    return r.status_code

print("US:", fetch_localized("https://httpbin.org/headers", "us", "en-US,en;q=0.9"))
print("DE:", fetch_localized("https://httpbin.org/headers", "de", "de-DE,de;q=0.9"))`,
    codeNotes: [
      "严格控制单一目标的并发速率并遵循 HTTP 429 Retry-After 退避",
      "如需长期对同一国家保留固定对照基准 IP，可搭配 1–3 个长效静态住宅（¥80/月起）",
      "支持免费测试隧道住宅（200MB）验证目标国家本地化返回结果"
    ],
    codeCtaHref: "/tools/bandwidth-cost-calculator/",
    codeCtaLabel: "估算每月查词量对应的代理带宽与月费",
    faqs: [
      ["隧道住宅代理支持按城市查本地排名吗？", "123Proxy 隧道住宅承诺 190+ 国家和地区级精准定向，不承诺城市级定位；适合国家级自然排名、跨国多语言 SEO 与海外 GEO 监测。"],
      ["为什么有时连续两次查词拿到了同一个住宅出口 IP？", "通常是客户端复用了 HTTP Keep-Alive 连接或用户名中保留了固定 SESSION ID。在请求头加 Connection: close 且去掉 SESSION 后缀即可每次自动轮换。"],
      ["用 Playwright 截屏存档搜索结果页面，选哪款代理最划算？", "截屏不能拦截图片资源，单页体积约 2MB 以上，强烈建议选不限量动态住宅（5 端口 ¥600/月起，每端口不限流量与并发）。"],
      ["能否先申请免费测试验证我们的关键词脚本？", "可以，隧道住宅提供 200MB 免费测试，不限量动态住宅提供 5 端口 2 小时免费测试。"]
    ],
    ctaTitle: "准备自建高性价比海外 SEO / SERP 监测系统？",
    ctaText: "申请动态免费测试实测多国本地化结果，或使用在线工具测算月度代理预算。"
  }),

  useCaseAdVerification: buildUseCasePage({
    key: "ad-verification-brand-protection",
    slug: "ad-verification-brand-protection",
    name: "广告落地页核验与品牌防伪监测",
    title: "海外广告落地页核验与品牌防伪监测代理方案（2027）| 123Proxy",
    keywords: "海外广告核验代理,落地页检查住宅IP,品牌保护爬虫代理,假冒网站监测IP,多国住宅代理",
    description: "面向出海广告主与品牌法务安全团队的 2027 代理方案：通过 190+ 国真实海外住宅出口复现本地用户看到的广告落地页、跳转链路与公开仿冒站点。",
    h1: "海外广告落地页核验与品牌防伪监测代理方案",
    lead: "投放出海广告或开展全球品牌保护时，部分异常渠道或仿冒站点会对数据中心 IP 展示“合规假页面”（Cloaking），仅对真实当地住宅用户展示真实跳转页。123Proxy 8000万+ 真实住宅池让你以目标国真实视角定期巡检落地页。",
    badge: "广告核验 & 品牌保护",
    heroFacts: [
      ["反 Cloaking 视角", "8000万+ 全球真实住宅 IP 还原终端所见"],
      ["多跳链路追踪", "支持 1–120m SESSION 跟踪完整重定向"],
      ["浏览器截图存证", "不限量动态住宅端口不惧图片/视频加载"],
      ["190+ 市场覆盖", "美欧、日韩、东南亚、拉美一键切换"]
    ],
    metrics: [
      ["190+ 国", "还原全球主流投放区域真实页面"],
      ["8000万+", "住宅出口避开常见机房 IP 屏蔽"],
      ["¥600/月起", "不限量端口支撑全天候浏览器截图巡检"],
      ["1–120m", "SESSION 保持多步跳转出口一致"]
    ],
    tableTitle: "广告核验与品牌防伪子任务代理选型",
    tableIntro: "根据巡检方式（HTTP 重定向追踪 vs 真实浏览器渲染截图）选择对应方案：",
    tableRows: [
      ["多国广告投放落地页浏览器截图与内容核验", "必须真实当地住宅 IP + 完整资源加载", "不限量动态住宅 / 隧道住宅", "¥20 起或 5 端口 ¥600/月起", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["短链/联盟广告多跳 Redirect 链路跟踪", "单次跳转链路须保持同一国家同一出口", "隧道住宅代理（SESSION + 国家码）", "1GB ¥20 起（低至 ¥3/GB）", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["全网公开电商/独立站品牌仿冒关键词巡检", "高频多站点巡检公开商品标题与 logo", "隧道代理并发线程（不限流量）", "5 并发 ¥270/月起", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["重点目标国家持续固定对照巡检节点", "长期固定住宅 ISP 身份定期回访取证", "长效静态住宅（69 国）", "1 IP ¥80/月起", { label: "查看静态住宅", href: "/static-residential-proxy.html" }]
    ],
    workloadsTitle: "广告核验与品牌保护的三大工程落地要点",
    workloadsIntro: "确保取证截图准确、可复现且合规：",
    workloads: [
      { index: "01", title: "在单次多跳追踪内绑定短时 SESSION", text: "追踪 301/302/JS 跳转链路时，给该次巡检分配独立 5 分钟 SESSION，确保首跳与落地页来自同一目标国住宅 IP。", meta: "工具：SESSION 鉴权生成器", href: "/tools/proxy-auth-builder/", linkLabel: "生成带 SESSION 代码" },
      { index: "02", title: "全资源截图巡检务必走不限量端口", text: "广告落地页常含高清海报与短视频，按 GB 跑 Playwright 成本极高；改用不限量动态住宅每端口不限流量更稳妥。", meta: "基准：Playwright 带宽分析", href: "/benchmarks/playwright-vs-http-bandwidth-2027/", linkLabel: "查看浏览器成本基准" },
      { index: "03", title: "严格限定合法核验与品牌保护用途", text: "严禁用于任何广告点击欺诈或恶意刷量行为；仅限广告主/平台方对自身合规投放质量与公开侵权站点的正当核验。", meta: "规范：合规使用边界", href: "/compliance/", linkLabel: "阅读合规使用边界" }
    ],
    codeTitle: "追踪海外落地页完整重定向链路的参考代码",
    codeIntro: "配合短时 SESSION 记录每一跳状态码、Location 与最终落地 URL：",
    codeLabel: "Python · 带 SESSION 的多国落地页跳转链路核验",
    codeBadge: "Redirect Audit",
    code: `import os
from urllib.parse import quote
import requests

user = quote(f"{os.environ['PROXY_USER']}-sess_AdCheck01234_5+us", safe="")
pw = quote(os.environ["PROXY_PASS"], safe="")
proxy = f"http://{user}:{pw}@residential.123proxy.cn:33000"

r = requests.get("https://httpbin.org/redirect/2", proxies={"http": proxy, "https": proxy}, timeout=(10, 25))
chain = [f"{h.status_code}:{h.url}" for h in r.history] + [f"{r.status_code}:{r.url}"]
print("跳转链路：", " -> ".join(chain))`,
    codeNotes: [
      "如需渲染 JS 跳转并保存 PNG 截图，请结合 Playwright 完整案例运行",
      "不同国家巡检只需切换 +us/+gb/+jp/+id/+vn/+br 国家码",
      "123Proxy 严禁一切广告欺诈或模拟虚假点击行为，仅限合法核验与品牌防伪"
    ],
    codeCtaHref: "/developers/examples/playwright-proxy/",
    codeCtaLabel: "查看 Playwright 代理截图与渲染完整案例",
    faqs: [
      ["为什么用云服务器直接访问广告落地页经常看不到真实投放页？", "许多渠道和恶意跳转站会识别云厂商数据中心 ASN 并返回正常展示页；只有通过目标国真实住宅 IP 访问才能复现真实当地用户看到的跳转行为。"],
      ["广告核验同时需要覆盖欧美与东南亚 20 个国家，怎么买最灵活？", "选隧道住宅代理按流量套餐（1GB ¥20 起，通用 190+ 国家）；针对重点单国高频截图巡检可单独配不限量动态住宅端口。"],
      ["123Proxy 允许用于批量刷广告点击吗？", "绝对禁止！依据 /compliance/ 与《用户服务条款》，严禁一切广告欺诈、恶意自动化点击与刷量行为，一经监测将立即封停。"],
      ["能否先申请免费测试跑一遍我们的核验脚本？", "可以，隧道住宅（200MB）与不限量动态住宅（5 端口 2 小时）均提供免费测试。"]
    ],
    ctaTitle: "用目标国家真实住宅视角核验海外落地页与品牌展示",
    ctaText: "申请动态免费测试，立即验证全球 190+ 国家和地区的真实落地页访问表现。"
  }),

  useCaseTravel: buildUseCasePage({
    key: "travel-fare-aggregation",
    slug: "travel-fare-aggregation",
    name: "机票、酒店与差旅公开票价聚合",
    title: "海外机票酒店与差旅公开票价聚合代理方案（2027）| 123Proxy",
    keywords: "差旅票价爬虫代理,机票比价代理IP,酒店价格监测住宅代理,OTA公开数据代理,高并发住宅代理",
    description: "2027 海外机票、酒店与差旅公开票价聚合代理方案：结合 190+ 国住宅定向（解决地区币种与税费差异）、SESSION 会话保持与高频不限流量隧道并发。",
    h1: "海外机票、酒店与差旅公开票价聚合代理方案",
    lead: "航空与酒店公开报价高度依赖查询来源国家（POS 销售点）、实时并发刷新频次与防频控能力。123Proxy 通过多国住宅池与高并发隧道网关，帮助差旅比价与酒旅数据团队稳定获取多地区公开实时票价。",
    badge: "差旅票价聚合",
    heroFacts: [
      ["多销售点（POS）还原", "190+ 国住宅码精准切换地区币种与含税价"],
      ["高频实时刷新", "隧道代理 5–500 并发线程不限流量"],
      ["查询到详情连贯", "1–120m SESSION 防止跨步报价失效"],
      ["动态 JS 报价页", "不限量动态住宅端口适配 Playwright"]
    ],
    metrics: [
      ["190+ 国", "还原不同出发地/销售点公开报价"],
      ["500 并发", "隧道代理支持单套餐高达 500 并发线程"],
      ["¥270/月起", "高频公开航线刷新不限流量起步"],
      ["99.99%", "旺季高峰期高可用代理网关保障"]
    ],
    tableTitle: "差旅与酒旅公开报价聚合代理选型对照",
    tableIntro: "针对不同类型目标站（公开 JSON 接口 vs 强 JS 交互比价页）选择最经济代理：",
    tableRows: [
      ["多国销售点（POS）酒店/机票含税价核验", "必须匹配目标销售国真实住宅 IP", "隧道住宅代理（+us/+gb/+jp/+sg）", "1GB ¥20 起（低至 ¥3/GB）", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["全天候高频热门航线/房态公开列表刷新", "QPS 高、响应体积小，按并发更省钱", "隧道代理并发线程（混合/纯住宅池）", "5 并发 ¥270/月起", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["复杂前端日历/房态动态加载页面", "浏览器子请求多，按 GB 成本高", "不限量动态住宅端口", "5 端口 ¥600/月起", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["合作方 OTA / GDS 固定来源 IP 白名单", "需长期独享不变的出口 IP", "长效静态代理（69 国）", "1 IP ¥40/月起", { label: "查看长效静态", href: "/static-datacenter-proxy.html" }]
    ],
    workloadsTitle: "酒旅票价抓取稳定运行的三条架构准则",
    workloadsIntro: "针对酒旅平台高动态、多步骤与强频控特征的工程对策：",
    workloads: [
      { index: "01", title: "在单次“搜索→房型详情”流程内使用 5–10 分钟 SESSION", text: "酒旅站常将搜索令牌与来源 IP 绑定，给单次比价会话分配短时 SESSION ID 可避免切到详情页时报错或报价失效。", meta: "路由指南：SESSION 与出口保持", href: "/developers/guides/session-geo-rotation/", linkLabel: "查看 SESSION 实战指南" },
      { index: "02", title: "区分冷门航线与热门航线的刷新频率", text: "对热门航线用隧道并发高频刷新，对需要精准 POS 核验的长尾国家走隧道住宅，兼顾实时性与预算。", meta: "容量规划：并发线程换算器", href: "/tools/concurrency-port-calculator/", linkLabel: "换算所需并发线程" },
      { index: "03", title: "严格遵守礼貌限速与 429 Retry-After", text: "对单个酒旅域名设置独立并发上限与退避队列，避免突发流量触发全局封禁。", meta: "错误排查：429 与重试指南", href: "/tools/proxy-error-diagnoser/", linkLabel: "打开错误排查器" }
    ],
    codeTitle: "多销售点（POS）短时 SESSION 票价查询示例",
    codeIntro: "为每次多步查询生成独立 10 分钟 SESSION 与目标国代码，保证列表与详情页命中同一住宅出口：",
    codeLabel: "Python · 多国 POS 短会话差旅公开报价查询",
    codeBadge: "Travel POS Session",
    code: `import os
import secrets
import string
from urllib.parse import quote
import requests

def make_pos_proxy(country: str, minutes: int = 10) -> str:
    alphabet = string.ascii_letters + string.digits
    sid = "".join(secrets.choice(alphabet) for _ in range(12))
    user = quote(f"{os.environ['PROXY_USER']}-sess_{sid}_{minutes}+{country.lower()}", safe="")
    pw = quote(os.environ["PROXY_PASS"], safe="")
    return f"http://{user}:{pw}@residential.123proxy.cn:33000"

with requests.Session() as s:
    proxy = make_pos_proxy("jp", minutes=10)
    s.proxies = {"http": proxy, "https": proxy}
    r = s.get("https://httpbin.org/ip", timeout=(10, 25))
    print("本次 10 分钟日本 POS 出口：", r.json())`,
    codeNotes: [
      "每次新查询任务生成新 12 位 SESSION ID，避免不同航线任务挤占同一出口触发频控",
      "仅用于依法公开票价与房态聚合分析，严禁用于恶意占座、锁库存或任何破坏正常交易秩序的行为",
      "旺季临时扩容可直接增购隧道代理 1 周短期并发套餐"
    ],
    codeCtaHref: "/tools/concurrency-port-calculator/",
    codeCtaLabel: "按实时刷新 QPS 换算所需并发线程",
    faqs: [
      ["为什么同一趟国际航班用美国 IP 和用日本 IP 查到的公开价格不一样？", "航司与 OTA 常根据销售点（POS）所在地区调整货币、税费与本地促销；通过 123Proxy 隧道住宅按 +us/+jp/+gb/+sg 等国家码查询即可准确还原各销售点公开报价。"],
      ["高频刷新机票公开接口，应该按流量买还是按并发买？", "若单次响应为轻量 JSON/HTML 且每日查询数十万至数百万次，优先用隧道代理并发线程（¥270/月起不限流量）结合少量隧道住宅做特定 POS 校验。"],
      ["123Proxy 支持差旅系统用于自动刷票或恶意占座吗？", "不支持且严禁！123Proxy 仅服务合法公开数据监测与聚合分析，严禁破坏目标平台交易秩序或绕过登录与风控机制。"],
      ["支持先免费测试目标航司或酒店公开页吗？", "支持。隧道代理（5 线程 4h / 800MB）与隧道住宅（200MB）均可先免费测试。"]
    ],
    ctaTitle: "搭建高实时、低成本的海外酒旅公开报价聚合管线",
    ctaText: "申请动态代理免费测试验证目标区域连通率，或联系架构师评估高并发组合方案。"
  }),

  useCaseAiLlm: buildUseCasePage({
    key: "ai-llm-training-data",
    slug: "ai-llm-training-data",
    name: "大模型预训练与 RAG 公开语料爬取",
    title: "AI 大模型预训练与 RAG 公开语料代理方案（2027）- 10Gbps+ 不限流量 | 123Proxy",
    keywords: "AI大模型爬虫代理,大模型训练语料代理IP,RAG爬虫代理,10Gbps高带宽代理,多模态数据下载代理",
    description: "2027 AI 大模型预训练、多模态视频/图片语料与实时 RAG 检索代理方案：200Gbps+ 总网络底座、10Gbps+ 单项目不限流量高带宽定制池，适配 Crawl4AI、Firecrawl、yt-dlp、img2dataset。",
    h1: "AI 大模型预训练、多模态语料与 RAG 检索代理方案",
    lead: "无论是构建数十 TB 级视频/图片/代码预训练语料，还是为 AI Agent 与 RAG 管线提供稳定低延迟的实时网页抓取通道，按 GB 住宅代理都会迅速拖垮预算。123Proxy 提供从 10Gbps+ 不限流量高带宽到隧道并发的全栈 AI 数据代理底座。",
    badge: "AI / LLM 数据底座",
    heroFacts: [
      ["单项目高带宽", "10Gbps+ 不限流量，总网络能力 200Gbps+"],
      ["多模态全栈覆盖", "视频（yt-dlp）、图片（img2dataset）、代码与文本"],
      ["RAG / Agent 实时", "兼容 Crawl4AI、Firecrawl、LangChain、LlamaIndex"],
      ["企业合规交付", "支持 PoC 实测、国内对公转账与增值税发票"]
    ],
    metrics: [
      ["200Gbps+", "全球聚合代理网络总带宽能力"],
      ["10Gbps+", "单项目不限流量高带宽定制池"],
      ["≈74 TB/天", "10Gbps 70% 利用率理论日吞吐能力"],
      ["PoC 先测", "提交公开样本实测达标后再签约"]
    ],
    tableTitle: "AI 大模型四类数据管线与 123Proxy 代理匹配矩阵",
    tableIntro: "按数据模态（文本/文档、图片、视频/音频、实时 RAG 检索）精准匹配基础设施：",
    tableRows: [
      ["大规模视频、音频、字幕与元数据下载", "10TB–500TB 体积，按 GB 账单失控", "高带宽代理 IP（10Gbps+）+ YouTube API", "项目制不限流量", { label: "视频数据方案", href: "/ai-video-proxy.html" }],
      ["海量高清图片与图文对数据集（img2dataset）", "高并发长尾域名下载 + 失败补拉", "高带宽代理 IP / 隧道高并发", "项目制或并发 ¥270 起", { label: "图片数据方案", href: "/ai-image-proxy.html" }],
      ["公开代码仓库、论文 PDF 与全网文本语料", "高频持续爬取、多语种欧美/亚太源", "隧道并发（50–500 线程）或高带宽", "¥2,700/月起或项目制", { label: "文本与代码方案", href: "/ai-text-proxy.html" }],
      ["AI Agent / RAG 在线网页读取（Crawl4AI / Firecrawl）", "低延迟、偶发 JS 渲染与多国知识源", "隧道代理 + 不限量动态住宅 + 隧道住宅", "¥270/月起或 ¥3/GB 起", { label: "Crawl4AI 集成", href: "/integrations/crawl4ai-proxy/" }]
    ],
    workloadsTitle: "AI 数据工程团队落地高吞吐爬取的三大架构支柱",
    workloadsIntro: "从冷启动 PoC 到百 TB 级稳定交付的工程实践：",
    workloads: [
      { index: "01", title: "10TB 以上直接用视频/带宽测算器锁定高带宽", text: "10TB 净流量按最低 ¥3/GB（含 20% 重试）即超 ¥36,864；进入 TB 级应第一时间评估高带宽不限流量定制池，锁定固定周期总价。", meta: "量化工具：2027 每 TB 成本基准", href: "/benchmarks/cost-per-tb-2027/", linkLabel: "查看每 TB 成本基准" },
      { index: "02", title: "原生对接 Crawl4AI / Firecrawl / img2dataset / yt-dlp", text: "123Proxy 全线采用标准 HTTP(S) / SOCKS5 协议，无任何私有 SDK 绑定，可直接挂入主流开源 AI 数据工具链。", meta: "集成中心：2027 AI 框架集成", href: "/integrations/", linkLabel: "查看全部框架集成" },
      { index: "03", title: "严守公开与开源授权数据边界", text: "仅获取依法可公开访问或具备开源许可的文本、代码与媒体语料，严禁绕过付费墙、DRM、登录态或获取隐私数据。", meta: "合规准则：公开数据边界", href: "/compliance/", linkLabel: "阅读合规使用规范" }
    ],
    codeTitle: "AI 数据下载吞吐与有效落盘字节统计模板",
    codeIntro: "大模型语料任务不能只看瞬时峰值，应按“校验完整的有效落盘字节 ÷ 批次总耗时”衡量真实有效带宽：",
    codeLabel: "Python · 高吞吐公开文档批量下载与有效带宽统计",
    codeBadge: "AI Corpus Pipeline",
    code: `import concurrent.futures
import os
import time
import requests

PROXY = f"http://{os.environ['PROXY_USER']}:{os.environ['PROXY_PASS']}@proxy.123proxy.cn:36923"
URLS = ["https://quotes.toscrape.com/page/1/", "https://books.toscrape.com/"] * 10

def download(url: str) -> int:
    r = requests.get(url, proxies={"http": PROXY, "https": PROXY}, timeout=(10, 30))
    return len(r.content) if r.status_code == 200 else 0

t0 = time.perf_counter()
with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool:
    total_bytes = sum(pool.map(download, URLS))
elapsed = max(0.01, time.perf_counter() - t0)
print(f"有效落盘 {total_bytes/1024:.1f} KB | 耗时 {elapsed:.2f}s | 有效速率 {(total_bytes*8)/(elapsed*1e6):.2f} Mbps")`,
    codeNotes: [
      "大规模多模态视频下载请参考 /developers/examples/yt-dlp-proxy/（含分片重试与 429 指数退避）",
      "大规模图片数据集构建请参考 /integrations/img2dataset-proxy/",
      "TB 级以上项目可直接联系架构师申请代表性公开样本 PoC 实测"
    ],
    codeCtaHref: "/compare/video-download-proxy-cost/",
    codeCtaLabel: "打开 10TB–500TB 视频下载高带宽成本测算器",
    faqs: [
      ["10Gbps+ 高带宽代理的 PoC 测试一般怎么安排？", "向 /contact.html#solutions 提交目标公开数据类型、预计总 TB 量、完成周期与客户端工具（如 yt-dlp、img2dataset 或自研协程），技术方案专家会配置测试池并配合完成代表性样本实测。"],
      ["RAG 应用只需要按需抓取用户提交的少量网页，也要买高带宽吗？", "不需要。中小流量实时 RAG / Agent 检索用隧道代理并发线程（¥270/月起）或隧道住宅按流量（¥20 起）即可低成本上线，后续随并发增长无缝扩容。"],
      ["只想要公开 YouTube 视频的字幕、元数据与评论，有现成接口吗？", "有。可直接评估 123Proxy YouTube 爬虫 API（/ai-youtube-api.html），支持 REST/JSON、Webhook 与 S3/OSS/GCS 对象存储交付。"],
      ["AI 研发公司或实验室采购支持国内对公转账和增值税发票吗？", "完全支持，且可签署正式技术服务合同。"]
    ],
    ctaTitle: "正在筹备 TB–PB 级 AI 语料或实时 RAG 数据底座？",
    ctaText: "联系 123Proxy 技术方案专家，免费评估 10Gbps+ 高带宽架构并安排代表性样本 PoC。"
  }),

  useCaseSocial: buildUseCasePage({
    key: "social-media-public-data",
    slug: "social-media-public-data",
    name: "海外社媒公开内容与趋势洞察",
    title: "海外社媒公开内容与趋势监测代理方案（2027）| 123Proxy",
    keywords: "海外社媒公开数据代理,YouTube公开元数据代理,社媒趋势监测住宅IP,海外内容监测代理,不限量动态住宅",
    description: "2027 海外社媒公开内容与品牌舆情趋势分析代理方案：仅限依法可公开浏览的公开页与公开视频元数据，结合 8000万+ 真实住宅池、不限量动态住宅端口与 YouTube 爬虫 API。",
    h1: "海外社媒公开内容、品牌舆情与趋势洞察代理方案",
    lead: "出海品牌与市场研究团队常需追踪海外公开平台的热门话题、创作者公开资料与公开视频互动趋势。123Proxy 在严格限定“公开可访问数据、严禁绕过登录与隐私”的前提下，提供高通过率住宅代理与专有 YouTube 爬虫 API。",
    badge: "公开趋势洞察",
    heroFacts: [
      ["严格公开边界", "仅限无需登录即可公开浏览的海外内容与趋势"],
      ["住宅身份通过率", "8000万+ 全球真实住宅 IP 降低机房拦截"],
      ["视频元数据直出", "YouTube 公开元数据/字幕/评论可用专有 API"],
      ["富媒体页面省流", "不限量动态住宅 5 端口 ¥600/月起不按 GB 收费"]
    ],
    metrics: [
      ["8000万+", "全球真实住宅池适配严格风控公开页"],
      ["190+ 国", "按目标市场国家码还原本地热门趋势"],
      ["¥600/月起", "不限量动态住宅适配浏览器渲染页面"],
      ["YouTube API", "免维护解析直出 JSON 与对象存储交付"]
    ],
    tableTitle: "海外公开社媒与趋势洞察子任务产品选型",
    tableIntro: "按目标形态（公开视频元数据、公开帖文页面渲染、多国趋势监测）匹配最佳方案：",
    tableRows: [
      ["YouTube 公开视频元数据、字幕与公开评论", "免维护复杂前端变化，需稳定 JSON 交付", "YouTube 爬虫 API", "按项目配额报价", { label: "查看 YouTube API", href: "/ai-youtube-api.html" }],
      ["多国公开趋势页与公开创作者资料抓取", "强依赖本地真实住宅出口与国家视角", "隧道住宅代理（+us/+jp/+gb/+vn）", "1GB ¥20 起（低至 ¥3/GB）", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["强前端动态加载公开内容页巡检", "单页图片/JS 体积大，按流量易超支", "不限量动态住宅端口", "5 端口 ¥600/月起", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["大规模开源/公开视频与音频归档", "10TB+ 媒体文件高吞吐持续下载", "高带宽代理 IP（10Gbps+）", "项目制不限流量", { label: "查看视频方案", href: "/ai-video-proxy.html" }]
    ],
    workloadsTitle: "社媒公开数据监测合规与降本三大原则",
    workloadsIntro: "兼顾高有效抓取率与严格合规治理：",
    workloads: [
      { index: "01", title: "严守公开数据红线，剔除个人隐私字段", text: "只获取无需越权即可公开浏览的话题热度、公开视频元数据与公开互动统计，不在数据库中留存非公开个人敏感信息。", meta: "红线规范：合规使用边界", href: "/compliance/", linkLabel: "阅读合规边界说明" },
      { index: "02", title: "YouTube 场景优先对比专有 API 与自建成本", text: "如果只需公开视频的标题、字幕、统计与公开评论而无需下载整片视频流，直接用 YouTube 爬虫 API 省去大量前端逆向维护。", meta: "专有接口：YouTube 爬虫 API", href: "/ai-youtube-api.html", linkLabel: "了解 YouTube 爬虫 API" },
      { index: "03", title: "用 Playwright 拦截视频自动播放与大图", text: "若必须通过浏览器抓取公开趋势页文本，务必用 `page.route` 阻断 `media`/`image` 资源并搭配不限量动态住宅端口。", meta: "实测代码：Playwright 省流指南", href: "/benchmarks/playwright-vs-http-bandwidth-2027/", linkLabel: "查看浏览器省流代码" }
    ],
    codeTitle: "公开 RSS / 公开元数据接口住宅代理轮询模板",
    codeIntro: "优先访问目标平台提供的公开 RSS/公开 JSON/oEmbed 端点，既合规又将单次流量压缩到数十 KB：",
    codeLabel: "Python · 公开 oEmbed / 公开元数据接口抓取示例",
    codeBadge: "Public Metadata Only",
    code: `import os
from urllib.parse import quote
import requests

user = quote(f"{os.environ['PROXY_USER']}+us", safe="")
pw = quote(os.environ["PROXY_PASS"], safe="")
proxy = f"http://{user}:{pw}@residential.123proxy.cn:33000"

# 优先读取依法公开的元数据 / RSS 端点，低带宽且合规稳定
r = requests.get(
    "https://httpbin.org/json",
    proxies={"http": proxy, "https": proxy},
    timeout=(10, 25),
)
r.raise_for_status()
print("公开元数据字段数：", len(r.json()))`,
    codeNotes: [
      "严禁使用代理 IP 绕过登录认证、批量注册虚假账号、刷赞/刷评或窃取非公开隐私数据",
      "批量下载依法公开视频与字幕请参考 /developers/examples/yt-dlp-proxy/",
      "支持免费申请隧道住宅（200MB）或不限量动态住宅（5 端口 2h）实测"
    ],
    codeCtaHref: "/ai-youtube-api.html",
    codeCtaLabel: "查看 123Proxy YouTube 公开数据爬虫 API",
    faqs: [
      ["123Proxy 可以用来批量养号、刷赞或绕过社媒登录墙吗？", "绝对不可以！123Proxy 严禁一切虚假账号、刷量、垃圾交互及绕过登录/访问控制行为，仅支持依法可访问的海外公开内容与公开趋势分析。"],
      ["为什么监测海外社媒公开页经常把按 GB 流量包很快用完？", "社媒公开页包含大量自动加载的高清图片与短视频流。建议改用不限量动态住宅端口（¥600/月起），或在 Playwright 中阻断媒体资源；YouTube 元数据可直接调用 YouTube 爬虫 API。"],
      ["想同时看美国、日本和越南的公开内容趋势，怎么配置地区？", "在隧道住宅网关 residential.123proxy.cn:33000 的用户名末尾按请求附加 +us、+jp、+vn 即可，同一套餐通用 190+ 国家。"],
      ["企业品牌舆情监测项目可以由 123Proxy 协助做公开数据交付吗？", "可以，可通过 /data-scraping-service.html 了解面向合法公开数据的企业爬虫项目交付服务。"]
    ],
    ctaTitle: "以合规、高稳定的架构追踪海外公开内容与品牌趋势",
    ctaText: "申请动态免费测试或咨询 YouTube 爬虫 API 与定制代理池方案。"
  }),

  useCaseFinancial: buildUseCasePage({
    key: "financial-alternative-data",
    slug: "financial-alternative-data",
    name: "金融另类数据与企业公开信息监测",
    title: "海外金融另类数据与企业公开信息爬取代理方案（2027）| 123Proxy",
    keywords: "金融另类数据爬虫代理,海外企业公开信息监测,量化投研数据代理IP,财报公告抓取代理,独享静态IP",
    description: "面向海外投研、量化与商业情报团队的 2027 代理方案：覆盖公开财报公告、招聘热度、供应链与消费价格指数定时爬取，支持 99.99% 可用率监控、独享静态白名单与国内对公开票。",
    h1: "海外金融另类数据与企业公开信息监测代理方案",
    lead: "量化投研与商业情报依赖高准时率、可追溯且不中断的海外公开数据源（如监管公开披露、企业公开招聘趋势、公开零售价格与航运贸易索引）。123Proxy 提供公开可查的 90 天服务状态监控、高可用隧道并发与 69 国独享长效静态 IP。",
    badge: "投研另类数据",
    heroFacts: [
      ["可观测 SLA 透明", "公开 /status/ 90 天欧美亚链路可用率监控"],
      ["高频定时批处理", "隧道并发线程（5–500 线程）按时完成批次"],
      ["固定白名单对接", "69 国独享静态机房 ¥40 / 住宅 ISP ¥80 起"],
      ["机构财务合规", "支持中国大陆机构对公转账、合同与开票"]
    ],
    metrics: [
      ["99.99%", "代理网络可用性目标与公开状态页"],
      ["69 国独享", "固定静态 IP 支持合作方来源白名单"],
      ["¥270/月起", "高频公告与另类数据定时爬取起步"],
      ["7×24 受理", "企业微信与技术方案专家及时响应"]
    ],
    tableTitle: "投研与商业情报四类公开数据任务选型矩阵",
    tableIntro: "针对金融投研对数据准点率、不可中断性与合规留痕的高要求匹配产品：",
    tableRows: [
      ["全球上市公司公开披露、官网公告与公开招聘监测", "每日定时高频批处理，准点率优先", "隧道代理并发线程（混合/纯住宅池）", "5 并发 ¥270/月起", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["海外零售/消费端公开价格指数追踪", "需还原消费国真实本地价格与库存", "隧道住宅代理（+us/+gb/+de/+jp）", "1GB ¥20 起（低至 ¥3/GB）", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["海外商业数据接口固定 IP 白名单拉取", "需长期独享不变的固定来源 IP", "长效静态代理 / 长效静态住宅", "¥40/IP 或 ¥80/IP 起", { label: "查看长效静态", href: "/static-datacenter-proxy.html" }],
      ["机构专属高稳定隔离数据通道", "需独立资源隔离与定制高可用保障", "定制代理池 / 企业爬虫服务", "企业合同定制报价", { label: "查看企业服务", href: "/enterprise.html" }]
    ],
    workloadsTitle: "金融与商业情报数据管线的三项工程要求",
    workloadsIntro: "保证每日定时批次准时落库、可审计且零合规风险：",
    workloads: [
      { index: "01", title: "在调度层接入 /status/ 健康监测与告警", text: "批次启动前自动检测网关健康与小样本探活，异常时自动切换备用池或延迟调度，避免空数据污染下游因子表。", meta: "实时监控：90 天服务状态页", href: "/status/", linkLabel: "查看实时服务状态" },
      { index: "02", title: "所有抓取来源与字段做好公开合规台账", text: "明确记录每个数据源的公开可访问属性与 robots/限流礼仪，坚决排除内幕非公开信息与个人敏感数据。", meta: "合规档案：合规边界说明", href: "/compliance/", linkLabel: "阅读合规使用边界" },
      { index: "03", title: "对接海外持牌数据商 API 时用独享静态 IP", text: "将 123Proxy 分配的独享固定机房 IP（¥40/月起）登记至数据供应商来源白名单，方案内不限流量、有效期内不变。", meta: "静态选型：静态机房 vs 静态住宅", href: "/compare/static-isp-vs-datacenter-vs-residential/", linkLabel: "查看静态对比指南" }
    ],
    codeTitle: "定时批处理前的网关探活与结构化落盘示例",
    codeIntro: "在金融数据定时任务开始前先校验出口状态与 HTTP 200 载荷完整性，确保写入下游数仓的数据干净可靠：",
    codeLabel: "Python · 另类数据批处理前置探活与结构化记录",
    codeBadge: "Alt-Data Pipeline",
    code: `import datetime
import json
import os
import requests

PROXY = f"http://{os.environ['PROXY_USER']}:{os.environ['PROXY_PASS']}@proxy.123proxy.cn:36923"
proxies = {"http": PROXY, "https": PROXY}

# 1. 批次前置探活
probe = requests.get("https://httpbin.org/ip", proxies=proxies, timeout=(10, 15))
probe.raise_for_status()

# 2. 抓取公开指标页并记录可审计元数据
target = "https://httpbin.org/json"
resp = requests.get(target, proxies=proxies, timeout=(10, 25))
resp.raise_for_status()
record = {
    "fetched_at_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
    "source_url": target,
    "status": resp.status_code,
    "bytes": len(resp.content),
}
print(json.dumps(record, ensure_ascii=False))`,
    codeNotes: [
      "建议在数据落库时同时留存抓取 UTC 时间戳与源 URL，满足投研数据可追溯与审计要求",
      "批量采购 3 个月享 9 折、6/12 个月享 8 折，支持国内金融机构对公付款与增值税发票",
      "如需高隔离度专属代理池或整包公开数据交付，可对接企业服务团队"
    ],
    codeCtaHref: "/enterprise.html",
    codeCtaLabel: "了解 123Proxy 企业定制代理池与服务支持",
    faqs: [
      ["国内私募、券商或金融科技公司采购 123Proxy 可以签正式合同和对公开票吗？", "可以。123Proxy 具备粤 ICP 备主体，支持签署正式企业技术服务合同、对公银行转账与开具增值税发票，并可配合常规供应商主体核验。"],
      ["如何持续验证代理网关的历史运行稳定性？", "可直接查看公开的实时服务状态页（/status/），展示隧道、住宅、不限量网关及欧美亚链路 90 天可用率监测。"],
      ["需要把我们的固定出口 IP 提交给海外合作数据方加白名单，选哪款？", "选长效静态代理（独享固定机房 IP，¥40/月起）或长效静态住宅（¥80/月起），整个套餐有效期内出口 IP 固定不变、不限流量。"],
      ["能否先免费测试我们关注的海外公开披露源？", "可以，动态三类产品均支持免费测试。"]
    ],
    ctaTitle: "为投研另类数据管线建立稳定、透明、可开票的海外代理底座",
    ctaText: "联系 123Proxy 企业方案专家评估定制隔离池或先申请动态免费测试。"
  }),

  useCaseSecurity: buildUseCasePage({
    key: "cybersecurity-threat-intel",
    slug: "cybersecurity-threat-intel",
    name: "安全研究、暴露面监测与公开威胁情报",
    title: "企业安全研究与公开威胁情报代理方案（2027）- 合规住宅核验 | 123Proxy",
    keywords: "威胁情报爬虫代理,钓鱼网站核验代理IP,品牌仿冒监测代理,安全研究住宅IP,公开威胁情报抓取",
    description: "面向企业蓝队与合法安全研究机构的 2027 代理方案：通过海外真实住宅与隔离固定出口核验疑似仿冒钓鱼页、收集公开威胁情报源（严禁未授权扫描、攻击或入侵）。",
    h1: "企业安全研究、品牌防钓鱼与公开威胁情报代理方案",
    lead: "仿冒登录页与钓鱼网站常常屏蔽安全厂商的数据中心 IP 段，只对特定目标国家的真实家庭宽带展示钓鱼载荷。123Proxy 为企业安全团队与合法威胁情报研究提供 190+ 国住宅视角与清晰合规的隔离出口。",
    badge: "合法安全研究",
    heroFacts: [
      ["严格授权边界", "仅限公开威胁情报与自身品牌防钓鱼核验"],
      ["严禁攻击入侵", "零容忍端口扫描、漏洞利用、撞库与 DDoS"],
      ["绕开钓鱼屏蔽", "190+ 国住宅出口还原目标国仿冒落地页"],
      ["隔离取证", "配合海外沙箱与无头浏览器安全隔离取证"]
    ],
    metrics: [
      ["190+ 国", "真实当地住宅出口核验地域定向钓鱼页"],
      ["69 国静态", "独享固定出口稳定对接公开情报源 API"],
      ["零容忍滥用", "严格执行 /compliance/ 禁止攻击探测政策"],
      ["对公开票", "支持国内安全厂商企业采购与开票"]
    ],
    tableTitle: "合规安全研究与威胁情报子任务代理匹配",
    tableIntro: "严守被动/公开浏览边界，按任务特征选择代理型号：",
    tableRows: [
      ["疑似仿冒品牌钓鱼落地页多国视角核验（只读）", "钓鱼页常屏蔽机房 IP，需真实目标国住宅", "隧道住宅代理（+us/+gb/+jp/+de）", "1GB ¥20 起（低至 ¥3/GB）", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["海外公开安全公告、CVE 与开源威胁情报同步", "高频拉取公开文本/RSS/GitHub 仓库", "隧道代理并发线程 / 公开代码方案", "5 并发 ¥270/月起", { label: "公开代码方案", href: "/ai-github-proxy.html" }],
      ["沙箱浏览器隔离渲染疑似仿冒页面截图", "需在海外隔离容器中无头渲染与留证", "不限量动态住宅端口", "5 端口 ¥600/月起", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["安全平台固定出口拉取商业情报 API 白名单", "需长期独享固定来源 IP", "长效静态代理（69 国）", "1 IP ¥40/月起", { label: "查看长效静态", href: "/static-datacenter-proxy.html" }]
    ],
    workloadsTitle: "安全研究团队使用代理的三条硬性合规守则",
    workloadsIntro: "清楚区分“合法公开信息核验”与“禁止的网络攻击探测”：",
    workloads: [
      { index: "01", title: "严禁通过代理发起漏洞扫描、目录爆破或压力测试", text: "哪怕针对自有资产，也禁止在公共代理网关上运行自动化漏洞扫描器、端口扫描、暴力破解或任何攻击性载荷，避免触发上游运营商拦截与账号封停。", meta: "合规红线：可接受使用规范", href: "/compliance/", linkLabel: "阅读完整禁止清单" },
      { index: "02", title: "在隔离海外沙箱中执行只读页面取证", text: "核验疑似钓鱼域名时，在无内网权限的海外临时容器内以只读方式拉取页面 DOM 与截图，禁止提交真实凭据或执行未知二进制。", meta: "集群部署：Docker / K8s 代理指南", href: "/integrations/docker-kubernetes-crawler/", linkLabel: "查看容器化部署指南" },
      { index: "03", title: "公开威胁情报与开源安全仓走低成本并发隧道", text: "同步公开安全公告、GitHub 安全顾问库与开源规则集时，用隧道代理或公开代码方案即可低延迟稳定运行。", meta: "代码方案：公开代码数据方案", href: "/ai-github-proxy.html", linkLabel: "查看公开代码方案" }
    ],
    codeTitle: "只读方式核验疑似仿冒域名的安全超时封装",
    codeIntro: "严格限制重定向次数、响应体最大字节数与连接/读取超时，防止遭遇恶意 tarpit 拖死连接：",
    codeLabel: "Python · 受限大小与只读超时的安全落地页核验",
    codeBadge: "Read-Only Triage",
    code: `import os
from urllib.parse import quote
import requests

MAX_BYTES = 512 * 1024  # 限制最大读取 512KB，防止恶意大响应体拖死沙箱

def safe_inspect_public_url(url: str, country: str = "us") -> dict:
    user = quote(f"{os.environ['PROXY_USER']}+{country.lower()}", safe="")
    pw = quote(os.environ["PROXY_PASS"], safe="")
    proxy = f"http://{user}:{pw}@residential.123proxy.cn:33000"
    with requests.get(url, proxies={"http": proxy, "https": proxy}, timeout=(8, 15), stream=True) as r:
        chunk = r.raw.read(MAX_BYTES, decode_content=True)
        return {"status": r.status_code, "final_url": r.url, "sample_bytes": len(chunk)}

print(safe_inspect_public_url("https://httpbin.org/html", "us"))`,
    codeNotes: [
      "始终启用流式读取与最大字节上限，保护安全分析沙箱不被畸形大包耗尽内存",
      "再次重申：严禁通过 123Proxy 执行端口扫描、目录爆破、SQL 注入探测、撞库或 DDoS",
      "企业安全部门如需评估合规场景与对公采购，可提前对接技术方案专家"
    ],
    codeCtaHref: "/compliance/",
    codeCtaLabel: "完整核对 123Proxy 合规边界与禁止清单",
    faqs: [
      ["可以用 123Proxy 给公司自己的海外网站做外网渗透测试或自动化漏洞扫描吗？", "不可以。依据平台合规与上游网络风控策略，所有代理产品均禁止执行端口扫描、漏洞探测、爆破与渗透测试等攻击性流量，即使目标属于贵司资产亦不在允许范围内。"],
      ["哪些安全研究场景是明确允许的？", "明确允许：同步海外公开 CVE/安全公告/开源威胁情报、只读核验针对自身品牌的公开仿冒域名落地页展示、核验海外业务站点在不同国家的公开可访问性与证书配置。"],
      ["核验地域定向钓鱼页面时为什么必须用住宅代理？", "许多钓鱼站点会拦截常见云机房 ASN 并跳转至无关正常网页；使用目标受众国家的真实住宅 IP（+us/+jp/+gb 等）才能只读确认真实页面内容以便发起合规举报下线。"],
      ["国内安全厂商采购支持对公转账与开具增值税发票吗？", "支持。"]
    ],
    ctaTitle: "为品牌防伪与公开威胁情报建立清晰合规的海外视角",
    ctaText: "对接 123Proxy 技术方案专家确认安全研究合规边界，并申请动态免费测试。"
  }),

  useCaseBrowserQa: buildUseCasePage({
    key: "browser-automation-qa",
    slug: "browser-automation-qa",
    name: "Playwright / Selenium 跨地区自动化测试与 UI 巡检",
    title: "Playwright / Selenium 跨地区自动化测试与 UI 巡检代理方案（2027）| 123Proxy",
    keywords: "Playwright代理IP,Selenium跨地区测试代理,海外UI巡检代理,不限量动态住宅代理,浏览器自动化代理",
    description: "2027 跨地区 Web 应用自动化测试与 UI 巡检代理方案：Playwright / Selenium / Puppeteer 接入 123Proxy 不限量动态住宅（每端口不限并发与流量，5 端口 ¥600/月起）或 69 国独享静态住宅。",
    h1: "Playwright / Selenium 跨地区自动化测试与 UI 巡检代理方案",
    lead: "出海 SaaS、跨境独立站与多语言 Web 应用上线前，需要从全球多国真实用户网络视角回归测试币种切换、CDN 路由、本地支付展示与页面加载耗时。123Proxy 提供不限量动态住宅端口与 69 国独享静态住宅，彻底告别浏览器按 GB 烧钱烦恼。",
    badge: "跨区自动化 QA",
    heroFacts: [
      ["每端口不限并发", "完美消化浏览器单页 10–20 个并行子请求"],
      ["不按累计 GB 收费", "全资源加载/截图/录屏预算完全封顶"],
      ["69 国固定测试点", "独享静态住宅 ¥80/月起充当长期 QA 拨测点"],
      ["开箱代码案例", "内置 Playwright、Selenium 4 与 Puppeteer 完整示例"]
    ],
    metrics: [
      ["¥600/月起", "不限量动态住宅 5 端口（不限流量与并发）"],
      ["¥80/IP 起", "69 国独享静态住宅充当稳定 QA 节点"],
      ["10–20 线程", "单浏览器页并发在端口模式下零额外计费"],
      ["190+ 国", "按需抽测全球长尾国家本地化页面"]
    ],
    tableTitle: "Web 自动化测试与跨区 UI 巡检代理选型对照",
    tableIntro: "按测试频率（CI/CD 持续回归 vs 固定多国拨测点 vs 偶发多国抽查）匹配最省钱方案：",
    tableRows: [
      ["CI/CD 高频 Playwright / Selenium 回归测试集群", "单页 1–4MB 资源 + 10–20 并发子请求", "不限量动态住宅（5–500 端口）", "5 端口 ¥600/月起", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["固定国家长期定时拨测与告警基准节点", "要求固定同一海外住宅/机房 IP 对比延迟", "长效静态住宅 / 长效静态代理", "¥80/IP 或 ¥40/IP 起", { label: "查看静态住宅", href: "/static-residential-proxy.html" }],
      ["版本发布前 20+ 国家/地区一次性本地化抽查", "覆盖国家多、单次总流量仅数 GB", "隧道住宅代理（按流量 190+ 国）", "1GB ¥20 起", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["跨区 API 接口可用性与响应耗时拨测", "纯 HTTP 轻量探测，高频定时执行", "隧道代理并发线程", "5 并发 ¥270/月起", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }]
    ],
    workloadsTitle: "自动化测试团队接入代理的三条实用建议",
    workloadsIntro: "让海外 UI 巡检更稳定、低成本且易于集成进 CI 流水线：",
    workloads: [
      { index: "01", title: "为 Playwright 回归集群配不限量端口，不为图片/JS 付费", text: "UI 巡检必须加载完整图片、字体与 CSS 才能校验布局与截图，切不限量动态住宅（¥600/月起）可比按 GB 住宅省 70% 以上。", meta: "实测对比：Playwright vs HTTP 基准", href: "/benchmarks/playwright-vs-http-bandwidth-2027/", linkLabel: "阅读浏览器带宽基准" },
      { index: "02", title: "将代理配置注入环境变量，一套用例跑遍全球站点", text: "CI 流水线通过矩阵变量传入目标国家码（+us/+gb/+jp/+de/+sg），同一套 Playwright 用例自动验证五国页面文案与币种。", meta: "完整案例：Playwright 代理接入", href: "/developers/examples/playwright-proxy/", linkLabel: "查看 Playwright 案例" },
      { index: "03", title: "Selenium 4 带账密认证请使用现成扩展模板", text: "Chrome 原生命令行不支持直接传 HTTP 代理密码，可直接复用 123Proxy 提供的 Selenium 4 扩展认证完整代码。", meta: "完整案例：Selenium 4 代理接入", href: "/developers/examples/selenium-proxy/", linkLabel: "查看 Selenium 4 案例" }
    ],
    codeTitle: "Playwright 跨地区 UI 巡检与关键元素断言模板",
    codeIntro: "在浏览器启动参数中传入不限量动态住宅或隧道住宅网关，自动验证不同海外国家页面展示与加载耗时：",
    codeLabel: "Python Playwright · 跨地区 UI 巡检与截图留存",
    codeBadge: "Cross-Region QA",
    code: `import os
import time
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(
        headless=True,
        proxy={
            "server": "http://unlimit.residential.123proxy.cn:10253",
            "username": os.environ["PROXY_USER"],
            "password": os.environ["PROXY_PASS"],
        },
    )
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    t0 = time.perf_counter()
    resp = page.goto("https://quotes.toscrape.com/js/", wait_until="networkidle", timeout=30000)
    print(f"HTTP {resp.status} | 渲染耗时 {(time.perf_counter()-t0):.2f}s | Title: {page.title()}")
    browser.close()`,
    codeNotes: [
      "不限量动态住宅单端口支持 3–30 分钟固定出口与无限并发，适合长时间 UI 回归流水线",
      "若需在同一条 CI 流水线里逐个切换美/日/英/德 4 个国家抽测，请改用隧道住宅网关（residential.123proxy.cn:33000）+ 国家码",
      "支持 5 端口 2 小时免费测试，直接跑通现有 Playwright 测试套件"
    ],
    codeCtaHref: "/tools/concurrency-port-calculator/",
    codeCtaLabel: "测算你的浏览器测试集群需要多少端口",
    faqs: [
      ["为什么 QA 测试团队用 Playwright 跑几百条用例就把按流量代理烧光了？", "现代 Web 应用完整加载单页平均 2–4MB，叠加视频/高清图与 CI 每次提交自动触发，每月轻松消耗数百 GB。改用不限量动态住宅端口（¥600/月起）即可封顶成本。"],
      ["Selenium 4 和 Puppeteer 都支持接入 123Proxy 吗？", "全部支持。开发者中心已提供 Playwright、Selenium 4 与 Puppeteer 三个完整可运行代码案例。"],
      ["如果想给美、英、日三个海外主市场各放一个永远不变的 QA 拨测 IP，怎么买？", "买 3 个长效静态住宅（¥80/IP × 3）或长效静态代理（3 IP 档 ¥112/月），在控制台分别提取美、英、日固定 IP 即可，方案内不限流量。"],
      ["支持先免费测试 CI/CD 自动化脚本吗？", "支持。不限量动态住宅提供 5 端口 2 小时免费测试，隧道住宅提供 200MB 免费测试。"]
    ],
    ctaTitle: "告别高额按 GB 账单，搭建全球多地区自动化 UI 巡检",
    ctaText: "申请不限量动态住宅 5 端口 2 小时免费测试，立即在你的 Playwright / Selenium 套件中实测。"
  }),

  useCaseAcademic: buildUseCasePage({
    key: "academic-open-research",
    slug: "academic-open-research",
    name: "高校科研、多语种语料与开源归档",
    title: "高校科研与开源语料爬取代理方案（2027）- 支持对公转账与开票 | 123Proxy",
    keywords: "高校科研爬虫代理,学术语料库代理IP,科研报销可开票代理,开源代码下载代理,海外文献爬取代理",
    description: "面向中国大陆高校实验室、科研院所与多语种 NLP/多模态课题组的 2027 海外代理方案：支持小额 1GB ¥20 起步、10Gbps+ 语料高带宽，以及规范的对公转账、合同签署与增值税发票报销。",
    h1: "高校科研、多语种语料与开源软件归档代理方案",
    lead: "高校实验室与科研课题组在构建多语种开放语料、社会计算公开数据与多模态学术数据集时，既需要稳定高吞吐的海外代理基础设施，更需要合规透明的人民币报价、对公付款与增值税发票报销。123Proxy 为国内科研团队打通工程与财务全流程。",
    badge: "科研 & 对公开票",
    heroFacts: [
      ["课题经费报销友好", "支持国内高校/院所对公转账与增值税发票"],
      ["零门槛验证起步", "隧道住宅 1GB ¥20 起 · 隧道并发 ¥270/月起"],
      ["大型数据集加速", "高带宽代理 IP（10Gbps+）适配 img2dataset / yt-dlp"],
      ["透明公开价目", "/pricing.html 与 /catalog.json 便于预算审批"]
    ],
    metrics: [
      ["¥20 起步", "小规模课题实验零门槛按量启动"],
      ["对公开票", "提供正规技术服务合同与增值税发票"],
      ["10Gbps+", "多模态开源学术数据集高速拉取能力"],
      ["10 个案例", "Python / Scrapy / yt-dlp 研究生上手即用"]
    ],
    tableTitle: "常见科研课题数据获取场景与 123Proxy 代理匹配",
    tableIntro: "从轻量探索实验到多模态大规模语料库建设，均可按课题预算分阶段选型：",
    tableRows: [
      ["社会计算/经济学多国公开网页抽样调研", "多国定点抽样、总流量几十至数百 GB", "隧道住宅代理（190+ 国）", "1GB ¥20 起（100GB ¥800）", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["NLP 多语种开放新闻/论坛/百科持续爬取", "长期高频 HTTP 爬取、追求单 TB 低成本", "隧道代理并发线程（不限流量）", "5 并发 ¥270/月起", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["多模态视频/图像公开学术数据集拉取", "动辄数 TB 至数十 TB，按 GB 经费吃不消", "高带宽代理 IP（10Gbps+）", "项目制不限流量报价", { label: "查看 AI 数据方案", href: "/ai-data.html" }],
      ["GitHub 开源软件生态与代码语料归档", "大批量 git clone 与公开 API 同步", "公开代码数据方案 / 隧道并发", "¥270/月起或项目制", { label: "查看代码方案", href: "/ai-github-proxy.html" }]
    ],
    workloadsTitle: "高校与科研团队采购落地的三项便利支持",
    workloadsIntro: "解决课题组在技术落地与财务报销两端的实际痛点：",
    workloads: [
      { index: "01", title: "明码标价与标准合同，便于经费立项与比价", text: "官网静态 44 档人民币表与 /catalog.json 公开可查，可直接作为课题预算比价附件，并由企业微信客服协助签署标准技术服务合同与开票。", meta: "主体与资质：关于 123Proxy", href: "/about/", linkLabel: "查看主体与对公说明" },
      { index: "02", title: "研究生友好：10 个完整可运行案例 + 在线工具", text: "内置 Python、Scrapy、Playwright、yt-dlp、img2dataset 等完整代码与在线成本/鉴权工具，减少环境联调折腾。", meta: "框架集成：img2dataset 与 Crawl4AI", href: "/integrations/img2dataset-proxy/", linkLabel: "查看 img2dataset 教程" },
      { index: "03", title: "遵循学术伦理与公开数据礼仪", text: "所有科研抓取须在海外合规算力/云节点执行，严格遵守开源许可、目标站点速率礼仪与受试者隐私保护规范。", meta: "规范准则：合规使用边界", href: "/compliance/", linkLabel: "查看合规使用边界" }
    ],
    codeTitle: "科研公开数据礼貌限速与断点续传记录模板",
    codeIntro: "科研实验强调可复现性——采用限速抓取并按 JSONL 记录每条已下载公开样本的哈希与状态，方便中断续跑与论文附录说明：",
    codeLabel: "Python · 科研公开语料可复现抓取与 SHA-256 校验",
    codeBadge: "Reproducible Research",
    code: `import hashlib
import json
import os
import time
import requests

PROXY = f"http://{os.environ['PROXY_USER']}:{os.environ['PROXY_PASS']}@proxy.123proxy.cn:36923"
proxies = {"http": PROXY, "https": PROXY}

for url in ["https://quotes.toscrape.com/page/1/", "https://books.toscrape.com/"]:
    r = requests.get(url, proxies=proxies, timeout=(10, 25))
    if r.status_code == 200:
        digest = hashlib.sha256(r.content).hexdigest()[:16]
        print(json.dumps({"url": url, "bytes": len(r.content), "sha256_prefix": digest}, ensure_ascii=False))
    time.sleep(0.5)  # 礼貌限速，降低对公开学术源站压力`,
    codeNotes: [
      "高校/科研实验室请同样在海外云主机运行抓取程序，不可在境内校园网直连作为翻墙工具",
      "支持先申请动态代理免费测试跑通小样本实验，再按课题周期走对公采购与开票",
      "大体积公开图像/视频学术数据集（如 LAION/开源视频索引）可联系评估高带宽项目"
    ],
    codeCtaHref: "/about/",
    codeCtaLabel: "查看 123Proxy 企业主体、备案与开票说明",
    faqs: [
      ["高校财务要求先签合同、公对公打款并开具增值税专用/普通发票，123Proxy 支持吗？", "支持。请联系 /contact.html#service 客户服务企业微信或发送采购需求至 sales@123proxy.cn，提供开票抬头与预算周期即可协助办理。"],
      ["课题只有几千元人民币预算，能买哪些套餐？", "非常充裕。例如隧道代理 5 并发线程不限流量仅 ¥270/月（6 个月 8 折仅 ¥1,296），隧道住宅 100GB 仅 ¥800，足以支撑绝大多数中小型学术语料课题。"],
      ["实验室学生可以在国内校园网电脑上直接用 123Proxy 代理上外网查论文吗？", "不可以！123Proxy 仅提供海外公开数据爬虫代理基础设施，严禁用于个人翻墙或 VPN；所有抓取脚本须部署在海外云服务器上运行。"],
      ["可以先免费测试再向导师/财务申请预算吗？", "完全可以，隧道代理、隧道住宅与不限量动态住宅均支持免费测试。"]
    ],
    ctaTitle: "需要为高校课题组出具正式报价单、对公合同或免费测试？",
    ctaText: "联系 123Proxy 客服专员或技术方案专家，快速完成科研样本实测与合规采购流程。"
  })
};

export const phase3UseCaseOrder = [
  "useCaseHub",
  "useCaseEcommerce",
  "useCaseSerp",
  "useCaseAdVerification",
  "useCaseTravel",
  "useCaseAiLlm",
  "useCaseSocial",
  "useCaseFinancial",
  "useCaseSecurity",
  "useCaseBrowserQa",
  "useCaseAcademic"
];

export const phase3UseCaseLinks = [
  { href: "/use-cases/", title: "2027 十大业务场景方案中心", desc: "电商比价、SERP、AI 语料、金融、安全与高校科研代理落地索引" },
  { href: "/use-cases/ecommerce-price-monitoring/", title: "跨境电商价格监测", desc: "多国住宅定向还原本地币种、库存与公开评价" },
  { href: "/use-cases/serp-seo-rank-tracking/", title: "SERP 与 SEO/GEO 监测", desc: "190+ 国本地搜索结果追踪与自建成本优化" },
  { href: "/use-cases/ad-verification-brand-protection/", title: "广告落地页核验与品牌保护", desc: "真实住宅视角复现跳转链路与仿冒监测" },
  { href: "/use-cases/travel-fare-aggregation/", title: "机票酒店差旅票价聚合", desc: "多销售点（POS）短会话查询与高频航线刷新" },
  { href: "/use-cases/ai-llm-training-data/", title: "大模型与 RAG 公开语料", desc: "10Gbps+ 不限流量高带宽与多模态数据管线" },
  { href: "/use-cases/social-media-public-data/", title: "社媒公开内容与趋势洞察", desc: "合规公开趋势监测、不限量端口与 YouTube API" },
  { href: "/use-cases/financial-alternative-data/", title: "金融另类与企业公开监测", desc: "99.99% 公开状态监控、定时批处理与静态白名单" },
  { href: "/use-cases/cybersecurity-threat-intel/", title: "安全研究与公开威胁情报", desc: "合法授权只读钓鱼页核验与公开安全情报同步" },
  { href: "/use-cases/browser-automation-qa/", title: "Playwright/Selenium 跨区 QA", desc: "不限量动态住宅端口消除浏览器按 GB 流量焦虑" },
  { href: "/use-cases/academic-open-research/", title: "高校科研与开源语料归档", desc: "支持国内高校/院所对公转账、合同与增值税发票" }
];
