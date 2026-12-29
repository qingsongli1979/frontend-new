const registerUrl = "https://console.123proxy.cn/register.html";

const migrationPythonCode = (competitorName) => `import os
import requests

# 从 ${competitorName} 平滑迁移至 123Proxy：仅需替换固定代理网关与环境变量凭据
# 1) 高频 HTTP 不限流量代码爬虫：proxy.123proxy.cn:36923
# 2) 190+ 国家精准动态住宅（按流量低至 ¥3/GB）：residential.123proxy.cn:33000
gateway = os.getenv("PROXY_GATEWAY", "proxy.123proxy.cn:36923")
proxy_user = os.environ["PROXY_USER"]  # 住宅定向示例: user-sess_a8F3kP9xQ2mL_15+us
proxy_pass = os.environ["PROXY_PASS"]
proxy_url = f"http://{proxy_user}:{proxy_pass}@{gateway}"

resp = requests.get(
    "https://httpbin.org/ip",
    proxies={"http": proxy_url, "https": proxy_url},
    timeout=(15, 30),
)
resp.raise_for_status()
print("123Proxy 连通正常，当前出口：", resp.json())`;

function buildCompetitorComparison({
  key,
  slug,
  competitor,
  competitorEn,
  tagline,
  keywords,
  description,
  lead,
  heroFacts,
  metrics,
  tableIntro,
  tableRows,
  whenChoose123,
  whenChooseCompetitor,
  migrationGuide,
  faqs
}) {
  return {
    key: `compare-${key}`,
    kind: "compare",
    output: `compare/${slug}/index.html`,
    route: `/compare/${slug}/`,
    breadcrumbParent: { name: "选型与对比", href: "/compare/" },
    name: `123Proxy vs ${competitor}`,
    serviceType: `123Proxy 与 ${competitor} 海外代理 IP 客观对比`,
    title: `123Proxy vs ${competitor}（2027 对比）- 价格、不限流量与对公开票 | 123Proxy`,
    keywords,
    description,
    h1: `123Proxy vs ${competitor}（2027）：${tagline}`,
    lead,
    primaryCta: { label: "申请 123Proxy 免费测试", href: registerUrl, external: true, icon: "flask-conical" },
    secondaryCta: { label: "查看 44 档人民币公开价", href: "/pricing.html#published-tiers", external: false, icon: "tag" },
    points: [
      "基于公开规格与人民币实付口径",
      "区分高并发不限流量与按 GB 场景",
      "明示国内对公付款与增值税开票差异",
      "附标准协议零改动迁移验证代码"
    ],
    panelTitle: `123Proxy vs ${competitor} 核心结论`,
    panelBadge: "2027 选型对比",
    heroFacts,
    metrics,
    navLinks: [
      ["#comparison", "全维度参数对比"],
      ["#scenarios", "各自适用场景"],
      ["#code", "快速切换验证"],
      ["#faq", "选型常见问题"],
      ["#related", "更多对比与工具"]
    ],
    tableTitle: `123Proxy 与 ${competitor} 核心参数与商务支持对照（2027）`,
    tableIntro,
    tableHeaders: ["对比维度", "123Proxy", competitor, "工程选型说明"],
    tableRows,
    tableNote: `说明：${competitor}（${competitorEn}）公开定价、套餐条款与地区库存可能随其官网更新，本表基于公开产品资料整理，最终采购请以各方实时报价与实测连通率为准。123Proxy 仅服务海外公开数据爬取与合法业务，不支持 VPN 或翻墙。`,
    workloadsTitle: `什么时候选 123Proxy，什么时候更适合 ${competitor}？`,
    workloadsIntro: "不存在适配所有任务的唯一代理商。结合你的预算币种、流量规模、并发模型与企业财务要求对号入座：",
    workloads: [
      {
        index: "01",
        title: "优先选择 123Proxy 的典型团队",
        text: whenChoose123,
        meta: "123Proxy 优势：CNY 透明计价 · 不限流量高带宽 · 对公开票",
        href: "/pricing.html#published-tiers",
        linkLabel: "查看 123Proxy 公开月付档位"
      },
      {
        index: "02",
        title: `更适合评估 ${competitor} 的典型场景`,
        text: whenChooseCompetitor,
        meta: `客观边界：结合 ${competitor} 特色能力综合权衡`,
        href: "/tools/bandwidth-cost-calculator/",
        linkLabel: "用在线成本计算器测算月费"
      },
      {
        index: "03",
        title: `从 ${competitor} 并行对照测试的落地步骤`,
        text: migrationGuide,
        meta: "建议：用相同公开 URL 样本并行跑 2 小时 A/B 对比",
        href: "/developers/getting-started/",
        linkLabel: "查看 5 分钟快速接入文档"
      }
    ],
    codeTitle: `不改业务爬虫代码，3 分钟并行接入 123Proxy 对照测试`,
    codeIntro: `123Proxy 与 ${competitor} 均兼容标准 HTTP(S) / SOCKS5 代理协议。只需通过环境变量切换代理网关即可在同一批目标 URL 上实测成功率、延迟与单位成本。`,
    codeLabel: `Python requests · 从 ${competitor} 并行测试 123Proxy`,
    codeBadge: "Zero-Rewrite Migration",
    code: migrationPythonCode(competitor),
    codeNotes: [
      "三类动态代理（隧道代理、隧道住宅、不限量动态住宅）均可先申请免费测试再决定扩容",
      "批量采购 3 个月享 9 折、6 个月或 12 个月享 8 折，且支持中国大陆企业对公转账与增值税发票",
      "TB 级音视频、图片或 AI 语料任务可直接申请 10Gbps+ 高带宽 PoC 测试"
    ],
    codeCtaHref: "/tools/proxy-auth-builder/",
    codeCtaLabel: "打开在线鉴权 URL 与代码生成器",
    faqIntro: `针对从 ${competitor} 评估或切换至 123Proxy 时最常见的计费、协议与合规问题进行核对。`,
    faqs,
    relatedTitle: "更多 2027 品牌对比、基准研究与在线工具",
    relatedIntro: "结合成本基准报告与在线计算器，量化对比不同代理架构的实际月费。",
    ctaTitle: `带你的 ${competitor} 当前用量，测算 123Proxy 月度节省空间`,
    ctaText: "提供目标站点类型、月流量或并发需求，可申请动态免费测试或 10Gbps+ 高带宽项目 PoC，并支持国内对公付款与开票。"
  };
}

export const comparePhase2Pages = {
  compareHub: {
    key: "compare-hub",
    kind: "collection",
    output: "compare/index.html",
    route: "/compare/",
    breadcrumbParent: null,
    name: "代理选型与对比中心",
    serviceType: "2027 海外代理 IP 品牌与架构选型对比中心",
    title: "2027 海外代理 IP 对比与选型中心 - 竞品测评、不限流量与静态 ISP 对比 | 123Proxy",
    keywords: "海外代理IP对比,代理IP哪家好,123Proxy对比BrightData,不限流量代理对比,住宅代理对比,2027代理IP选型",
    description: "汇集 16 篇 2027 海外代理 IP 客观对比与选型指南：123Proxy 对比 Bright Data、Oxylabs、Decodo、IPRoyal、SOAX、NetNut、Webshare、IPIDEA、922Proxy、快代理，以及不限流量、静态 ISP、抓取 API 与视频高带宽成本拆解。",
    h1: "2027 海外代理 IP 选型与品牌对比中心",
    lead: "围绕人民币真实成本、不限流量吞吐、10Gbps+ AI 高带宽能力、69 国长效静态与国内企业对公开票，系统对比主流海外代理服务商与核心代理架构，帮助研发与采购团队做出可验证的选型决策。",
    primaryCta: { label: "打开代理成本计算器", href: "/tools/bandwidth-cost-calculator/", external: false, icon: "calculator" },
    secondaryCta: { label: "查看 44 档人民币公开价", href: "/pricing.html#published-tiers", external: false, icon: "tag" },
    points: [
      "10 篇主流竞品客观对照",
      "6 篇架构与计费深度拆解",
      "全部基于 123Proxy 公开 CNY 价格",
      "联动 2027 成本基准与在线计算器"
    ],
    panelTitle: "2027 选型决策速查",
    panelBadge: "16 篇对比指南",
    heroFacts: [
      ["高频 HTTP 不限流量", "隧道代理 5 并发 ¥270/月起"],
      ["精准 190+ 国住宅", "隧道住宅 1GB ¥20 起（低至 ¥3/GB）"],
      ["浏览器不限并发", "不限量动态住宅 5 端口 ¥600/月起"],
      ["AI TB 级大文件下载", "高带宽代理 IP 10Gbps+ 不限流量"]
    ],
    metrics: [
      ["10 篇", "国内外主流代理商客观对比"],
      ["6 篇", "计费口径与代理类型深度指南"],
      ["44 档", "同步公开人民币月付参考价"],
      ["100% 透明", "明示各自优势与适用边界"]
    ],
    navLinks: [
      ["#comparison", "全量对比目录"],
      ["#scenarios", "三大核心选型维度"],
      ["#code", "统一基准验证脚本"],
      ["#faq", "选型常见疑问"],
      ["#related", "基准报告与工具"]
    ],
    tableTitle: "123Proxy 2027 选型与竞品对比全量索引（共 16 篇）",
    tableIntro: "按你的当前评估方向直接进入对应对比页；所有页面均保留统一的测试口径、公开起步价与适用边界说明。",
    tableHeaders: ["对比专题", "类别", "核心关注点", "适合读者", "阅读入口"],
    tableRows: [
      ["123Proxy vs Bright Data（亮数据）", "海外头部竞品", "CNY 对公开票、不限流量成本 vs 全家桶企业套件", "从 Bright Data 降本或需国内开票的团队", { label: "查看对比", href: "/compare/123proxy-vs-bright-data/" }],
      ["123Proxy vs Oxylabs", "海外头部竞品", "中文技术支持、并发/高带宽方案 vs 欧美企业合约", "大规模网页爬取与 AI 语料团队", { label: "查看对比", href: "/compare/123proxy-vs-oxylabs/" }],
      ["123Proxy vs Decodo（原 Smartproxy）", "成长型竞品", "按线程不限流量与大流量 ¥3/GB vs 中小流量住宅套餐", "从 Decodo 扩展到高频爬虫的团队", { label: "查看对比", href: "/compare/123proxy-vs-decodo/" }],
      ["123Proxy vs IPRoyal", "性价比竞品", "并发隧道、69 国长效静态与高带宽 vs 永不过期小流量", "在按量住宅与不限流量之间权衡的开发者", { label: "查看对比", href: "/compare/123proxy-vs-iproyal/" }],
      ["123Proxy vs SOAX", "精细定向竞品", "10Gbps+ 不限流量吞吐 vs 城市/ASN 精细住宅过滤", "对比大吞吐成本与细粒度定位的团队", { label: "查看对比", href: "/compare/123proxy-vs-soax/" }],
      ["123Proxy vs NetNut", "ISP 架构竞品", "透明自助价与 5 并发起步 vs 较高起订量的 ISP 网络", "评估静态住宅 ISP 与动态住宅带宽的团队", { label: "查看对比", href: "/compare/123proxy-vs-netnut/" }],
      ["123Proxy vs Webshare", "自助机房竞品", "8000万+ 住宅池与 10Gbps+ AI 带宽 vs 低价共享机房", "从廉价机房 IP 升级高成功率的团队", { label: "查看对比", href: "/compare/123proxy-vs-webshare/" }],
      ["123Proxy vs IPIDEA", "中文出海竞品", "公开透明 44 档定价、隧道并发与 10Gbps+ 高带宽", "国内跨境电商与 AI 数据研发团队", { label: "查看对比", href: "/compare/123proxy-vs-ipidea/" }],
      ["123Proxy vs 922 S5 Proxy", "中文出海竞品", "服务端固定网关/全协议代码爬虫 vs 桌面端单 IP 提取", "从客户端提取转向工程化代码爬虫的团队", { label: "查看对比", href: "/compare/123proxy-vs-922proxy/" }],
      ["123Proxy vs 快代理（海外业务）", "国内厂商对比", "纯海外 200Gbps+ 网络、高带宽与住宅池 vs 国内+海外综合", "明确聚焦海外公开数据爬取的企业团队", { label: "查看对比", href: "/compare/123proxy-vs-kuaidaili/" }],
      ["网页抓取 API vs 自建代理爬虫（2027）", "架构决策", "单请求托管 API 与自建不限流量代理的成本拐点", "百万级以上请求团队的技术负责人", { label: "查看对比", href: "/compare/scraping-api-vs-proxy/" }],
      ["长效静态住宅 ISP vs 静态机房 vs 动态住宅", "产品架构", "¥40 机房静态、¥80 静态住宅 ISP 与 ¥3/GB 动态住宅", "需长期固定 IP 或白名单的业务团队", { label: "查看对比", href: "/compare/static-isp-vs-datacenter-vs-residential/" }],
      ["2027 不限流量海外代理 IP 选型指南", "年度榜单", "按并发线程、按端口不限量与 10Gbps+ 高带宽横向拆解", "月消耗 500GB 以上的大流量爬虫团队", { label: "查看对比", href: "/compare/best-unlimited-proxy-2027/" }],
      ["不限流量代理 vs 按流量代理选型", "计费模型", "四种计费口径换算公式与 HTTP/浏览器/视频推荐", "首次规划爬虫代理预算的工程师", { label: "查看对比", href: "/compare/unlimited-vs-traffic-proxy/" }],
      ["隧道代理 vs 动态住宅 vs 长效静态对比", "产品矩阵", "123Proxy 五类标准产品全维度规格边界对照", "已确定选 123Proxy 需精准挑型号的用户", { label: "查看对比", href: "/compare/tunnel-vs-residential-vs-static/" }],
      ["视频下载高带宽 vs 按流量成本测算", "AI 视频专题", "内置在线测算器，对比 10TB–500TB 视频代理总花费", "AI 多模态视频语料下载团队", { label: "查看测算", href: "/compare/video-download-proxy-cost/" }]
    ],
    tableNote: "所有对比均以 123Proxy 公开人民币价格目录（/catalog.json）为基准，同时保留竞品公开优势说明，便于团队客观比选。",
    workloadsTitle: "评估海外代理服务商必看的三个工程与商务维度",
    workloadsIntro: "仅看“最低每 GB 报价”往往会踩入隐藏限速、重试放大或企业报销障碍，建议从以下三点同步校验：",
    workloads: [
      { index: "01", title: "有效吞吐成本而非标称单价", text: "高拦截率会带来 2–3 倍重传流量。用相同 1,000 个公开 URL 对比“每万条有效落盘数据的实际人民币成本”，再看是否应切换并发线程或高带宽不限流量。", meta: "量化参考：2027 每 TB 成本基准报告", href: "/benchmarks/cost-per-tb-2027/", linkLabel: "阅读每 TB 成本基准" },
      { index: "02", title: "计费口径与抓取引擎的匹配度", text: "Scrapy/requests 代码爬虫适合隧道并发线程；Playwright/Selenium 单页并发 10–20 请求更适合不限量住宅端口；TB 级媒体下载直接走 10Gbps+ 高带宽代理。", meta: "在线测算：并发与端口换算器", href: "/tools/concurrency-port-calculator/", linkLabel: "打开并发与端口换算器" },
      { index: "03", title: "国内企业对公采购与中文技术响应", text: "海外美元卡扣款在报销、汇率波动与发票入账上成本高。123Proxy 支持人民币透明计价、对公银行转账、增值税发票及微信/企业微信 7×24 工程师对接。", meta: "实体与财务：关于 123Proxy", href: "/about/", linkLabel: "查看主体与对公开票说明" }
    ],
    codeTitle: "用同一段基准测试脚本公平对比任意两家代理商",
    codeIntro: "将两家服务商的 HTTP 代理地址注入环境变量，对同一组公开页面测算有效成功率、P95 响应延迟与实际传输字节。",
    codeLabel: "Python · 多服务商代理 A/B 基准对比脚本",
    codeBadge: "Fair Benchmark Harness",
    code: `import os
import statistics
import time
import requests

def probe_provider(name: str, proxy_url: str, urls: list[str]) -> None:
    latencies, ok, total_bytes = [], 0, 0
    proxies = {"http": proxy_url, "https": proxy_url}
    for url in urls:
        t0 = time.perf_counter()
        try:
            r = requests.get(url, proxies=proxies, timeout=(10, 25))
            if r.status_code == 200:
                ok += 1
                total_bytes += len(r.content)
                latencies.append((time.perf_counter() - t0) * 1000)
        except requests.RequestException:
            pass
    p95 = sorted(latencies)[int(len(latencies) * 0.95)] if latencies else 0
    print(f"[{name}] 成功率 {ok}/{len(urls)} | P95 {p95:.0f}ms | 有效下载 {total_bytes/1024:.1f}KB")

sample_urls = ["https://quotes.toscrape.com/page/1/", "https://books.toscrape.com/"]
probe_provider("123Proxy", os.environ["PROXY_123"], sample_urls)
probe_provider("CandidateB", os.environ["PROXY_OTHER"], sample_urls)`,
    codeNotes: [
      "对比两家代理商时，务必保持相同的超时参数、请求头与目标 URL 样本，并剔除缓存干扰",
      "除单次成功率外，还需记录 429/403 重试产生的额外字节，才能算出真实每 GB 有效产出",
      "如需对 10TB+ AI 视频或图片场景做实测，可直接申请 123Proxy 高带宽 PoC 测试"
    ],
    codeCtaHref: "/benchmarks/",
    codeCtaLabel: "进入 2027 代理性能与成本基准研究中心",
    faqIntro: "了解 123Proxy 对比页的测评口径、价格更新机制与实测建议。",
    faqs: [
      ["对比页中的竞品价格和参数多久复核一次？", "123Proxy 自身全部 44 档 CNY 月付价格与 /catalog.json 同源构建自动更新；竞品信息基于公开官网资料整理，因各服务商可能调整阶梯折扣或活动价，建议同时打开各方实时页面并用小样本实测核对。"],
      ["从海外美元结算代理迁到 123Proxy 需要重写爬虫代码吗？", "不需要。隧道代理、隧道住宅和不限量动态住宅均兼容标准 HTTP(S) 和 SOCKS5 协议，只需替换网关地址、端口与环境变量凭据即可在几分钟内完成切换。"],
      ["为什么 123Proxy 不提供国内代理 IP？", "123Proxy 专注海外公开数据爬取与 AI 多模态数据下载基础设施，全部标准与定制产品均为海外出口 IP，不提供中国大陆 IP，不支持 VPN 或翻墙。"],
      ["小团队预算有限，怎样低成本验证哪家更划算？", "先用 123Proxy 在线成本计算器估算月流量与并发，再申请动态代理免费测试（隧道 5 线程 4h / 800MB，住宅 200MB，不限量 5 端口 2h），跑通真实目标站点后再按需月付或季付。"]
    ],
    relatedTitle: "2027 性能基准研究与免费在线工程工具",
    relatedIntro: "用数据模型与交互式工具验证你的代理带宽、并发与鉴权配置。",
    ctaTitle: "拿不准该选哪款产品或想对比现有代理账单？",
    ctaText: "将你当前的月流量、并发规模和目标站点发给技术方案专家，免费获取 123Proxy 同等吞吐报价与测试方案。"
  },

  compareBrightData: buildCompetitorComparison({
    key: "bright-data",
    slug: "123proxy-vs-bright-data",
    competitor: "Bright Data（亮数据）",
    competitorEn: "Bright Data",
    tagline: "人民币透明不限流量 vs 全球全栈企业套件",
    keywords: "123Proxy vs Bright Data,Bright Data替代方案,亮数据代理价格对比,国内可开票海外代理,高带宽不限流量代理",
    description: "2027 客观对比 123Proxy 与 Bright Data（亮数据）：覆盖住宅代理单价、不限流量并发与 10Gbps+ AI 高带宽、城市级定向、国内企业对公开票与中文技术支持差异。",
    lead: "Bright Data（亮数据）是全球体量最大的代理与抓取套件厂商，但在国内团队落地时常面临美元计费、按 GB 成本攀升与复杂计费项问题。本页从真实工程与采购视角对比 123Proxy 与 Bright Data 的核心差异。",
    heroFacts: [
      ["结算与开票", "123Proxy 支持 CNY 对公转账与增值税发票"],
      ["不限流量能力", "隧道并发 ¥270/月起 · 高带宽 10Gbps+"],
      ["住宅按流量", "123Proxy 1GB ¥20 起，大流量低至 ¥3/GB"],
      ["Bright Data 优势", "城市/ASN/ZIP 细粒度定位与海量现成数据集"]
    ],
    metrics: [
      ["¥270/月起", "123Proxy 5 并发不限流量起步价"],
      ["¥3/GB 起", "123Proxy 隧道住宅批量单价"],
      ["10Gbps+", "123Proxy 单项目 AI 高带宽能力"],
      ["对公开票", "人民币结算 + 7×24 中文微信支持"]
    ],
    tableIntro: "对比聚焦中国研发与 AI 数据团队最关心的六个维度：计费币种、不限流量模式、AI 大文件吞吐、地区粒度、合规审查门槛与技术响应。",
    tableRows: [
      ["计费货币与国内开票", "人民币（CNY）透明计价，支持国内对公银行转账与开具增值税发票", "美元（USD）结算为主，常规刷卡或跨境电汇，国内增值税发票流程较复杂", "需要国内财务合规入账的企业团队，123Proxy 采购流程更直接"],
      ["住宅代理公开起步与批量价", "1GB ¥20/月起，100GB ¥800（¥8/GB），10,000GB ¥30,000（¥3/GB）", "按量（Pay-as-you-go）与月付阶梯美元计费，大流量单价常需签年度大额合约", "中小规模起步无月度最低消费门槛，大流量 CNY 单价清晰可查"],
      ["不限流量方案与 AI 高带宽", "隧道按并发线程（¥270/月起）、不限量住宅按端口（¥600/月起）、高带宽 10Gbps+ 项目", "主打按 GB/按请求或定制带宽合约，大体积视频/图片按 GB 易超预算", "TB 级音视频、图片与全网文本抓取更适合不限流量计费模型"],
      ["地区与精细定向粒度", "隧道住宅覆盖 190+ 国家/地区（国家级定位）；长效静态覆盖 69 国", "支持国家、州、城市、邮编及 ASN 级精细定位与移动 4G/5G 代理", "强依赖特定美国邮编、城市或移动端蜂窝 IP 时 Bright Data 更丰富"],
      ["现成抓取 API 与数据集生态", "专注核心代理网关 + YouTube 爬虫 API + 企业定制爬虫交付", "提供 Web Unlocker、SERP API、Scraping Browser 及现成数据集市场", "自研爬虫团队优先买纯代理；完全不想维护解析器可看托管 API"],
      ["中文技术支持与开户效率", "微信技术专家直联 + 企业微信客服，动态产品快速开通免费测试", "工单/英文大客户经理为主，部分高敏目标需严格 KYC 与用例审批", "国内工程师排障响应速度与沟通成本差异显著"]
    ],
    whenChoose123: "自建 Scrapy / Playwright / yt-dlp / img2dataset 爬虫管线，消耗数百 GB 至数百 TB 海外流量，希望用并发线程、端口或 10Gbps+ 高带宽锁定人民币固定预算，并需要国内企业对公转账、开具增值税发票与中文技术直联。",
    whenChooseCompetitor: "业务强依赖美国特定城市/邮编（ZIP）级定位、移动蜂窝 4G/5G 代理、Web Unlocker 全托管反爬解锁，或希望直接采购现成的海外商业数据集市场，且具备美元跨境结算能力。",
    migrationGuide: "保留 Bright Data 仅用于需要城市级定向或 Web Unlocker 的少量高敏接口，将占比 80% 以上的公开页面、商品详情、视频与图片下载流量切至 123Proxy 隧道并发或高带宽代理，通常可立竿见影降低月度代理账单。",
    faqs: [
      ["从 Bright Data 切换到 123Proxy 后，代码需要大改吗？", "不需要。两者均支持标准 HTTP(S) 和 SOCKS5 代理。123Proxy 隧道代理固定网关为 proxy.123proxy.cn:36923，隧道住宅为 residential.123proxy.cn:33000（小写国家码 +us 等），修改环境变量即可切换。"],
      ["123Proxy 的隧道住宅支持像 Bright Data 那样的城市或邮编定位吗？", "123Proxy 隧道住宅承诺 190+ 国家和地区级精准定向与 1–120 分钟 SESSION，不承诺城市或邮编级定位。如果只有部分任务需要城市级定位，建议混合部署以兼顾精度与成本。"],
      ["为什么视频/图片 AI 数据集项目里 123Proxy 往往比按 GB 住宅更省钱？", "视频与高清图片动辄数十 TB 且存在 15%–30% 重传放大，按 GB 计费会线性膨胀；123Proxy 提供 10Gbps+ 不限流量高带宽代理与定制代理池，按周期锁定总价。"],
      ["国内公司采购 123Proxy 是否需要外币信用卡？", "不需要。123Proxy 全部标准套餐与高带宽项目均支持人民币结算、对公转账与开具增值税发票。"]
    ]
  }),

  compareOxylabs: buildCompetitorComparison({
    key: "oxylabs",
    slug: "123proxy-vs-oxylabs",
    competitor: "Oxylabs",
    competitorEn: "Oxylabs",
    tagline: "中文高带宽不限流量 vs 欧洲企业级抓取平台",
    keywords: "123Proxy vs Oxylabs,Oxylabs替代方案,Oxylabs价格对比,海外代理IP对比,AI数据爬虫代理",
    description: "2027 对比 123Proxy 与 Oxylabs：全面拆解住宅代理单价、不限流量并发与 10Gbps+ 高带宽、静态 ISP 独享价、国内企业开票与中文工程支持。",
    lead: "Oxylabs 以庞大的海外住宅网络和企业级 Web Scraper API 闻名；而 123Proxy 更聚焦中国研发团队在海外大规模爬取时的不限流量并发、10Gbps+ AI 高带宽与人民币对公开票落地体验。",
    heroFacts: [
      ["起步门槛", "123Proxy 1GB ¥20 起，静态 1 IP ¥40 起"],
      ["不限流量模式", "并发线程 ¥270/月起 · 端口 ¥600/月起"],
      ["高带宽项目", "123Proxy 支持单项目 10Gbps+ 定制池"],
      ["Oxylabs 优势", "欧洲主体合规体系、城市/坐标定位与托管 API"]
    ],
    metrics: [
      ["¥20 起", "123Proxy 1GB 动态住宅零门槛起步"],
      ["¥80/IP 起", "123Proxy 独享静态住宅 ISP 不限流量"],
      ["200Gbps+", "123Proxy 全球代理网络聚合底座"],
      ["7×24 中文", "微信架构师与企业微信客服响应"]
    ],
    tableIntro: "对比 123Proxy 与 Oxylabs 在计费起步、静态 ISP 价格、大吞吐并发能力、托管 API 及国内财务适配方面的核心差异。",
    tableRows: [
      ["公开月付门槛与透明定价", "全量 44 档人民币月付价公开在 /pricing.html 与 /catalog.json，无隐藏起步费", "美元计费为主，中小套餐按 GB 收费，定制大带宽与企业套餐通常需销售报价", "123Proxy 更便于国内研发快速估算人民币月度预算"],
      ["高频 HTTP 不限流量能力", "隧道代理按并发线程（5–500 线程，¥270–¥22,500/月）不限累计流量", "住宅代理主要按流量计费，部分数据中心或专用方案按 IP/流量组合计费", "7×24 高频 HTTP 抓取选按并发不限流量往往更具成本优势"],
      ["长效静态代理与静态住宅 ISP", "独享机房 ¥40/月起（低至 ¥20），独享住宅 ISP ¥80/月起（低至 ¥40），覆盖 69 国", "ISP 静态住宅与专用机房通常以美元打包起购，单 IP 折合人民币成本偏高", "需要中小批量独享静态 IP 的团队在 123Proxy 可 1 IP 起购"],
      ["大规模 AI 视频/图片下载", "独立高带宽代理 IP 产品线（单项目 10Gbps+ 不限流量 + 定制池 + PoC）", "需定制企业大流量合同，按 GB 折算 TB 级视频成本较高", "10TB–500TB 多模态语料下载建议优先实测 123Proxy 高带宽方案"],
      ["地区定位与托管 API 生态", "动态覆盖 190+ 国（国家级定向 + SESSION）；提供 YouTube 爬虫 API", "支持城市/州/经纬度定位、移动端代理及多种现成电商/SERP Scraper API", "若重度依赖托管 SERP/电商解析 API，Oxylabs 生态更完整"],
      ["企业付款与技术支持", "人民币对公转账、增值税发票、微信技术专家与企业微信客服", "美元信用卡/电汇与英文支持为主，跨时区排查复杂问题耗时较长", "中国本土团队对接效率与报销便利度差距明显"]
    ],
    whenChoose123: "团队位于国内或亚太，自研爬虫或 AI 多模态数据下载管线，需要清晰的人民币公开价、按并发/端口/10Gbps+ 不限流量方案、1 IP 起购的长效静态资源以及国内对公转账与开票。",
    whenChooseCompetitor: "欧美主体企业采购、需要城市或经纬度级精细住宅定位、移动蜂窝代理，或希望直接使用 Oxylabs 的全托管电商/搜索引擎 Scraper API 减少自研解析工作。",
    migrationGuide: "可先在 123Proxy 申请隧道代理（5 线程 4h / 800MB）或隧道住宅（200MB）免费测试，用现有 Oxylabs 的目标公开页面脚本跑同量对比，确认成功率与 P95 延迟后再分批切流。",
    faqs: [
      ["123Proxy 与 Oxylabs 的住宅 IP 覆盖国家数差距大吗？", "123Proxy 隧道住宅覆盖 190+ 国家和地区（8000万+ 住宅 IP 池），主流欧美、日韩、东南亚与拉美市场均有覆盖；差异主要在于 Oxylabs 提供更细的城市/坐标过滤，而 123Proxy 聚焦国家级精准定向与高性价比大吞吐。"],
      ["如果我在用 Oxylabs 的 ISP 代理，123Proxy 有对应替代吗？", "有。123Proxy 长效静态住宅提供 69 个国家和地区的独享真实住宅 ISP IP，周期内固定不轮换、不限流量（单 IP 5–10Mbps），1 IP ¥80/月起，批量低至 ¥40/IP，支持 3 个月 9 折、6/12 个月 8 折。"],
      ["123Proxy 支持高并发视频或图片下载吗？", "支持。针对 10TB 以上视频、音频、图片或代码下载，123Proxy 提供 10Gbps+ 单项目不限流量高带宽代理 IP，并支持先用代表性公开样本做 PoC 测试。"],
      ["123Proxy 能提供中文合同与增值税发票吗？", "可以。123Proxy 具备粤 ICP 备主体，支持中国大陆企业签署正式合同、对公银行转账及开具增值税发票。"]
    ]
  }),

  compareDecodo: buildCompetitorComparison({
    key: "decodo",
    slug: "123proxy-vs-decodo",
    competitor: "Decodo（原 Smartproxy）",
    competitorEn: "Decodo / Smartproxy",
    tagline: "高频不限流量与高带宽 vs 中小流量自助住宅",
    keywords: "123Proxy vs Decodo,123Proxy vs Smartproxy,Smartproxy替代方案,海外住宅代理对比,不限流量爬虫代理",
    description: "2027 对比 123Proxy 与 Decodo（原 Smartproxy）：对比按 GB 住宅价格、并发线程不限流量、不限量住宅端口、静态 ISP 与国内企业结算支持。",
    lead: "Decodo（原 Smartproxy）在中小流量自助住宅代理市场口碑不错；但当爬虫从几十 GB 扩展到高频并发、Playwright 浏览器集群或 TB 级 AI 数据下载时，按 GB 计费会迅速变贵。本页详拆两者差异。",
    heroFacts: [
      ["隧道并发不限流量", "123Proxy 5 并发 ¥270/月起，不限累计 GB"],
      ["浏览器端口方案", "不限量动态住宅 5 端口 ¥600/月起"],
      ["大流量住宅单价", "123Proxy 10,000GB 档低至 ¥3/GB"],
      ["Decodo 优势", "自助仪表盘成熟、支持州/城市定向与按量小包"]
    ],
    metrics: [
      ["¥270/月起", "123Proxy 并发线程不限流量起步"],
      ["¥600/月起", "123Proxy 不限量住宅 5 端口起步"],
      ["69 国静态", "独享机房 ¥40 / 静态住宅 ¥80 起"],
      ["人民币结算", "支持对公付款与增值税发票"]
    ],
    tableIntro: "从住宅流量阶梯、不限流量扩展路径、浏览器自动化适配、静态 IP 成本与本土服务五个维度对比 123Proxy 与 Decodo。",
    tableRows: [
      ["高频爬虫不限流量升级路径", "原生提供隧道并发线程（5–500 线程）、不限量住宅端口（5–500 端口）与 10Gbps+ 高带宽", "核心主力仍是按 GB 流量包；月消耗超过 500GB–数 TB 后按 GB 账单增长明显", "任务一旦进入 7×24 持续抓取，123Proxy 的不限流量阶梯更能控本"],
      ["浏览器自动化（Playwright / Selenium）", "不限量动态住宅每端口不限并发、不按流量计费（5 端口 ¥600/月起），不惧 JS/图资源膨胀", "走按 GB 住宅代理时，浏览器单页加载 2–4MB 图片/JS 会快速烧光流量包", "浏览器自动化长期运行选不限量端口通常可省 50%–80%"],
      ["动态住宅按流量与起步门槛", "1GB ¥20 起，100GB ¥800（¥8/GB），1,000GB ¥5,000（¥5/GB），10,000GB ¥30,000（¥3/GB）", "美元小流量包灵活，支持州/城市/ZIP 定位与多种自助附加工具", "两者均支持小额起步；123Proxy 人民币大流量档位折合单价透明"],
      ["独享长效静态 IP 选项", "69 国独享静态机房 ¥40/月起、静态住宅 ISP ¥80/月起（不限流量，5–10Mbps）", "提供静态住宅与共享/独享机房，以美元按 IP 或流量组合售卖", "123Proxy 静态代理全线独享且方案内不限流量"],
      ["免费测试方式", "动态三类产品均支持免费测试（隧道 5 线程 4h / 800MB，住宅 200MB，不限量 5 端口 2h）", "多以小额付费试用或退款窗口政策为主", "123Proxy 可先零成本实测真实目标站点连通率"],
      ["支付方式与开票", "人民币支付宝/微信/对公银行转账 + 增值税发票", "美元信用卡/PayPal/加密货币等海外渠道，无国内增值税发票", "国内研发与跨境企业报销省去外币结算与汇率烦恼"]
    ],
    whenChoose123: "爬虫已从轻量探索进入生产阶段：需要不限流量并发线程、Playwright 浏览器不限量端口、10Gbps+ AI 数据高带宽，或需要国内人民币对公转账、增值税发票与中文微信支持。",
    whenChooseCompetitor: "海外团队美元卡自助消费，月流量较小（几十 GB 内），且明确需要美国州/城市/邮编细粒度定位或 Decodo 提供的托管 Scraping API 套件。",
    migrationGuide: "统计你在 Decodo 上个月消耗的 GB 数与主要脚本类型（HTTP 还是浏览器），打开 123Proxy 成本计算器测算切换隧道并发或不限量端口后的月费，再申请免费测试跑通目标站点。",
    faqs: [
      ["我用 Decodo 跑 Playwright 每月要消耗 300GB 住宅流量，换 123Proxy 怎么选？", "浏览器单页会并发加载大量图片、CSS 和脚本，按 GB 买住宅非常昂贵。建议换成 123Proxy 不限量动态住宅（5 端口 ¥600/月起，每端口不限流量、不限并发，3–30 分钟固定轮转），并先申请 5 端口 2 小时免费测试。"],
      ["123Proxy 隧道住宅支持像 Decodo 一样在用户名里传国家码和粘性会话吗？", "支持。在 residential.123proxy.cn:33000 网关的用户名末尾追加小写国家码（如 +us、+jp、+gb）和 12 位 SESSION ID（1–120 分钟），无需改动代码框架。"],
      ["两家都提供静态住宅 ISP 吗？", "是的。123Proxy 长效静态住宅覆盖 69 个国家和地区，独享不限流量，1 IP ¥80/月起（批量低至 ¥40/IP），季付 9 折、半年/年付 8 折，仅 HTTP 账密认证且不提供免费测试。"],
      ["123Proxy 有没有类似 Smartproxy 的退款政策或先测后买？", "123Proxy 采取“先免费测试动态产品，实测通过后再按需购买”的透明方式，避免先付款再扯皮退款。"]
    ]
  }),

  compareIproyal: buildCompetitorComparison({
    key: "iproyal",
    slug: "123proxy-vs-iproyal",
    competitor: "IPRoyal",
    competitorEn: "IPRoyal",
    tagline: "不限流量并发与 AI 高带宽 vs 永不过期小流量住宅",
    keywords: "123Proxy vs IPRoyal,IPRoyal替代方案,海外住宅代理价格对比,不限流量爬虫代理,静态住宅ISP对比",
    description: "2027 对比 123Proxy 与 IPRoyal：对比月付大流量住宅、不限流量并发隧道、不限量端口、10Gbps+ 高带宽、69 国静态 ISP 与国内开票体验。",
    lead: "IPRoyal 以“永不过期（Non-expiring）小流量住宅包”吸引了不少低频个人开发者；但在持续高频爬取、大吞吐 AI 数据下载与国内企业采购场景下，123Proxy 的不限流量并发与高带宽架构更具优势。",
    heroFacts: [
      ["高频持续爬取", "123Proxy 隧道并发 ¥270/月起不限流量"],
      ["大流量住宅单价", "123Proxy 10,000GB 档低至 ¥3/GB"],
      ["大文件高带宽", "123Proxy 支持单项目 10Gbps+ 定制池"],
      ["IPRoyal 优势", "按 GB 住宅流量永不过期，适合极低频偶发任务"]
    ],
    metrics: [
      ["8000万+", "123Proxy 全球真实海外住宅 IP 池"],
      ["200Gbps+", "123Proxy 全球聚合带宽支撑"],
      ["¥270/月起", "隧道 5 并发不限流量起步价"],
      ["CNY 开票", "支持国内企业对公付款与开票"]
    ],
    tableIntro: "对比两者在低频按量 vs 高频不限流量、池规模、企业高带宽定制及国内财务支持上的清晰边界。",
    tableRows: [
      ["最适合的用量曲线", "月付高频持续抓取、7×24 监测、浏览器集群与 TB 级 AI 语料下载", "用量极低且高度不定期（例如 10GB 打算分半年慢慢用）的轻量任务", "低频偶发看不过期流量；持续生产看月度吞吐与不限流量单价"],
      ["不限流量并发与端口能力", "隧道 5–500 并发线程（¥270–¥22,500/月）+ 不限量动态住宅 5–500 端口（¥600–¥18,000/月）", "主力为按 GB 住宅流量与固定机房/ISP 套餐，缺乏 10Gbps+ 级定制爬取池", "月流量超过 100GB 后，不限流量并发/端口优势迅速拉开"],
      ["AI 大规模视频/图片下载", "专属高带宽代理 IP（10Gbps+ 单项目聚合、定制池、PoC 评估）", "未针对 10Gbps+ 单项目 AI 视频/图片语料提供定制大带宽方案", "AI 多模态数据团队在 123Proxy 有平滑扩容天花板"],
      ["免费测试与起步验证", "隧道代理、隧道住宅、不限量动态住宅均提供真实免费测试额度", "通常需先小额充值购买 1GB 起测试", "123Proxy 可在付款前直接验证目标站点成功率"],
      ["长效静态代理覆盖", "69 个国家和地区独享机房（¥40/月起）与独享住宅 ISP（¥80/月起），均不限流量", "支持按 IP 购买静态住宅与机房代理，美元计价", "123Proxy 69 国覆盖广且人民币批量低至 ¥20 / ¥40"],
      ["结算方式与中文支持", "人民币结算、国内对公转账、增值税发票、微信/企业微信 7×24 响应", "美元结算、英文工单支持为主", "国内公司财务报销与工程师排障更顺畅"]
    ],
    whenChoose123: "需要稳定持续的海外爬取吞吐（每月 50GB 到数百 TB）、需要并发线程/端口/10Gbps+ 不限流量来锁死预算，或属于国内企业需要人民币对公结算、增值税发票与微信技术支持。",
    whenChooseCompetitor: "个人开发者或极低频偶发脚本（如全年只消耗 5–20GB 流量），极度看重住宅流量永不过期且习惯美元卡小额自助充值。",
    migrationGuide: "如果此前在 IPRoyal 上每月都会稳定消耗 100GB 以上流量，说明你的任务属于持续生产负载而非低频偶发，可直接对比 123Proxy 隧道并发（¥270/月起）或隧道住宅大流量档位并申请免费测试。",
    faqs: [
      ["123Proxy 的按流量套餐会过期吗？", "是的，123Proxy 标准按流量套餐按购买周期（1 个月 / 3 个月 / 6 个月 / 12 个月）生效，支持季付 9 折、半年/年付 8 折，更适合有明确周期节奏的工程任务。"],
      ["为什么持续抓取任务用隧道并发线程比按 GB 便宜很多？", "以 50 并发线程（¥2,700/月）为例，若目标响应 1 秒且单页 100KB，每天可稳定抓取数百万页面、传输数百 GB 至数 TB，折合每 GB 成本远低于按流量计费。"],
      ["123Proxy 的静态住宅支持哪些协议？", "长效静态代理与长效静态住宅支持 HTTP 协议与代理账密认证（不支持 123Proxy 套餐 IP 白名单），方案内不限流量；动态三类产品均支持 HTTP(S) 和 SOCKS5。"],
      ["可以同时用 123Proxy 住宅流量做多国定向吗？", "可以。隧道住宅购买时不锁定地区，同一套餐可在提取或鉴权用户名中随时切换 190+ 国家和地区（+us/+jp/+gb/+de/+sg 等）。"]
    ]
  }),

  compareSoax: buildCompetitorComparison({
    key: "soax",
    slug: "123proxy-vs-soax",
    competitor: "SOAX",
    competitorEn: "SOAX",
    tagline: "不限流量大吞吐与低门槛 vs 城市/ASN 精细过滤",
    keywords: "123Proxy vs SOAX,SOAX替代方案,SOAX价格对比,海外住宅代理对比,高带宽爬虫代理",
    description: "2027 对比 123Proxy 与 SOAX：深度比较人民币公开起步价、不限流量并发与 10Gbps+ 高带宽、地区定位粒度及国内企业采购体验。",
    lead: "SOAX 主打住宅/移动代理的城市与运营商（ASN）级精细过滤；而 123Proxy 在零门槛起步、不限流量并发/端口、10Gbps+ 高带宽 AI 数据下载与国内企业对公开票方面更具实用性价比。",
    heroFacts: [
      ["零门槛起步", "123Proxy 1GB ¥20 起，无高额月付门槛"],
      ["不限流量能力", "并发 ¥270/月起 · 端口 ¥600/月起 · 10Gbps+"],
      ["免费测试", "三类动态产品先免费实测目标站点"],
      ["SOAX 优势", "支持城市、ISP/ASN 精细筛选与移动 4G/5G 池"]
    ],
    metrics: [
      ["¥20 起", "123Proxy 住宅 1GB 灵活起步"],
      ["8000万+", "覆盖 190+ 国家/地区的住宅池"],
      ["10Gbps+", "AI 数据单项目高带宽能力"],
      ["对公开票", "人民币结算 + 增值税发票"]
    ],
    tableIntro: "当业务只需国家级定位与高并发吞吐时，为城市/ASN 过滤和美元月费溢价买单并不划算；下表列出两者核心边界。",
    tableRows: [
      ["起步月费与试错成本", "1GB ¥20 起步，且动态三类产品均提供免费测试，无需先付高额月费", "美元套餐起步门槛偏高，且试用通常需支付小额验证费用", "123Proxy 更便于研发先用目标 URL 零成本验证"],
      ["不限流量高并发方案", "隧道并发线程（5–500 线程）、不限量住宅端口（5–500 端口）与 10Gbps+ 高带宽项目", "以按流量住宅/移动/ISP 套餐为主，大吞吐持续抓取费用线性上涨", "高频 HTTP、浏览器长期节点与视频下载首选不限流量架构"],
      ["定位粒度与代理类型", "隧道住宅 190+ 国家/地区级定位 + 1–120m SESSION；长效静态 69 国独享", "支持国家/地区/城市/ISP(ASN) 过滤，并提供移动蜂窝 4G/5G 代理", "强需求特定城市运营商（如某城特定移动 ASN）时 SOAX 更细分"],
      ["连接端口与并发模型", "固定网关接入不限端口数（隧道按并发、住宅不限并发、不限量每端口不限并发）", "不同套餐档位常带有同时并发端口/会话上限限制", "大规模分布式爬虫无需频繁受限于端口槽位"],
      ["企业高带宽定制池", "支持按目标站点隔离与定制 10Gbps+ 高带宽代理池，先 PoC 后签约", "主要基于标准共享住宅/移动池扩容", "面向 AI 多模态大规模下载，123Proxy 定制池更贴合需求"],
      ["财务合规与沟通效率", "中国大陆对公转账、增值税发票、粤 ICP 备主体与微信技术专家直联", "海外美元结算与英文客服为主", "国内企业采购、报销与紧急排障体验差异明显"]
    ],
    whenChoose123: "绝大多数跨境电商监测、SERP 抓取、公开网页与 AI 多模态数据下载只需要国家级定位与高性价比吞吐，同时希望用人民币透明计价、享受不限流量模式和国内对公开票。",
    whenChooseCompetitor: "广告核验、本地移动应用监测等高度依赖“精确到某城市某移动运营商 ASN”或 4G/5G 移动代理的细分业务，且预算充足并支持美元结算。",
    migrationGuide: "检查当前任务日志中真正需要城市/ASN 过滤的请求比例——通常不足 10%。将其余 90% 只需国家级或欧美/全球出口的请求迁至 123Proxy 隧道代理或隧道住宅，立降总体代理成本。",
    faqs: [
      ["123Proxy 隧道住宅可以保持多久的粘性会话（SESSION）？", "支持 1–120 分钟自定义 SESSION 时长，只需在住宅网关 residential.123proxy.cn:33000 的用户名中按规范传入 12 位 SESSION ID 与小写国家码即可。"],
      ["123Proxy 有并发端口上限吗？", "隧道住宅按实际传输流量计费，不限制请求数量；不限量动态住宅每个已购端口均不限制累计流量与并发线程；隧道代理按所选并发线程数（5–500 线程）计费。"],
      ["为什么 123Proxy 的隧道代理混合池抓取速度通常比纯住宅更快？", "隧道代理爬虫混合池包含约 95% 住宅 IP + 5% 高速数据中心 IP，在保持高通过率的同时显著降低了平均 RTT 延迟；若目标要求 100% 住宅出口，也可随时切换纯住宅池或隧道住宅。"],
      ["需要企业合同与开票怎么办理？", "可通过 /contact.html#service 联系客户服务企业微信或发函至 sales@123proxy.cn 办理对公付款与开具增值税发票。"]
    ]
  }),

  compareNetnut: buildCompetitorComparison({
    key: "netnut",
    slug: "123proxy-vs-netnut",
    competitor: "NetNut",
    competitorEn: "NetNut",
    tagline: "透明自助 44 档人民币价 vs 较高起订量 ISP 网络",
    keywords: "123Proxy vs NetNut,NetNut替代方案,静态住宅ISP代理对比,不限流量海外代理,爬虫代理IP对比",
    description: "2027 对比 123Proxy 与 NetNut：涵盖自助透明定价、静态住宅 ISP 1 IP 起购、并发线程与 10Gbps+ 高带宽、免费测试与国内企业结算差异。",
    lead: "NetNut 以直连 ISP 的住宅网络架构在欧美大客户市场占有一席之地，但起步月费偏高且以美元合约为主。本页对比 123Proxy 与 NetNut 在公开定价、静态住宅与高带宽场景的取舍。",
    heroFacts: [
      ["起步门槛对比", "123Proxy 住宅 1GB ¥20 起 · 静态住宅 1 IP ¥80 起"],
      ["不限流量能力", "并发 ¥270/月起 · 端口 ¥600/月起 · 高带宽 10Gbps+"],
      ["价格透明度", "123Proxy 全部 44 档月价公开在 /catalog.json"],
      ["NetNut 优势", "欧美直连 ISP 住宅网络与大客户定制路由"]
    ],
    metrics: [
      ["¥80/月起", "123Proxy 独享静态住宅 ISP 1 IP 起购"],
      ["¥40/月起", "123Proxy 独享静态机房 1 IP 起购"],
      ["¥3/GB 起", "123Proxy 隧道住宅大流量单价"],
      ["无高门槛", "无需大额月付预承诺即可先测后买"]
    ],
    tableIntro: "对比两家服务商在自助起步门槛、静态 ISP 住宅单价、不限流量模型与国内财务合规方面的关键差异。",
    tableRows: [
      ["自助起步与小规模测试", "1GB ¥20 起步，独享静态机房 ¥40/1 IP、静态住宅 ¥80/1 IP；动态三类均可免费测试", "标准月付套餐起步门槛明显较高（常为数十 GB / 数百美元起）", "中小研发团队与新项目冷启动阶段 123Proxy 资金压力低得多"],
      ["不限流量计费选择", "提供按并发线程（¥270/月起）、按端口（¥600/月起）及 10Gbps+ 高带宽项目三种不限流量模式", "以按 GB 住宅/ISP 流量合约为主，极少提供低门槛不限流量并发档位", "高频持续爬取和大规模媒体下载更容易锁定可控预算"],
      ["长效静态住宅 ISP", "覆盖 69 个国家/地区，独享固定不轮换、不限流量（5–10Mbps），批量低至 ¥40/IP", "ISP 静态代理主要按 GB 或较大打包套餐美元计费", "对固定出口长期跑大流量同步的任务，不限流量按 IP 计费更省心"],
      ["隧道代理双池加速", "固定网关支持爬虫混合池（约 95% 住宅 + 5% 数据中心）与 100% 纯住宅池", "主打 ISP 直连动态住宅与移动/机房分类产品", "公开网页通用爬虫用 123Proxy 混合池兼顾速度与性价比"],
      ["公开价格目录与机器可读", "官网静态 44 档表 + /catalog.json + /llms-full.txt 全公开", "中大规格与定制带宽大多需联系销售团队获取报价", "研发与采购可即时测算全月与多月折扣总价"],
      ["国内企业采购与支持", "人民币对公付款、增值税发票、微信技术专家与企业微信 7×24 响应", "美元结算、海外英文销售与工单对接", "中国本土团队落地与售后服务效率更高"]
    ],
    whenChoose123: "希望无需高额起订门槛即可随时启停测试、按需采购 1 IP 起步的独享静态住宅 ISP、利用不限流量并发或 10Gbps+ 高带宽跑大吞吐任务，并需要人民币对公开票与中文工程师支持。",
    whenChooseCompetitor: "欧美大型企业客户、月度预算在数千美元以上，明确希望采购 NetNut 直连 ISP 网络或移动端蜂窝池且习惯美元年度合同结算。",
    migrationGuide: "将你的固定会话任务先采购少量 123Proxy 长效静态住宅（¥80/IP 起）实测 1 周稳定性，同时将高频轮换爬取接入隧道代理免费测试验证延迟与成功率。",
    faqs: [
      ["123Proxy 的长效静态住宅是独享还是共享的？", "完全独享。长效静态代理（机房）与长效静态住宅（真实住宅 ISP）均为独享固定 IP，有效期内不自动轮换、不限流量（单 IP 5–10Mbps），不会与他人共享出口信誉。"],
      ["123Proxy 静态住宅覆盖哪些主流国家？", "覆盖 69 个国家和地区，包含美国、日本、英国、德国、新加坡、加拿大、法国、澳大利亚、中国香港、中国台湾等核心市场，购买时不锁地区，提取时按需选择。"],
      ["高带宽代理 IP 也能像 NetNut 一样签企业合同并做专属隔离吗？", "可以。123Proxy 高带宽代理 IP（10Gbps+）与定制代理池专门面向企业级大吞吐项目，支持按目标站点定制隔离代理池、先 PoC 验收并签署国内正式企业合同。"],
      ["静态代理为什么不支持 123Proxy 套餐 IP 白名单？", "两类长效静态产品采用分配链接获取独立 IP:PORT:USER:PASS 后直连的方式，仅支持 HTTP 代理账密认证；但因为出口 IP 固定独享，你可以把分配到的出口 IP 登记进合作方系统的来源白名单。"]
    ]
  }),

  compareWebshare: buildCompetitorComparison({
    key: "webshare",
    slug: "123proxy-vs-webshare",
    competitor: "Webshare",
    competitorEn: "Webshare",
    tagline: "8000万+ 住宅池与 10Gbps+ AI 带宽 vs 低价共享机房代理",
    keywords: "123Proxy vs Webshare,Webshare替代方案,机房代理升级住宅代理,海外代理IP对比,不限流量爬虫代理",
    description: "2027 对比 123Proxy 与 Webshare：解析为何低价共享机房代理在主流目标站频繁触发 403/429，以及何时应升级 123Proxy 隧道混合池、8000万+ 住宅池与 10Gbps+ 高带宽。",
    lead: "Webshare 凭借极低价的共享数据中心（机房）代理列表受到入门爬虫开发者欢迎；但面对反爬严格的电商、搜索、社媒与大规模 AI 媒体站时，廉价机房 IP 往往触发大面积 403 或验证码。本页对比两者的真实工程差距。",
    heroFacts: [
      ["出口身份质量", "123Proxy 8000万+ 住宅池 + 95% 住宅混合池"],
      ["独享固定不限流", "123Proxy 静态机房/住宅全部独享不限流"],
      ["大吞吐能力", "123Proxy 200Gbps+ 底座，单项目 10Gbps+"],
      ["Webshare 优势", "几美元即可买到共享数据中心列表，适合极宽松站点"]
    ],
    metrics: [
      ["8000万+", "123Proxy 真实海外住宅 IP 池"],
      ["≈95% 住宅", "123Proxy 隧道混合池高通过率底座"],
      ["100% 独享", "123Proxy 长效静态不与他人共享出口"],
      ["10Gbps+", "面向 AI 大规模下载的高带宽能力"]
    ],
    tableIntro: "如果目标站点对数据中心 ASN 高度敏感，便宜的共享机房代理反而会导致极高重试率与开发排障成本；对比如下：",
    tableRows: [
      ["核心代理池结构", "8000万+ 真实海外住宅池 + 约 95% 住宅隧道混合池 + 69 国独享静态机房/住宅 ISP", "以极低价共享/半共享数据中心代理列表为主，住宅代理规模与大带宽生态较轻", "面对主流电商、搜索与内容平台，住宅身份通过率显著高于共享机房"],
      ["IP 独享性与出口洁净度", "长效静态代理与静态住宅均为 100% 独享固定 IP，方案内不限流量", "入门套餐为多人共享 IP，同一出口可能同时被大量未知用户高频请求", "需要稳定会话或目标白名单时，独享出口能大幅减少“连坐封禁”"],
      ["固定隧道网关 vs 手动维护 IP 列表", "隧道代理/住宅/不限量均为云端固定网关自动轮换，代码零维护代理池", "传统机房列表套餐常需自行编写健康检查、剔除失效 IP 与轮询调度器", "123Proxy 云端网关显著降低爬虫工程维护成本"],
      ["TB 级 AI 数据与视频下载", "独立 10Gbps+ 高带宽不限流量定制代理池，适配 yt-dlp / img2dataset", "标准自助套餐带宽受限，难以支撑单项目 10Gbps+ 稳定聚合下载", "AI 视频、图片与代码库下载需专业高带宽基础设施"],
      ["免费验证方式", "动态三类均提供真实免费测试（隧道 5 线程 4h / 800MB，住宅 200MB，不限量 5 端口 2h）", "提供少量共享机房免费测试 IP（约 10 个，限流量与速度）", "123Proxy 测试覆盖高通过率住宅与并发隧道，更贴近生产表现"],
      ["企业采购与中文服务", "人民币结算、国内对公转账、增值税发票、微信技术专家直联", "美元信用卡自助扣费，英文工单支持", "国内企业正式上线与财务报销体验更完整"]
    ],
    whenChoose123: "目标站点已对数据中心 ASN 限流/弹验证码、不想自己写代理池健康巡检、需要 100% 独享固定 IP 或 10Gbps+ AI 高带宽，以及需要国内人民币结算与企业开票。",
    whenChooseCompetitor: "抓取几乎无反爬的纯静态开放接口或科研公开文件，预算仅在几美元级别，且能接受共享机房 IP 带来的较高波动和自行维护代理轮询列表。",
    migrationGuide: "如果你在 Webshare 上的 403/429 拦截率超过 20%，建议直接申请 123Proxy 隧道代理免费测试（混合池约 95% 住宅 IP，固定网关 proxy.123proxy.cn:36923），通常能立见有效抓取成功率大幅回升。",
    faqs: [
      ["为什么同样是“机房静态 IP”，123Proxy 长效静态比 Webshare 共享机房贵？", "Webshare 最便宜的档位是多人共享 IP 且按流量限制，容易被其他用户牵连封禁；123Proxy 长效静态代理是 100% 独享固定 IP、覆盖 69 国且方案内不限流量（单 IP 5–10Mbps），批量低至 ¥20/IP。"],
      ["如果我以前用 Webshare 静态列表做高并发爬取，换成 123Proxy 选哪款最省心？", "首选 123Proxy 隧道代理按并发线程套餐（5 线程 ¥270/月起，不限流量）。代码只需连接一个固定网关 proxy.123proxy.cn:36923，由云端自动轮换约 95% 住宅混合池，无需本地维护 IP 列表。"],
      ["123Proxy 支持 SOCKS5 协议吗？", "隧道代理、隧道住宅代理和不限量动态住宅均原生支持 HTTP(S) 和 SOCKS（含 SOCKS5）；长效静态代理与长效静态住宅仅支持 HTTP 协议与账密认证。"],
      ["123Proxy 能否开具国内增值税发票？", "可以。支持中国大陆企业对公转账与开具增值税发票。"]
    ]
  }),

  compareIpidea: buildCompetitorComparison({
    key: "ipidea",
    slug: "123proxy-vs-ipidea",
    competitor: "IPIDEA",
    competitorEn: "IPIDEA",
    tagline: "公开透明 44 档人民币价与 10Gbps+ AI 高带宽对比",
    keywords: "123Proxy vs IPIDEA,IPIDEA替代方案,IPIDEA价格对比,海外住宅代理IP对比,不限流量代理IP",
    description: "2027 客观对比 123Proxy 与 IPIDEA：从人民币全公开定价、不限流量并发线程与端口、10Gbps+ AI 高带宽定制、实时服务状态与开发者文档完整度全面对照。",
    lead: "IPIDEA 是国内出海研发与跨境团队熟知的海外住宅代理服务商之一；123Proxy 与之同为中文工程团队服务，但在透明公开价目、隧道按并发不限流量、10Gbps+ AI 数据高带宽与实时状态监控方面形成了鲜明差异。",
    heroFacts: [
      ["价格透明度", "123Proxy 44 档 CNY 价与 /catalog.json 全公开"],
      ["隧道并发不限流", "5 并发线程 ¥270/月起，最高 500 并发"],
      ["AI 大规模下载", "10Gbps+ 单项目高带宽 + YouTube 爬虫 API"],
      ["服务透明度", "公开 /status/ 90 天实时状态页与 10 个代码案例"]
    ],
    metrics: [
      ["44 档公开价", "官网与 catalog.json 同步可核验"],
      ["200Gbps+", "总网络能力支撑 10Gbps+ 单项目"],
      ["99.99%", "目标可用率 + 公开 /status/ 状态页"],
      ["10 个案例", "覆盖 Python/Scrapy/Playwright/yt-dlp"]
    ],
    tableIntro: "对比 123Proxy 与 IPIDEA 在面向国内爬虫工程师与 AI 数据团队时的计费透明度、并发不限流量、静态覆盖、文档工程质量与服务可用率公示。",
    tableRows: [
      ["公开计价透明度", "五类标准产品 44 档人民币月价全部静态公开（/pricing.html 与 /catalog.json），实时接口同步", "多款大流量、不限量与企业方案常需注册登录或联系商务询价，公开口径较少", "123Proxy 无需先留资询价即可直接核对全档位人民币预算"],
      ["高频 HTTP 代码爬虫不限流量", "隧道代理按并发线程（5–500 线程，¥270–¥22,500/月）不限流量，支持约 95% 住宅混合池与纯住宅池", "主力为按 GB 住宅流量与高门槛不限量带宽服务器套餐", "中小规模到中大规模高频 HTTP 爬虫选 123Proxy 并发线程过渡更平滑"],
      ["浏览器自动化不限量端口", "不限量动态住宅 5 端口 ¥600/月起（最高 500 端口 ¥18,000），每端口不限流量与并发", "不限量住宅通常按大带宽服务器起售，中小浏览器集群起步成本偏高", "5 端口起购让 Playwright/Selenium 团队可以低成本验证再线性扩容"],
      ["AI 多模态高带宽与视频方案", "明确布局 AI 视频/图片/代码/文本高带宽代理（10Gbps+），配套 yt-dlp 案例、视频成本测算器与 YouTube 爬虫 API", "以通用动态住宅与长效 ISP 代理为主，AI 大文件下载工具链较少", "AI 大模型语料与多模态数据团队在 123Proxy 能获得针对性架构支持"],
      ["实时状态监控与开发文档", "公开 /status/ 90 天九大组件可用率监控，以及 22 篇开发者文档与 10 个完整可运行工程案例", "提供基础 API 提取文档与示例代码，较少公开独立 90 天链路状态页", "工程可观测性与排障文档体系更贴近开发者习惯"],
      ["企业对公付款与合规边界", "粤 ICP 备主体，支持国内对公转账与开具增值税发票，公开 /compliance/ 合规边界", "支持中文商务沟通与企业采购", "两者均适配中文团队；123Proxy 公开合规与主体信息更完整透明"]
    ],
    whenChoose123: "看重人民币明码标价（先算账再联系）、需要 5 并发/5 端口低门槛不限流量方案、正在搭建 AI 视频/图片/代码 10Gbps+ 高带宽抓取管线，或重视公开的 90 天状态页与可运行工程文档。",
    whenChooseCompetitor: "已在现有业务中深度集成 IPIDEA 专属提取 API，或正在使用其特定区域库存/城市定向定制方案且运行稳定，短期内无降本或扩容高带宽诉求。",
    migrationGuide: "直接用 123Proxy 隧道代理（proxy.123proxy.cn:36923）或隧道住宅（residential.123proxy.cn:33000）申请免费测试，在同一批海外公开页面上并行对比有效成功率、P95 延迟与每万条有效产出成本。",
    faqs: [
      ["123Proxy 和 IPIDEA 都是面向国内团队的海外代理，核心选型分水岭是什么？", "分水岭主要在计费门槛与大吞吐架构：123Proxy 公开了全部 44 档人民币月付价，提供低至 ¥270/月的 5 并发不限流量隧道与 ¥600/月的 5 端口不限量住宅，且专为 AI 数据下载建设了 10Gbps+ 高带宽代理与公开状态监控。"],
      ["123Proxy 支持国内企业对公转账与开发票吗？", "支持。123Proxy 为粤 ICP 备主体，支持中国大陆企业对公转账、签署正式采购合同并开具增值税发票。"],
      ["123Proxy 的隧道住宅支持哪些国家码？", "覆盖 190+ 国家和地区，在用户名末尾附加小写 ISO 国家码（如 +us、+jp、+gb、+de、+sg）即可定向，购买套餐时不锁定地区。"],
      ["长效静态代理和静态住宅支持免费测试吗？", "不支持。动态三类产品（隧道代理、隧道住宅、不限量动态住宅）支持免费测试；两类长效静态产品 1 IP 起购（¥40 / ¥80），买前可向客服核实目标国家库存。"]
    ]
  }),

  compare922proxy: buildCompetitorComparison({
    key: "922proxy",
    slug: "123proxy-vs-922proxy",
    competitor: "922 S5 Proxy（922Proxy）",
    competitorEn: "922 S5 Proxy",
    tagline: "服务端固定网关与高带宽代码爬虫 vs 客户端单 IP 提取",
    keywords: "123Proxy vs 922Proxy,123Proxy vs 922S5,922 S5替代方案,固定网关爬虫代理,不限流量海外代理",
    description: "2027 对比 123Proxy 与 922 S5 Proxy（922Proxy）：拆解固定云端网关自动化爬取、并发不限流量、10Gbps+ 高带宽与传统桌面端单 IP 提取模式的工程差异。",
    lead: "922 S5 Proxy（922Proxy）在按 IP 数量提取与桌面端本地端口转发领域知名度很高；但对于部署在 Linux 服务器集群、Kubernetes 或自动化爬虫框架上的研发团队，固定网关与不限流量架构才是生产级解法。",
    heroFacts: [
      ["架构定位", "123Proxy 全线服务端固定网关，零桌面客户端依赖"],
      ["高频并发模型", "隧道 5–500 并发线程（¥270/月起）云端自动轮换"],
      ["浏览器集群", "不限量动态住宅 5 端口 ¥600/月起，不限并发"],
      ["922Proxy 优势", "按单 IP 数量计费与桌面客户端筛选转发"]
    ],
    metrics: [
      ["零客户端", "纯标准 HTTP(S) / SOCKS5 协议直连"],
      ["200Gbps+", "服务端级高可用聚合带宽底座"],
      ["69 国独享", "长效静态周期内不掉线、不轮换"],
      ["CNY 对公", "国内企业合规结算与开具发票"]
    ],
    tableIntro: "桌面客户端提取单 IP 与云端固定网关代理服务的是完全不同的工程形态，对比如下：",
    tableRows: [
      ["接入架构与 Linux/容器兼容性", "固定网关（proxy / residential / unlimit.residential.123proxy.cn）或 API 分配链接，原生适配 Linux、Docker、K8s 与 CI/CD", "早期与核心场景偏桌面端软件选 IP 绑定本地端口，虽有账密住宅产品但非纯高并发隧道架构", "自动化爬虫集群与后端服务首选零客户端依赖的固定网关"],
      ["出口稳定性与轮换可控性", "隧道自动轮换、隧道住宅 1–120m SESSION、不限量 3–30m 固定周期、长效静态整个套餐期固定不轮换", "传统按 IP 提取模式中部分动态住宅 IP 在线时长受终端离线影响，波动较大", "长任务与高可用爬虫需要可预期的轮换周期或真正固定的静态 IP"],
      ["不限流量并发与 AI 高带宽", "隧道并发 ¥270/月起、不限量住宅端口 ¥600/月起、AI 高带宽 10Gbps+ 项目", "按 IP 数或按 GB 住宅为主，高并发大流量视频/图片下载成本与稳定性较难控制", "TB 级持续抓取与大文件下载必须使用服务端不限流量高带宽架构"],
      ["代码生态与工程指南", "提供 Python、Scrapy、Playwright、Selenium、Node.js、Go、Java、PHP、yt-dlp 共 10 个完整可运行案例", "侧重指纹浏览器配置教程与客户端操作指引", "123Proxy 专为爬虫开发工程师与 AI 数据团队设计"],
      ["服务合规边界与企业结算", "公开 /compliance/ 边界声明、/status/ 实时状态页，支持国内企业对公付款与增值税发票", "偏个人与海外支付渠道，企业对公开票与公开状态监控较少", "面向正式研发项目与企业合规审计，123Proxy 更具确定性"]
    ],
    whenChoose123: "抓取程序运行在海外 Linux 服务器或容器中，使用 Python / Go / Scrapy / Playwright / yt-dlp 等工程框架，需要固定网关自动轮换、不限流量并发/高带宽或周期内真正不掉线的独享静态 IP，并需要国内企业开票。",
    whenChooseCompetitor: "个人手工在桌面电脑上配合客户端逐个挑选冷门地域短效住宅 IP，偶尔按单 IP 数量消费且无需服务端自动化并发集群。",
    migrationGuide: "摆脱桌面客户端与手动换 IP 逻辑：直接在海外服务器环境变量中配置 123Proxy 固定网关，代码端零轮询维护，先通过免费测试验证真实目标站点吞吐与稳定性。",
    faqs: [
      ["123Proxy 需要在本地电脑装客户端软件吗？", "完全不需要。123Proxy 所有产品均通过标准 HTTP(S) 或 SOCKS5 协议直连云端网关（或直连分配的独享静态 IP），天然适配 Linux 服务器、Docker 与分布式爬虫集群。"],
      ["如果我的任务需要一个固定海外 IP 连续稳定在线 30 天，该选 123Proxy 哪款？", "请选择长效静态代理（独享机房 IP，¥40/月起）或长效静态住宅（独享真实住宅 ISP IP，¥80/月起），整个有效周期内固定不轮换、不限流量（单 IP 5–10Mbps）。"],
      ["123Proxy 可以直接对接 Playwright 和 Selenium 吗？", "可以。开发者中心提供完整的 Playwright、Selenium 4（含带鉴权扩展处理）与 Puppeteer 可运行代码案例，且浏览器集群推荐搭配不限量动态住宅（每端口不限并发与流量）。"],
      ["动态产品怎么免费测试？", "注册后在价格页或控制台选择免费测试并联系企业微信客服即可开通：隧道代理 5 线程 4h 或 800MB、隧道住宅 200MB、不限量动态住宅 5 端口 2h。"]
    ]
  }),

  compareKuaidaili: buildCompetitorComparison({
    key: "kuaidaili",
    slug: "123proxy-vs-kuaidaili",
    competitor: "快代理（海外代理业务）",
    competitorEn: "Kuaidaili Overseas",
    tagline: "专注纯海外 200Gbps+ 网络与 AI 高带宽 vs 国内+海外综合代理商",
    keywords: "123Proxy vs 快代理,快代理海外代理对比,海外代理IP哪家好,国内可开票海外住宅代理,高带宽爬虫代理",
    description: "2027 客观对比 123Proxy 与快代理（海外代理业务）：明确两者在国内 IP vs 纯海外 200Gbps+ 代理网络、8000万+ 住宅池、10Gbps+ AI 高带宽及企业结算上的分工定位。",
    lead: "快代理在国内代理 IP 领域深耕多年，也提供海外代理产品；而 123Proxy 从底层网络到产品体系 100% 聚焦海外公开数据爬取与 AI 多模态数据下载（不提供国内代理 IP）。本页清晰梳理两者的能力边界。",
    heroFacts: [
      ["地域专注度", "123Proxy 100% 纯海外出口（190+ 动态 / 69 静态）"],
      ["AI 大带宽专长", "123Proxy 200Gbps+ 总网络 · 10Gbps+ 单项目"],
      ["公开计价透明", "123Proxy 44 档人民币月价 + catalog.json 同步"],
      ["快代理优势", "同时覆盖中国大陆境内代理 IP 与国内业务生态"]
    ],
    metrics: [
      ["190+ 国家", "123Proxy 8000万+ 海外住宅全覆盖"],
      ["10Gbps+", "AI 视频/图片/代码单项目高带宽"],
      ["¥3/GB 起", "海外隧道住宅大流量公开参考价"],
      ["粤 ICP 备", "同样支持国内企业对公转账与开票"]
    ],
    tableIntro: "如果业务需要中国大陆境内 IP，应选国内代理商；如果任务聚焦海外公开数据与 AI 大规模下载，重点对比海外池规模、不限流量模式与高带宽聚合能力：",
    tableRows: [
      ["核心地域覆盖", "100% 聚焦海外（动态 190+ 国家和地区、静态 69 国），明确不提供中国大陆境内代理 IP", "以中国大陆国内代理 IP 为传统强项，同时延伸提供海外代理套餐", "需要国内 IP 选快代理；专注海外大规模爬虫优先对比海外专精网络"],
      ["海外高带宽 AI 数据能力", "原生建设 200Gbps+ 海外代理网络与 10Gbps+ 单项目高带宽定制池，覆盖视频/图片/代码/文本爬取", "海外业务以常规隧道、按量住宅与常规静态 IP 为主，超大带宽 AI 场景需单独评估", "10TB–500TB 海外多模态语料下载在 123Proxy 有成熟 PoC 体系"],
      ["海外不限流量产品体系", "隧道并发线程（5–500 线程，¥270/月起）+ 不限量动态住宅端口（5–500 端口，¥600/月起）+ 高带宽", "海外不限流量并发/端口选择口径与价格档位相对较少", "海外高频 HTTP 与浏览器集群在 123Proxy 档位更细、扩容更平滑"],
      ["海外长效静态资源", "69 个海外国家/地区独享静态机房（¥40/月起）与独享静态住宅 ISP（¥80/月起），不限流量", "提供部分海外独享静态与长效代理选项", "69 国清单公开透明，批量最高享 8 折与阶梯低价"],
      ["工程文档与公开监控", "公开 /status/ 90 天欧美亚链路监控 + 10 个海外爬虫/yt-dlp 完整案例 + 4 个免费在线计算工具", "提供完善的中文 API 文档与企业服务体系", "123Proxy 的文档、基准与工具均围绕海外目标场景打造"],
      ["企业对公付款与合规", "粤 ICP 备主体，支持对公转账与增值税发票；明确要求爬虫部署在海外环境、不支持 VPN", "国内正规企业主体，支持对公转账与开票", "两家均满足国内企业财务合规，可按“国内 / 海外”业务线清晰拆分采购"]
    ],
    whenChoose123: "你的抓取目标 100% 位于海外（欧美、日韩、东南亚、全球公开站），且需要大池 8000万+ 海外住宅、低至 ¥270/月的海外并发不限流量、不限量住宅端口或 10Gbps+ AI 数据高带宽。",
    whenChooseCompetitor: "你的核心任务需要爬取中国大陆境内公开网站（需要国内各省市出口 IP），或希望在一个国内供应商账号下以国内代理为主、少量附带海外请求。",
    migrationGuide: "很多中大型研发团队会采取“国内业务线 + 海外业务线分池采购”策略：海外爬虫部署在海外云服务器并接入 123Proxy 固定网关，先通过动态免费测试对比欧美/日韩目标站点的实测成功率与吞吐。",
    faqs: [
      ["123Proxy 真的完全不提供国内代理 IP 吗？", "是的。123Proxy 专注海外代理 IP 基础设施，不提供中国大陆境内代理 IP，且爬虫程序需要部署在海外网络环境，也不支持任何 VPN 或翻墙功能。"],
      ["同样支持国内对公开票，为什么海外大流量任务推荐专门评估 123Proxy？", "海外目标站点（尤其欧美电商、视频平台、代码仓库与大模型语料源）对海外住宅池覆盖、跨境聚合带宽与高并发轮换要求极高。123Proxy 把全部 200Gbps+ 网络、8000万+ 住宅池与 10Gbps+ 高带宽能力集中投入在海外链路。"],
      ["海外服务器访问 123Proxy 网关延迟高吗？", "123Proxy 固定网关及欧美亚核心节点面向海外云环境优化，建议将爬虫部署在目标区域相近的海外云服务器（如美国、欧洲、新加坡或日本节点）以获得最低 RTT 延迟。"],
      ["能否先拿海外业务样本做免费测试？", "可以。隧道代理（5 线程 4h / 800MB）、隧道住宅（200MB）与不限量动态住宅（5 端口 2h）均支持免费测试；TB 级 AI 下载可申请高带宽 PoC。"]
    ]
  }),

  compareScrapingApiVsProxy: {
    key: "compare-scraping-api-vs-proxy",
    kind: "compare",
    output: "compare/scraping-api-vs-proxy/index.html",
    route: "/compare/scraping-api-vs-proxy/",
    breadcrumbParent: { name: "选型与对比", href: "/compare/" },
    name: "网页抓取 API vs 自建爬虫代理（2027）",
    serviceType: "网页抓取 API 与自建代理爬虫架构成本对比",
    title: "网页抓取 API vs 自建爬虫代理怎么选（2027）？百万到亿级请求成本拐点分析 | 123Proxy",
    keywords: "网页抓取API vs 代理IP,Scraping API成本对比,自建爬虫代理成本,2027爬虫架构选型,不限流量代理性价比",
    description: "2027 客观对比托管网页抓取 API（按成功请求/积分计费）与自建爬虫 + 123Proxy 代理 IP 的总拥有成本（TCO），量化拆解 10万、100万、1000万与 1亿次请求拐点。",
    h1: "网页抓取 API vs 自建爬虫代理（2027）：何时托管，何时自建？",
    lead: "托管抓取 API（按请求或 Credit 计费）上手极快，但请求量一旦跨过每月几百万次，单次积分费用就会成倍超过自建爬虫加不限流量代理。本页结合人民币 TCO 模型，帮你算清两者的真实拐点。",
    primaryCta: { label: "阅读 2027 TCO 成本基准报告", href: "/benchmarks/scraping-api-vs-proxy-tco-2027/", external: false, icon: "bar-chart-3" },
    secondaryCta: { label: "打开代理带宽与成本计算器", href: "/tools/bandwidth-cost-calculator/", external: false, icon: "calculator" },
    points: [
      "拆解按请求积分 vs 不限流量并发",
      "计入海外服务器与工程维护人力",
      "区分常规 HTML 与 JS 渲染/视频下载",
      "给出混合架构最佳实践"
    ],
    panelTitle: "架构拐点一句话结论",
    panelBadge: "2027 架构对比",
    heroFacts: [
      ["< 50万 次/月（极少人力）", "托管抓取 API 或按流量住宅均划算"],
      ["100万–1,000万 次/月", "自建爬虫 + 隧道并发省 60%–85%"],
      ["浏览器渲染高频任务", "Playwright + 不限量端口 ¥600/月起"],
      ["YouTube 元数据/字幕", "直接评估 123Proxy YouTube 爬虫 API"]
    ],
    metrics: [
      ["¥270/月起", "5 并发不限流量，可跑数百万轻量请求"],
      ["10x–25x", "托管 API JS 渲染积分常见倍率放大"],
      ["60%–85%", "千万级请求自建代理架构常见省幅"],
      ["混合架构", "常规走代理 + 特定源用专有 API"]
    ],
    navLinks: [
      ["#comparison", "核心维度对照"],
      ["#scenarios", "按请求规模选型"],
      ["#code", "极简自建代理基线"],
      ["#faq", "架构常见问题"],
      ["#related", "基准研究与工具"]
    ],
    tableTitle: "托管网页抓取 API vs 自建爬虫 + 123Proxy 代理全维度对比",
    tableIntro: "对比两者在计费结构、JS 渲染倍率、大文件媒体下载、解析可控性与企业数据安全上的核心差异：",
    tableHeaders: ["对比维度", "托管网页抓取 API（按请求/积分）", "自建爬虫 + 123Proxy 代理 IP", "成本与工程影响"],
    tableRows: [
      ["计费方式", "按次或按 Credit 积分；启用住宅 IP 或 JS 渲染常消耗 5–25 倍积分", "按并发线程（¥270/月起）、按端口（¥600/月起）、按流量（¥3/GB 起）或 10Gbps+ 高带宽", "请求量大或需 JS 渲染时，积分倍率会令月账单陡增"],
      ["100万 次常规 HTML 公开页", "按约 ¥1–¥5 / 千次估算，约 ¥1,000–¥5,000/月（含渲染更高）", "5–10 并发隧道（¥270–¥540/月）+ 轻量海外云主机（约 ¥150/月）", "百万级起自建代理即开始展现显著成本优势"],
      ["1,000万 次以上持续爬取", "常见月账单达数万至十余万元人民币", "50–100 并发隧道（¥2,700–¥4,950/月）+ 云服务器，总成本高度可控", "规模越大，不限流量并发/端口的边际成本越低"],
      ["大体积视频、音频与图片下载", "大多数网页抓取 API 不适合传输百 MB 级视频流或按流量二次加价", "123Proxy 高带宽代理 IP（10Gbps+ 不限流量）原生适配 yt-dlp / img2dataset", "多模态 AI 数据下载几乎只能走高带宽代理架构"],
      ["自定义解析、缓存与数据主权", "受限于厂商返回格式与黑盒调度，敏感业务逻辑需经第三方解析层", "请求链路、增量去重、缓存策略与对象存储完全自主掌控", "对数据质量验收和定制字段要求高的团队更适合自建"],
      ["特定高复杂度公开源", "开箱即用，减少初期开发与维护投入", "123Proxy 同时提供 YouTube 爬虫 API 与企业定制爬虫交付，可与代理混用", "常规站点自建 + 特殊源按需调用专有 API 是最优解"]
    ],
    tableNote: "上述托管抓取 API 成本区间基于 2026–2027 行业主流按请求/积分定价模型估算，详细 TCO 敏感性分析见 /benchmarks/scraping-api-vs-proxy-tco-2027/。",
    workloadsTitle: "按月请求量与团队配置做架构拍板",
    workloadsIntro: "结合开发人力成本与月请求规模，三档最常见的落地路线如下：",
    workloads: [
      { index: "01", title: "轻量验证期（< 30万请求/月）", text: "若无专职爬虫工程师且目标极少，可先用低门槛方案快速验证业务价值；若已有 Python/Node.js 基础，用 123Proxy 隧道住宅（1GB ¥20 起）成本同样极低。", meta: "低门槛验证：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
      { index: "02", title: "成长与规模化期（100万–1亿请求/月）", text: "Scrapy / Go Colly 搭配隧道代理按并发线程（¥270–¥4,950/月），Playwright 集群搭配不限量动态住宅端口（¥600/月起），把单请求成本压到分毫级。", meta: "完整模型：2027 TCO 基准报告", href: "/benchmarks/scraping-api-vs-proxy-tco-2027/", linkLabel: "查看 TCO 测算细节" },
      { index: "03", title: "YouTube 公开数据与企业整包需求", text: "只需公开视频元数据、字幕与评论且不想维护解析器时，直接使用 123Proxy YouTube 爬虫 API；需整套数据交付可评估企业爬虫服务。", meta: "专有接口与交付：YouTube API", href: "/ai-youtube-api.html", linkLabel: "了解 YouTube 爬虫 API" }
    ],
    codeTitle: "25 行异步 Python + 123Proxy 隧道并发即可替代昂贵抓取 API",
    codeIntro: "使用 `httpx` / `asyncio` 配合信号量精确控制同时在途请求数，把 10 并发或 50 并发线程隧道吃满而不产生额外按次积分费用。",
    codeLabel: "Python asyncio + httpx · 受控并发不限流量抓取模板",
    codeBadge: "Self-Hosted Crawler",
    code: `import asyncio
import os
import httpx

PROXY_URL = f"http://{os.environ['PROXY_USER']}:{os.environ['PROXY_PASS']}@proxy.123proxy.cn:36923"
CONCURRENCY = 10  # 对齐购买的隧道并发线程数

async def fetch(client: httpx.AsyncClient, sem: asyncio.Semaphore, url: str) -> tuple[str, int, int]:
    async with sem:
        resp = await client.get(url, timeout=20.0)
        return url, resp.status_code, len(resp.content)

async def main(urls: list[str]) -> None:
    sem = asyncio.Semaphore(CONCURRENCY)
    async with httpx.AsyncClient(proxy=PROXY_URL, follow_redirects=True) as client:
        results = await asyncio.gather(*(fetch(client, sem, u) for u in urls), return_exceptions=True)
    for item in results:
        print(item)

if __name__ == "__main__":
    asyncio.run(main(["https://quotes.toscrape.com/page/1/", "https://books.toscrape.com/"]))`,
    codeNotes: [
      "并发信号量与购买的隧道线程数对齐，可把不限流量套餐吞吐发挥到极致同时避免 429 超限",
      "配合 ETag / If-Modified-Since 或本地去重，可进一步削减无效抓取与服务器开销",
      "需要完整 Scrapy、Playwright 或 Go Colly 工程代码，请访问开发者中心 10 个完整案例"
    ],
    codeCtaHref: "/developers/examples/",
    codeCtaLabel: "查看 10 个完整可运行自建爬虫案例",
    faqIntro: "澄清自建代理爬虫与托管抓取 API 在维护成本、渲染开销与混合架构上的常见疑问。",
    faqs: [
      ["自建爬虫加上工程师人力，真的比买抓取 API 便宜吗？", "如果每月只有几万次请求，工程师维护时间可能高于 API 费用；但一旦超过 100万–300万次/月（尤其需要 JS 渲染或住宅出口），托管 API 动辄数万元/月的账单远高于自建代理 + 轻量维护的 TCO。"],
      ["为什么托管 API 开启 JS 渲染后成本会暴涨 5–25 倍？", "托管厂商需要在服务端为你启动无头浏览器并承担高 CPU/内存与大流量开销，因此通常将单次渲染请求折算为 5–25 个积分。自建 Playwright + 123Proxy 不限量动态住宅端口（¥600/月起）可彻底消除按次积分放大。"],
      ["我可以常规站点自建代理，同时对 YouTube 使用现成 API 吗？", "完全可以。123Proxy 同时提供标准/高带宽代理 IP 与 YouTube 爬虫 API（REST/JSON + Webhook + S3/OSS/GCS 交付），非常适合混合架构。"],
      ["如何提前估算我这套自建方案需要买多少并发线程或多少端口？", "直接使用 /tools/concurrency-port-calculator/ 输入日抓取量、平均响应延迟与引擎类型（HTTP 或浏览器），即可得到推荐档位与人民币月费。"]
    ],
    relatedTitle: "延伸阅读：TCO 基准、带宽研究与在线计算器",
    relatedIntro: "用量化数据和交互工具进一步校验你的爬虫总拥有成本。",
    ctaTitle: "想测算你的抓取 API 账单迁移自建代理后能省多少？",
    ctaText: "把当前月请求量、目标类型与渲染占比发给 123Proxy 技术方案专家，免费出具架构对照建议并开通动态免费测试。"
  },

  compareStaticIspVsDcVsRes: {
    key: "compare-static-isp-vs-datacenter-vs-residential",
    kind: "compare",
    output: "compare/static-isp-vs-datacenter-vs-residential/index.html",
    route: "/compare/static-isp-vs-datacenter-vs-residential/",
    breadcrumbParent: { name: "选型与对比", href: "/compare/" },
    name: "静态住宅 ISP vs 静态机房 vs 动态住宅（2027）",
    serviceType: "长效静态住宅 ISP、静态数据中心与动态住宅代理深度对比",
    title: "长效静态住宅 ISP vs 静态机房 vs 动态住宅代理对比（2027）| 123Proxy",
    keywords: "静态住宅ISP代理,静态机房代理vs静态住宅,动态住宅vs静态住宅,独享静态IP价格,69国静态代理",
    description: "2027 深入对比 123Proxy 三类核心海外 IP 身份：长效静态住宅 ISP（¥80/月起）、长效静态数据中心（¥40/月起）与动态隧道住宅（¥3/GB 起），拆解出口信誉、协议认证、不限流量与适用场景。",
    h1: "长效静态住宅 ISP vs 静态机房 vs 动态住宅代理：2027 全维度选型指南",
    lead: "同样标着“住宅”或“静态”，底层 ASN 归属、出口是否轮换、是否按流量扣费以及认证协议完全不同。本页基于 123Proxy 真实规格，帮你一次分清 ¥40 静态机房、¥80 静态住宅 ISP 与 ¥3/GB 动态住宅的精准分工。",
    primaryCta: { label: "查看三类产品 44 档公开价", href: "/pricing.html#published-tiers", external: false, icon: "tag" },
    secondaryCta: { label: "免费测试动态住宅代理", href: registerUrl, external: true, icon: "flask-conical" },
    points: [
      "清晰区分真实住宅 ISP 与机房 ASN",
      "69 国独享静态全线不限流量",
      "明确静态仅 HTTP 账密认证边界",
      "附多月 9 折 / 8 折批量单价对照"
    ],
    panelTitle: "三类 IP 身份速查",
    panelBadge: "ISP / 机房 / 动态",
    heroFacts: [
      ["长效静态代理（机房）", "¥40/月起（千 IP 低至 ¥20），固定不限流"],
      ["长效静态住宅（ISP）", "¥80/月起（500 IP 低至 ¥40），真实住宅 ASN"],
      ["隧道住宅代理（动态）", "1GB ¥20 起（万 GB ¥3/GB），8000万+ 池"],
      ["协议与测试边界", "静态仅 HTTP 账密无测试；动态全协议可免费测"]
    ],
    metrics: [
      ["¥40/IP 起", "69 国独享静态数据中心（不限流量）"],
      ["¥80/IP 起", "69 国独享静态住宅 ISP（不限流量）"],
      ["69 / 190+", "静态覆盖 69 国 · 动态覆盖 190+ 国"],
      ["9折 / 8折", "季付 9 折 · 半年及年付享 8 折"]
    ],
    navLinks: [
      ["#comparison", "三类核心参数对比"],
      ["#scenarios", "按业务特征对号入座"],
      ["#code", "静态直连 vs 动态网关代码"],
      ["#faq", "常见误区与问答"],
      ["#related", "更多选型与工具"]
    ],
    tableTitle: "长效静态住宅 ISP vs 长效静态机房 vs 动态隧道住宅参数对照",
    tableIntro: "下表所有价格、覆盖国家数、协议与认证边界均与 123Proxy 控制台及 /catalog.json 保持一致：",
    tableHeaders: ["对比项", "长效静态代理（数据中心）", "长效静态住宅（ISP）", "隧道住宅代理（动态）"],
    tableRows: [
      ["底层 IP 归属与网络身份", "独享固定数据中心（机房）ASN", "独享固定真实海外住宅 ISP 网络身份", "8000万+ 全球真实动态住宅 IP 池"],
      ["出口轮换与持久性", "整个套餐有效期内固定不变，不轮换", "整个套餐有效期内固定不变，不轮换", "默认每次轮换，或通过 SESSION 保持 1–120 分钟"],
      ["覆盖国家与地区", "69 个国家和地区（提取时任选）", "69 个国家和地区（提取时任选）", "190+ 国家和地区（用户名指定小写国家码）"],
      ["计费方式与月付参考价", "按固定 IP 数不限流量：1 IP ¥40/月起至 1,000 IP ¥20,000（低至 ¥20/IP）", "按固定 IP 数不限流量：1 IP ¥80/月起至 500 IP ¥20,000（低至 ¥40/IP）", "仅按实际传输流量：1GB ¥20 起至 10,000GB ¥30,000（低至 ¥3/GB）"],
      ["带宽与流量限制", "方案内不限累计流量，单 IP 带宽 5–10Mbps", "方案内不限累计流量，单 IP 带宽 5–10Mbps", "按已购 GB 扣减，不限制请求次数与并发连接"],
      ["接入方式与支持协议", "分配链接提取固定 IP 后直连；仅 HTTP + 代理账密（不支持套餐 IP 白名单）", "分配链接提取固定 IP 后直连；仅 HTTP + 代理账密（不支持套餐 IP 白名单）", "固定网关 residential.123proxy.cn:33000；HTTP(S) / SOCKS5；账密或白名单"],
      ["免费测试与多月折扣", "不提供免费测试；3 个月 9 折、6/12 个月 8 折", "不提供免费测试；3 个月 9 折、6/12 个月 8 折", "提供 200MB 免费测试；3 个月 9 折、6/12 个月 8 折"]
    ],
    tableNote: "提示：两类长效静态产品不支持“123Proxy 套餐 IP 白名单鉴权”，但因为分配给你的出口 IP 独享固定，可以安全登记到第三方合作系统或目标 API 的来源 IP 白名单中。",
    workloadsTitle: "三类典型业务场景该选哪一种？",
    workloadsIntro: "判断的核心只有两个问题：需要“固定同一出口”还是“海量出口轮换”？目标站点对“机房 ASN”是否敏感？",
    workloads: [
      { index: "01", title: "企业 API 白名单与定时接口同步", text: "对方接口只校验来源 IP 是否在登记白名单中、不排斥机房 ASN，且长期持续传输数据不想按 GB 付费——直接选长效静态代理（¥40/月起），性价比最高。", meta: "推荐：长效静态代理", href: "/static-datacenter-proxy.html", linkLabel: "查看长效静态代理" },
      { index: "02", title: "长期固定海外住宅身份与多周连续会话", text: "既要求整个月保持同一个国家/地区的固定出口不变，又需要真实住宅 ISP 归属降低风控触发率，且方案内不限流量——选长效静态住宅（¥80/月起）。", meta: "推荐：长效静态住宅", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" },
      { index: "03", title: "大规模公开网页/电商/SERP 并发爬取", text: "单个固定 IP 无法承受高并发公网爬取，极易触发单 IP 限流。大范围多国网页抓取请用 8000万+ 池的隧道住宅代理（或高频不限流量隧道代理）。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" }
    ],
    codeTitle: "静态直连 vs 动态住宅网关的接入代码差异",
    codeIntro: "静态产品需先调用控制台生成的“分配链接”获取 `IP:PORT:USER:PASS` 后直连（切勿把分配链接直接当代理地址）；动态住宅直接连接固定网关即可。",
    codeLabel: "Python · 静态直连（HTTP 账密）与动态住宅网关接入对照",
    codeBadge: "Static vs Dynamic",
    code: `import os
import requests

# 方式 A：长效静态代理 / 长效静态住宅（直连分配的固定 IP，仅 HTTP 协议与账密）
# 注意：静态分配链接仅用于提取 IP:PORT:USER:PASS，每次调用会消耗可提额度
static_host = os.environ["STATIC_PROXY_HOST"]  # 例如控制台分配返回的固定 IP:PORT
static_user = os.environ["STATIC_PROXY_USER"]
static_pass = os.environ["STATIC_PROXY_PASS"]
static_proxy = f"http://{static_user}:{static_pass}@{static_host}"

# 方式 B：隧道住宅代理（固定网关 + 小写国家码 + 15 分钟 SESSION）
dyn_user = os.environ["RESIDENTIAL_USER"]  # 示例: user-sess_a8F3kP9xQ2mL_15+us
dyn_pass = os.environ["RESIDENTIAL_PASS"]
dyn_proxy = f"http://{dyn_user}:{dyn_pass}@residential.123proxy.cn:33000"

for name, url in [("长效静态", static_proxy), ("动态住宅", dyn_proxy)]:
    r = requests.get("https://httpbin.org/ip", proxies={"http": url, "https": url}, timeout=20)
    print(name, r.status_code, r.json())`,
    codeNotes: [
      "两类长效静态产品返回文本列表后请妥善持久化保存，避免重复调用分配链接造成额度消耗",
      "静态代理单 IP 带宽 5–10Mbps 且不限流量，适合稳定长会话而非单 IP 暴力高并发爬取",
      "使用在线工具 /tools/proxy-auth-builder/ 可一键校验静态 IP:PORT:USER:PASS 格式并生成多语言代码"
    ],
    codeCtaHref: "/tools/proxy-auth-builder/",
    codeCtaLabel: "打开在线代理鉴权与代码生成器",
    faqIntro: "澄清长效静态代理与动态住宅在协议、独享性、白名单与续费上的高频疑问。",
    faqs: [
      ["长效静态住宅支持 SOCKS5 协议吗？", "不支持。123Proxy 长效静态代理与长效静态住宅仅支持 HTTP 协议与分配的代理账密认证；如果程序强依赖 SOCKS5，请选用隧道代理、隧道住宅代理或不限量动态住宅。"],
      ["长效静态代理和静态住宅可以续费保留原来的固定 IP 吗？", "只要在套餐到期前及时在控制台续费，可在有效期内持续保持原有固定出口 IP；过期释放后将无法保证找回同一 IP。"],
      ["买 10 个静态住宅 IP 可以分别选 10 个不同国家吗？", "可以。123Proxy 购买套餐时不锁定地区，你可以在控制台分配提取时分别从 69 个支持国家和地区清单中为每个固定 IP 选择所需地区。"],
      ["为什么长效静态产品不提供免费测试？", "长效静态 IP 属于独享固定资源，一旦分配即独占使用期无法简单回收复测，因此不提供免费测试；最低支持 1 IP 起购（机房 ¥40、住宅 ISP ¥80），可极低成本直接实测。"]
    ],
    relatedTitle: "相关产品指南、对比与工程工具",
    relatedIntro: "深入阅读静态代理接入手册或用在线工具生成可直接运行的代码。",
    ctaTitle: "需要批量采购 69 国独享静态机房或静态住宅 ISP？",
    ctaText: "批量档位低至 ¥20/IP（机房）与 ¥40/IP（静态住宅），季付 9 折、半年/年付 8 折，支持国内企业对公转账与开票。"
  },

  compareBestUnlimited2027: {
    key: "compare-best-unlimited-2027",
    kind: "compare",
    output: "compare/best-unlimited-proxy-2027/index.html",
    route: "/compare/best-unlimited-proxy-2027/",
    breadcrumbParent: { name: "选型与对比", href: "/compare/" },
    name: "2027 不限流量海外代理 IP 选型榜",
    serviceType: "2027 不限流量海外代理 IP 架构与选型指南",
    title: "2027 不限流量海外代理 IP 选型指南：按并发线程 / 端口 / 10Gbps+ 高带宽实测对比 | 123Proxy",
    keywords: "2027不限流量代理IP,不限流量海外代理推荐,不限量动态住宅代理,按并发不限流量代理,10Gbps高带宽代理",
    description: "2027 年度不限流量海外代理 IP 工程选型指南：彻底拆解市场上“真不限流”与“隐性限速”陷阱，横向对比按并发线程、按端口不限量、独享静态与 10Gbps+ AI 高带宽四种不限流量模式。",
    h1: "2027 不限流量海外代理 IP 选型指南：四种真实不限流量模式深度拆解",
    lead: "市面上标榜“不限流量”的海外代理形态各异，真正决定你吞吐上限和单位成本的，是底层的约束口径（并发线程、端口带宽、单 IP 速率还是项目聚合带宽）。本页用工程视角为你盘清 2027 年四类不限流量方案的真实天花板与适用场景。",
    primaryCta: { label: "计算你的最优不限流量方案", href: "/tools/bandwidth-cost-calculator/", external: false, icon: "calculator" },
    secondaryCta: { label: "阅读 2027 每 TB 成本基准", href: "/benchmarks/cost-per-tb-2027/", external: false, icon: "bar-chart-3" },
    points: [
      "拆穿“无限速”营销话术，明确四大约束口径",
      "覆盖 HTTP 代码、Playwright 与 AI 视频三大场景",
      "全部基于 123Proxy 公开人民币阶梯价测算",
      "支持动态免费测试与 10Gbps+ PoC 验证"
    ],
    panelTitle: "2027 四类不限流量速配",
    panelBadge: "2027 年度指南",
    heroFacts: [
      ["HTTP 高频代码爬虫", "隧道并发线程（5–500 线程，¥270/月起）"],
      ["浏览器自动化集群", "不限量动态住宅（5–500 端口，¥600/月起）"],
      ["固定出口长会话", "长效静态机房 ¥40 / 住宅 ISP ¥80 起"],
      ["10TB+ AI 多模态", "高带宽代理 IP（单项目 10Gbps+ 定制池）"]
    ],
    metrics: [
      ["¥270/月起", "最低门槛不限流量隧道并发"],
      ["¥600/月起", "每端口不限并发不限量住宅"],
      ["10Gbps+", "单项目聚合高带宽能力"],
      ["200Gbps+", "全网聚合带宽基础设施"]
    ],
    navLinks: [
      ["#comparison", "四类不限流量横向对比"],
      ["#scenarios", "避坑与场景推荐"],
      ["#code", "吞吐压测基准脚本"],
      ["#faq", "不限流量常见问题"],
      ["#related", "相关研究与计算器"]
    ],
    tableTitle: "2027 四类不限流量海外代理核心约束、吞吐上限与价格对比",
    tableIntro: "选不限流量代理一定要先看清“不限的是什么，限制的是什么”，避免买回不适配自己爬虫引擎的套餐：",
    tableHeaders: ["不限流量模式", "代表产品", "真实约束口径", "起步与公开月价（CNY）", "单月典型吞吐定位", "最佳适配引擎"],
    tableRows: [
      ["按并发线程不限流量", "123Proxy 隧道代理", "同时在途请求数（5–500 线程）", "5 线程 ¥270/月起至 500 线程 ¥22,500/月", "百万至数亿轻量网页/API 请求", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["按端口与带宽不限流量", "123Proxy 不限量动态住宅", "端口数量（5–500 端口）与单端口带宽（5–100Mbps）", "5 端口 ¥600/月起至 500 端口 ¥18,000/月", "长期运行的浏览器节点与富媒体页面", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["按固定独享 IP 不限流量", "123Proxy 长效静态 / 静态住宅", "固定 IP 数量与单 IP 带宽（5–10Mbps）", "机房 ¥40/IP 起；住宅 ISP ¥80/IP 起", "长期固定白名单同步与稳定身份会话", { label: "查看静态住宅", href: "/static-residential-proxy.html" }],
      ["按项目聚合带宽不限流量", "123Proxy 高带宽代理 IP", "单项目聚合带宽（10Gbps+）与定制代理池", "按目标站点与周期项目制报价", "10TB 至数百 TB 视频/图片/代码语料", { label: "查看高带宽代理", href: "/high-bandwidth-proxy.html" }]
    ],
    tableNote: "注：所有不限流量模式均须严格遵循目标公开站点访问边界与礼貌限速原则；严禁用于 DDoS、恶意发包或任何违法用途（详见 /compliance/）。",
    workloadsTitle: "2027 选购不限流量代理最常见的三个避坑法则",
    workloadsIntro: "提前避开以下三个高频错配，往往能在上线前直接省下 50% 以上预算：",
    workloads: [
      { index: "01", title: "避坑一：用按并发线程跑无头浏览器", text: "Playwright / Selenium 打开单个现代网页会同时发起 10–20 个并发子请求，瞬间吃光低档并发线程；浏览器集群请优先选每端口不限并发的不限量动态住宅。", meta: "实测分析：Playwright vs HTTP 带宽基准", href: "/benchmarks/playwright-vs-http-bandwidth-2027/", linkLabel: "查看浏览器带宽基准" },
      { index: "02", title: "避坑二：只看便宜的固定 IP 当高并发轮换池用", text: "独享静态 IP 单口带宽 5–10Mbps 且不自动轮换，拿去做全网高频爬取极易触发单 IP 429；高频轮换请用隧道代理或高带宽定制池。", meta: "架构对照：静态 ISP vs 动态住宅", href: "/compare/static-isp-vs-datacenter-vs-residential/", linkLabel: "查看静态与动态分工" },
      { index: "03", title: "避坑三：10TB+ 视频/图片任务用按 GB 住宅硬扛", text: "10TB 净视频加上 20% 分片重试约 12,288GB，即便按最低 ¥3/GB 也要 ¥36,864 且线性放大；TB 级多模态下载应第一时间评估 10Gbps+ 高带宽项目。", meta: "在线测算：视频下载成本测算器", href: "/compare/video-download-proxy-cost/", linkLabel: "打开视频带宽测算器" }
    ],
    codeTitle: "评估不限流量代理前，用 15 行代码测算你的稳态 Mbps 与 QPS",
    codeIntro: "根据 Little's Law（所需并发 ≈ 目标 QPS × 平均响应时间秒数），先测目标站点的真实响应时间与单页字节，再决定买并发、买端口还是上高带宽。",
    codeLabel: "Python · 目标站点稳态延迟与单页体积采样脚本",
    codeBadge: "Throughput Estimator",
    code: `import os
import time
import requests

proxy_url = f"http://{os.environ['PROXY_USER']}:{os.environ['PROXY_PASS']}@proxy.123proxy.cn:36923"
proxies = {"http": proxy_url, "https": proxy_url}
urls = ["https://quotes.toscrape.com/page/1/"] * 10

times, sizes = [], []
for url in urls:
    t0 = time.perf_counter()
    r = requests.get(url, proxies=proxies, timeout=(10, 25))
    if r.status_code == 200:
        times.append(time.perf_counter() - t0)
        sizes.append(len(r.content))

avg_s = sum(times) / max(len(times), 1)
avg_kb = (sum(sizes) / max(len(sizes), 1)) / 1024
print(f"平均耗时 {avg_s:.2f}s | 平均响应 {avg_kb:.1f}KB | 单线程稳态 ≈ {1/avg_s:.2f} QPS")
print(f"按 50 并发线程持续跑 30 天估算传输 ≈ {(50/avg_s)*avg_kb*86400*30/(1024*1024):.1f} GB")`,
    codeNotes: [
      "HTTP 轻量 HTML 平均体积 40–150KB 时，按并发线程跑满月可折算成极低单 GB 成本",
      "若需直接带入重试率、浏览器子请求与 123Proxy 全档位价格自动比选，请打开在线计算器",
      "三类动态产品均可免费测试，先拿真实目标 URL 采样再下单"
    ],
    codeCtaHref: "/tools/concurrency-port-calculator/",
    codeCtaLabel: "打开在线并发线程与端口换算器",
    faqIntro: "回答关于不限流量代理吞吐上限、公平使用与多月优惠的常见问题。",
    faqs: [
      ["隧道代理 50 并发线程一个月最多能跑多少流量？", "隧道代理按并发线程套餐不限制累计传输字节，实际月吞吐取决于目标站点响应速度与单页体积。例如平均响应 1 秒、单页 120KB 时，50 并发全天满载约 50 QPS，日传输约 495GB、月传输可达十余 TB。"],
      ["不限量动态住宅的“每端口不限并发”和“3–30 分钟轮转”是什么意思？", "每个已购端口在 3–30 分钟设定周期内保持同一个住宅出口 IP，且该端口内不限制同时发起的请求线程数与累计流量（受所选 5–100Mbps 端口带宽约束），到期后自动轮转下一个住宅 IP。"],
      ["如果我的任务每天只在高峰期跑 2 小时，需要买不限流量吗？", "不一定。如果月总流量低于 50–100GB 且全天大部分时间闲置，按实际传输流量购买隧道住宅代理（1GB ¥20 起，100GB ¥800）往往更经济，不为空闲时段付费。"],
      ["123Proxy 的不限流量方案支持多月折扣吗？", "支持。隧道代理与不限量动态住宅均支持 3 个月 9 折、6 个月 8 折（亦支持短期 1 周/1 天灵活测试档位）；长效静态支持 3 个月 9 折、6/12 个月 8 折。"]
    ],
    relatedTitle: "延伸研究：2027 成本基准与在线选型工具",
    relatedIntro: "结合量化数据报告与实时计算器完成最终预算拍板。",
    ctaTitle: "不确定哪一种不限流量模式最匹配你的爬虫负载？",
    ctaText: "申请动态免费测试亲测目标站点，或直接联系 123Proxy 技术方案专家免费做吞吐与预算评估。"
  }
};

export const comparePhase2Order = [
  "compareHub",
  "compareBrightData",
  "compareOxylabs",
  "compareDecodo",
  "compareIproyal",
  "compareSoax",
  "compareNetnut",
  "compareWebshare",
  "compareIpidea",
  "compare922proxy",
  "compareKuaidaili",
  "compareScrapingApiVsProxy",
  "compareStaticIspVsDcVsRes",
  "compareBestUnlimited2027"
];

export const comparePhase2Links = [
  { href: "/compare/", title: "2027 代理对比与选型中心", desc: "16 篇海外代理竞品测评、不限流量与架构对比全量入口" },
  { href: "/compare/123proxy-vs-bright-data/", title: "123Proxy vs Bright Data", desc: "CNY 对公开票、不限流量与高带宽 vs 全栈企业套件" },
  { href: "/compare/123proxy-vs-oxylabs/", title: "123Proxy vs Oxylabs", desc: "透明起步价、中文支持与 10Gbps+ vs 欧美企业合约" },
  { href: "/compare/123proxy-vs-decodo/", title: "123Proxy vs Decodo", desc: "高频并发与不限量端口 vs 中小流量自助住宅" },
  { href: "/compare/123proxy-vs-iproyal/", title: "123Proxy vs IPRoyal", desc: "持续吞吐不限流量与高带宽 vs 永不过期小流量" },
  { href: "/compare/123proxy-vs-soax/", title: "123Proxy vs SOAX", desc: "零门槛不限流量吞吐 vs 城市/ASN 精细过滤" },
  { href: "/compare/123proxy-vs-netnut/", title: "123Proxy vs NetNut", desc: "1 IP 起购静态 ISP 与透明公开价 vs 高起订量合约" },
  { href: "/compare/123proxy-vs-webshare/", title: "123Proxy vs Webshare", desc: "8000万+ 住宅与 100% 独享静态 vs 低价共享机房" },
  { href: "/compare/123proxy-vs-ipidea/", title: "123Proxy vs IPIDEA", desc: "44 档明码 CNY 价、隧道并发与 AI 高带宽对比" },
  { href: "/compare/123proxy-vs-922proxy/", title: "123Proxy vs 922 S5 Proxy", desc: "云端固定网关自动化爬虫 vs 客户端单 IP 提取" },
  { href: "/compare/123proxy-vs-kuaidaili/", title: "123Proxy vs 快代理（海外）", desc: "纯海外 200Gbps+ 网络与 AI 高带宽 vs 国内+海外综合" },
  { href: "/compare/scraping-api-vs-proxy/", title: "抓取 API vs 自建代理（2027）", desc: "百万到亿级请求按积分 API 与不限流量代理拐点" },
  { href: "/compare/static-isp-vs-datacenter-vs-residential/", title: "静态住宅 ISP vs 机房 vs 动态", desc: "¥40 机房、¥80 静态 ISP 与 ¥3/GB 动态住宅精准分工" },
  { href: "/compare/best-unlimited-proxy-2027/", title: "2027 不限流量代理选型指南", desc: "并发线程、端口、独享静态与 10Gbps+ 高带宽全拆解" }
];
