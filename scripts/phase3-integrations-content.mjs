const registerUrl = "https://console.123proxy.cn/register.html";

function buildIntegrationPage({
  key,
  slug,
  toolName,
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
    key: `integration-${key}`,
    kind: "integration",
    output: `integrations/${slug}/index.html`,
    route: `/integrations/${slug}/`,
    breadcrumbParent: { name: "2027 框架集成", href: "/integrations/" },
    name,
    serviceType: `${toolName} 接入 123Proxy 海外代理 IP 工程指南`,
    title,
    keywords,
    description,
    h1,
    lead,
    primaryCta: { label: "申请免费测试动态代理", href: registerUrl, external: true, icon: "flask-conical" },
    secondaryCta: { label: "在线生成鉴权与代码", href: "/tools/proxy-auth-builder/", external: false, icon: "terminal" },
    points: [
      "零私有 SDK 绑定，纯标准代理协议接入",
      "全部示例采用环境变量注入账密",
      "明确并发、超时与不限流量套餐匹配",
      "兼容海外 Linux / Docker / Kubernetes 环境"
    ],
    panelTitle: `${toolName} 代理接入速查`,
    panelBadge: badge,
    heroFacts,
    metrics,
    navLinks: [
      ["#comparison", "推荐代理与参数"],
      ["#scenarios", "工程调优要点"],
      ["#code", "完整接入示例"],
      ["#faq", "联调常见问题"],
      ["#related", "更多集成与工具"]
    ],
    tableTitle,
    tableIntro,
    tableHeaders: ["任务形态", "核心工程特征", "推荐 123Proxy 产品", "固定网关 / 接入方式", "公开起步价（CNY）"],
    tableRows,
    tableNote: "接入前请确认抓取环境部署在海外网络，凭据通过环境变量注入（切勿硬编码至 Git），仅爬取依法可公开访问的海外数据。",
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
    faqIntro: `针对 ${toolName} 接入 123Proxy 时的协议兼容、并发控制与 407/429 排障进行解答。`,
    faqs,
    relatedTitle: "更多 2027 框架集成、代码案例与免费工具",
    relatedIntro: "查看其他爬虫与 AI 框架配置，或打开在线工具直接生成接入代码。",
    ctaTitle,
    ctaText
  };
}

export const phase3IntegrationPages = {
  integrationHub: {
    key: "integration-hub",
    kind: "collection",
    output: "integrations/index.html",
    route: "/integrations/",
    breadcrumbParent: null,
    name: "2027 爬虫与 AI 框架集成中心",
    serviceType: "2027 主流爬虫、AI Agent、多模态下载与容器化代理集成中心",
    title: "2027 爬虫与 AI 框架代理集成中心 - Crawl4AI、Firecrawl、Crawlee 与 K8s | 123Proxy",
    keywords: "Crawl4AI代理配置,Firecrawl代理IP,LangChain爬虫代理,Crawlee代理配置,img2dataset高带宽代理,K8s爬虫代理",
    description: "2027 123Proxy 现代工程与 AI 生态集成中心：提供 Crawl4AI、自托管 Firecrawl、LangChain/LlamaIndex RAG、Crawlee、httpx/aiohttp、img2dataset、Docker/Kubernetes、cURL/aria2 及多环境浏览器静态住宅完整配置指南。",
    h1: "2027 爬虫、AI Agent 与数据工程框架代理集成中心",
    lead: "123Proxy 全线兼容标准 HTTP(S) 与 SOCKS5 协议（两类长效静态仅支持 HTTP），无需安装任何专有客户端或 SDK。无论你是用 Crawl4AI/Firecrawl 给大模型喂 Markdown，还是在 Kubernetes 中调度高并发爬虫，本页均提供开箱即用的配置模板。",
    primaryCta: { label: "打开 6 语言鉴权代码生成器", href: "/tools/proxy-auth-builder/", external: false, icon: "terminal" },
    secondaryCta: { label: "查看开发者中心 10 个案例", href: "/developers/examples/", external: false, icon: "code-2" },
    points: [
      "覆盖 9 大 2027 AI 与云原生框架",
      "与开发者中心 10 个基础案例互补",
      "明示每个框架的最佳不限流量套餐",
      "全部提供可复制的环境变量配置模板"
    ],
    panelTitle: "固定网关速查",
    panelBadge: "9 篇 2027 集成指南",
    heroFacts: [
      ["隧道代理网关", "proxy.123proxy.cn:36923（并发不限流 ¥270起）"],
      ["隧道住宅网关", "residential.123proxy.cn:33000（190+ 国 ¥3/GB起）"],
      ["不限量住宅网关", "unlimit.residential.123proxy.cn:10253（5 端口 ¥600起）"],
      ["长效静态直连", "分配链接提取固定 IP:PORT:USER:PASS（仅 HTTP）"]
    ],
    metrics: [
      ["9 篇新集成", "覆盖 AI Agent、RAG、容器集群与多模态下载"],
      ["10 个基础案例", "联动 /developers/examples/ 全语言示例"],
      ["0 私有依赖", "纯标准 HTTP(S) / SOCKS5 环境变量直连"],
      ["5 分钟联调", "配合在线生成器与错误排查器快速跑通"]
    ],
    navLinks: [
      ["#comparison", "2027 框架集成目录"],
      ["#scenarios", "按框架类型选代理"],
      ["#code", "统一环境变量规范"],
      ["#faq", "集成常见问题"],
      ["#related", "开发文档与在线工具"]
    ],
    tableTitle: "2027 现代爬虫、AI 数据与容器框架集成目录（共 9 篇）",
    tableIntro: "点击任意框架进入完整配置参数、最优代理选型与可直接运行的生产模板：",
    tableHeaders: ["框架 / 工具", "典型用途", "首选 123Proxy 产品", "核心集成点", "查看指南"],
    tableRows: [
      ["Crawl4AI", "开源异步 LLM 网页转 Markdown 爬取", "不限量动态住宅 / 隧道代理", "BrowserConfig(proxy_config=...)", { label: "查看集成", href: "/integrations/crawl4ai-proxy/" }],
      ["Firecrawl（自托管）", "开源整站抓取与 LLM 结构化提取引擎", "隧道并发 + 不限量动态住宅", "PROXY_SERVER / PROXY_USERNAME 环境变量", { label: "查看集成", href: "/integrations/firecrawl-proxy/" }],
      ["LangChain / LlamaIndex", "AI Agent 与在线 RAG 知识检索加载器", "隧道代理 / 隧道住宅代理", "自定义 httpx / requests Loader 代理池", { label: "查看集成", href: "/integrations/langchain-llamaindex-rag/" }],
      ["Crawlee（Node.js / Python）", "现代队列爬虫与无头浏览器调度框架", "隧道并发 / 不限量动态住宅", "new ProxyConfiguration({ proxyUrls })", { label: "查看集成", href: "/integrations/crawlee-apify-proxy/" }],
      ["Python httpx / aiohttp", "高并发异步 HTTP 协程爬虫", "隧道代理（5–500 并发线程）", "asyncio.Semaphore 对齐购买线程数", { label: "查看集成", href: "/integrations/httpx-aiohttp-async/" }],
      ["img2dataset", "大规模 AI 多模态图像数据集构建", "高带宽代理 IP（10Gbps+）", "HTTP_PROXY / HTTPS_PROXY + 并发线程", { label: "查看集成", href: "/integrations/img2dataset-proxy/" }],
      ["Docker / Kubernetes", "分布式爬虫集群与 CronJob 弹性扩缩", "固定网关（全动态）+ Secret 注入", "K8s Secret + 出网白名单/账密双方案", { label: "查看集成", href: "/integrations/docker-kubernetes-crawler/" }],
      ["cURL / wget / aria2", "Shell 脚本与多连接大文件命令行下载", "隧道代理 / 高带宽代理 IP", "-x / --all-proxy 与分片断点续传", { label: "查看集成", href: "/integrations/curl-wget-aria2-proxy/" }],
      ["多环境浏览器（AdsPower 等）", "跨境店铺本地化测试与固定海外住宅会话", "长效静态住宅（69 国独享）", "HTTP 账密直连分配的独享固定 IP", { label: "查看集成", href: "/integrations/fingerprint-browser-proxy/" }]
    ],
    tableNote: "如需 Python requests、Scrapy、Playwright、Selenium 4、Puppeteer、Node.js axios、Go Colly、Java Jsoup、PHP cURL 或 yt-dlp 完整可运行项目，请直接访问 /developers/examples/。",
    workloadsTitle: "不同技术栈对接 123Proxy 的三条选型捷径",
    workloadsIntro: "避免“框架选对了，代理计费模式配错了”导致的超时或超预算：",
    workloads: [
      { index: "01", title: "底层基于 Playwright 的框架（Crawl4AI / Firecrawl / Crawlee）", text: "这类框架启动 Chromium 会并发拉取 10–20 个子资源，长期大批量运行强烈建议搭配不限量动态住宅（5 端口 ¥600/月起），每端口不限并发与流量。", meta: "量化依据：Playwright vs HTTP 基准", href: "/benchmarks/playwright-vs-http-bandwidth-2027/", linkLabel: "查看浏览器带宽基准" },
      { index: "02", title: "纯异步 HTTP 框架（httpx / aiohttp / Crawlee HttpCrawler）", text: "每个协程请求仅占 1 个并发线程，搭配隧道代理按并发线程（5–500 线程，¥270/月起不限流量）能跑出极高的性价比。", meta: "并发规划：Little's Law 换算器", href: "/tools/concurrency-port-calculator/", linkLabel: "换算所需并发线程" },
      { index: "03", title: "大规模媒体归档与批下载（img2dataset / aria2 / yt-dlp）", text: "进入 TB 级图片或视频下载后，直接走 10Gbps+ 高带宽代理 IP 固定周期总价，彻底规避重试流量放大。", meta: "AI 数据方案：10Gbps+ 高带宽代理", href: "/high-bandwidth-proxy.html", linkLabel: "查看高带宽代理 IP" }
    ],
    codeTitle: "跨框架通用：统一 .env 环境变量与安全 URL 编码约定",
    codeIntro: "在 Docker、Kubernetes、Python 与 Node.js 项目中统一采用以下环境变量命名，可随时零改动切换不同 123Proxy 网关：",
    codeLabel: "Env · 跨框架统一代理配置规范（切勿提交至代码仓库）",
    codeBadge: "12-Factor Config",
    code: `# 动态隧道高频不限流量：proxy.123proxy.cn:36923
# 动态住宅多国精准定向：residential.123proxy.cn:33000
# 浏览器不限量动态住宅：unlimit.residential.123proxy.cn:10253
PROXY_GATEWAY="proxy.123proxy.cn:36923"
PROXY_USER="your_proxy_user"
PROXY_PASS="your_url_encoded_pass"

# 兼容绝大多数 CLI（curl/wget/aria2/img2dataset/Python/Node）标准代理变量
HTTP_PROXY="http://\${PROXY_USER}:\${PROXY_PASS}@\${PROXY_GATEWAY}"
HTTPS_PROXY="http://\${PROXY_USER}:\${PROXY_PASS}@\${PROXY_GATEWAY}"
NO_PROXY="localhost,127.0.0.1,.svc.cluster.local"`,
    codeNotes: [
      "始终设置 NO_PROXY 排除集群内部微服务、数据库与对象存储内网域名，避免内网流量误绕公网代理",
      "密码若含 @ : / # 等特殊字符，必须先用 /tools/proxy-auth-builder/ 完成 URL 编码",
      "联调遇到 407/429/403 或超时时，直接用 /tools/proxy-error-diagnoser/ 30 秒定位根因"
    ],
    codeCtaHref: "/tools/proxy-error-diagnoser/",
    codeCtaLabel: "联调报错？打开交互式代理错误排查器",
    faqIntro: "汇总现代爬虫与 AI 框架接入 123Proxy 时的协议与凭据常见疑问。",
    faqs: [
      ["为什么几乎所有开源框架（Crawl4AI / Firecrawl / Crawlee）都能直接连 123Proxy？", "因为 123Proxy 全部产品均采用标准 RFC 代理协议（动态三类支持 HTTP/HTTPS/SOCKS5，两类长效静态支持 HTTP），且使用固定域名网关，不依赖任何私有 SDK 或本地客户端。"],
      ["同时设置 HTTP_PROXY 和 HTTPS_PROXY 会把容器内部数据库连接也代理走吗？", "如果程序使用的库读取系统代理变量，未设 NO_PROXY 确实可能误拦截内网地址。务必显式配置 NO_PROXY=localhost,127.0.0.1,.local,.internal 或仅在外部抓取客户端实例上显式传入 proxy 参数。"],
      ["长效静态代理能接入支持 SOCKS5 的框架吗？", "两类长效静态产品仅支持 HTTP 协议与分配的代理账密认证（不支持 SOCKS5）；绝大多数框架的 HTTP 代理配置同样可以隧道转发 HTTPS 目标网站（HTTP CONNECT）。"],
      ["可以先免费测试跑通自己的 Crawl4AI 或 Crawlee Demo 吗？", "可以，隧道代理、隧道住宅与不限量动态住宅均提供免费测试。"]
    ],
    relatedTitle: "配套资源：开发者中心案例与免费在线工具",
    relatedIntro: "结合基础语言案例与交互工具加速生产上线。",
    ctaTitle: "正在搭建 2027 新一代 AI 爬虫或容器化抓取集群？",
    ctaText: "申请动态代理免费测试验证框架兼容性，或联系技术方案专家规划高并发与高带宽架构。"
  },

  integrationCrawl4ai: buildIntegrationPage({
    key: "crawl4ai-proxy",
    slug: "crawl4ai-proxy",
    toolName: "Crawl4AI",
    name: "Crawl4AI 代理接入指南（2027）",
    title: "Crawl4AI 接入海外代理 IP 指南（2027）- LLM Markdown 爬取与不限量端口 | 123Proxy",
    keywords: "Crawl4AI代理配置,Crawl4AI海外代理IP,LLM爬虫代理,Playwright不限量住宅代理,RAG网页转Markdown",
    description: "2027 Crawl4AI 接入 123Proxy 海外代理完整指南：通过 BrowserConfig 配置不限量动态住宅端口（¥600/月起）或隧道住宅多国定向，高效输出干净 Markdown 喂给大模型。",
    h1: "Crawl4AI 接入 123Proxy 海外代理指南（2027）：低成本输出大模型 Markdown",
    lead: "Crawl4AI 底层基于异步 Playwright，能够直接把海外公开网页清洗成高质量 Markdown 供 LLM 与 RAG 使用。但由于浏览器渲染单页会拉取大量图片与脚本，选对不限量动态住宅端口和资源裁剪配置是控本关键。",
    badge: "AI Markdown 爬虫",
    heroFacts: [
      ["底层引擎", "异步 Playwright（单页约 10–20 并发子请求）"],
      ["首选不限量", "不限量动态住宅 5 端口 ¥600/月起（不限流量并发）"],
      ["多国精准定向", "隧道住宅 residential.123proxy.cn:33000（+us/+jp）"],
      ["原生配置项", "BrowserConfig(proxy_config={server, username, password})"]
    ],
    metrics: [
      ["¥600/月起", "不限量动态住宅 5 端口畅跑 Crawl4AI"],
      ["-65% 流量", "开启 text_mode / 阻断非必要媒体资源"],
      ["190+ 国", "按需切隧道住宅还原各国本地语言页"],
      ["100% 标准", "原生支持 AsyncWebCrawler 代理字典"]
    ],
    tableTitle: "Crawl4AI 不同爬取规模的 123Proxy 代理选型",
    tableIntro: "Crawl4AI 启动无头浏览器渲染，切勿直接套用低并发按线程隧道套餐；按规模对号入座：",
    tableRows: [
      ["持续批量抓取海外公开文档/博客/商品转 Markdown", "浏览器子请求多，月传输动辄数百 GB 以上", "不限量动态住宅（5–500 端口）", "unlimit.residential.123proxy.cn:10253", "5 端口 ¥600/月起"],
      ["少量多国精准定向网页实时读取（< 50GB/月）", "要求指定 +us/+gb/+jp/+de 且用量灵活", "隧道住宅代理（按流量）", "residential.123proxy.cn:33000", "1GB ¥20 起（低至 ¥3/GB）"],
      ["纯静态无 JS 网页的极速轻量批量抓取", "若关闭浏览器改用 HTTP 抓取模式", "隧道代理并发线程", "proxy.123proxy.cn:36923", "5 并发 ¥270/月起"],
      ["TB 级大模型预训练全网网页清洗管线", "高吞吐、多容器并行持续拉取", "高带宽代理 IP（10Gbps+）", "项目定制高带宽网关", "项目制不限流量"]
    ],
    workloadsTitle: "Crawl4AI 接入代理后的三项性能与省钱调优",
    workloadsIntro: "让 LLM Markdown 抓取既快又省预算：",
    workloads: [
      { index: "01", title: "在 BrowserConfig 中开启 text_mode 屏蔽图片与字体", text: "大模型只需要正文 Markdown 时，开启文本模式或资源过滤可直接砍掉 60%+ 无效下载耗时，同时成倍提升单容器每秒页面产出。", meta: "实测数据：Playwright vs HTTP 基准", href: "/benchmarks/playwright-vs-http-bandwidth-2027/", linkLabel: "查看浏览器省流基准" },
      { index: "02", title: "账密独立传参，不要拼接在 server URL 中", text: "Chromium 代理参数要求 server、username、password 分字段传入，避免密码含特殊字符时触发启动异常或 407 鉴权失败。", meta: "在线校验：代理鉴权生成器", href: "/tools/proxy-auth-builder/", linkLabel: "生成规范代理配置" },
      { index: "03", title: "长期集群化运行首选不限量动态住宅端口", text: "给每个 AsyncWebCrawler Worker 绑定独立不限量动态住宅端口，单端口不限并发、不按 GB 扣费，预算完全封顶。", meta: "容量换算：并发与端口换算器", href: "/tools/concurrency-port-calculator/", linkLabel: "测算所需端口数量" }
    ],
    codeTitle: "Crawl4AI（AsyncWebCrawler）接入 123Proxy 完整异步示例",
    codeIntro: "通过 `BrowserConfig` 传入 123Proxy 网关和环境变量凭据，抓取海外公开页并直接输出纯净 Markdown：",
    codeLabel: "Python · Crawl4AI + 123Proxy 不限量动态住宅异步示例",
    codeBadge: "Crawl4AI + 123Proxy",
    code: `import asyncio
import os
from crawl4ai import AsyncWebCrawler, BrowserConfig, CrawlerRunConfig

async def main() -> None:
    browser_cfg = BrowserConfig(
        headless=True,
        text_mode=True,  # 仅提取文本与 Markdown，跳过图片/媒体提速省流
        proxy_config={
            "server": "http://unlimit.residential.123proxy.cn:10253",
            "username": os.environ["PROXY_USER"],
            "password": os.environ["PROXY_PASS"],
        },
    )
    run_cfg = CrawlerRunConfig(page_timeout=30000)

    async with AsyncWebCrawler(config=browser_cfg) as crawler:
        result = await crawler.arun(url="https://quotes.toscrape.com/js/", config=run_cfg)
        print("状态：", result.success, "| Markdown 长度：", len(result.markdown or ""))

if __name__ == "__main__":
    asyncio.run(main())`,
    codeNotes: [
      "如需指定美国/日本/英国等单一国家出口，将 server 改为 http://residential.123proxy.cn:33000 并在 PROXY_USER 末尾追加 +us/+jp/+gb",
      "批量并发运行多个 URL 时请使用 arun_many 并合理控制 max_session_permit 避免打满目标站点",
      "可先申请不限量动态住宅 5 端口 2 小时免费测试，直接验证 Crawl4AI 输出效果"
    ],
    codeCtaHref: "/use-cases/ai-llm-training-data/",
    codeCtaLabel: "查看完整大模型预训练与 RAG 语料代理方案",
    faqs: [
      ["Crawl4AI 为什么不建议直接买 5 并发隧道代理？", "Crawl4AI 底层是 Playwright Chromium，打开一个页面会瞬时并发加载 10–20 个子资源，很容易打满 5 并发线程；改用不限量动态住宅（5 端口 ¥600/月起，每端口不限并发与流量）体验顺畅得多。"],
      ["Crawl4AI 需要对代理密码做 URL 编码吗？", "使用 proxy_config 字典分开传递 username 和 password 时，传入原始字符串即可，无需手动 URL 编码；只有拼接成单一 http://user:pass@host 字符串时才需 URL 编码。"],
      ["可以在 Docker 中部署 Crawl4AI 并连接 123Proxy 吗？", "完全可以，且建议部署在海外云服务器 Docker 容器中，参考 /integrations/docker-kubernetes-crawler/ 注入环境变量即可。"],
      ["动态产品支持免费测试验证 Crawl4AI 吗？", "支持，不限量动态住宅提供 5 端口 2 小时免费测试，隧道住宅提供 200MB 免费测试。"]
    ],
    ctaTitle: "用 Crawl4AI + 123Proxy 构建低成本 LLM 网页知识管线",
    ctaText: "申请 5 端口 2 小时不限量动态住宅免费测试，几分钟内跑通海外网页转 Markdown。"
  }),

  integrationFirecrawl: buildIntegrationPage({
    key: "firecrawl-proxy",
    slug: "firecrawl-proxy",
    toolName: "Firecrawl",
    name: "自托管 Firecrawl 代理配置（2027）",
    title: "自托管 Firecrawl 接入 123Proxy 海外代理配置指南（2027）| 123Proxy",
    keywords: "Firecrawl自托管代理,Firecrawl配置代理IP,开源Firecrawl爬虫代理,大模型Markdown抓取代理",
    description: "2027 自托管开源 Firecrawl 接入 123Proxy 海外代理指南：通过环境变量配置固定网关，替代高昂托管按页 API 积分，适合大规模整站爬取与 AI 结构化提取。",
    h1: "自托管 Firecrawl 接入 123Proxy 海外代理指南（2027）",
    lead: "开源 Firecrawl 是 AI 应用最受欢迎的整站抓取与网页转 Markdown 引擎之一。自托管 Firecrawl 搭配 123Proxy 不限流量代理，可在保留完整 `/scrape` 与 `/crawl` API 体验的同时，把百万页抓取成本压缩 60%–85%。",
    badge: "自托管 AI 抓取引擎",
    heroFacts: [
      ["零代码改源码", "通过 Firecrawl 标准 PROXY_* 环境变量直接注入"],
      ["HTTP + 浏览器双路径", "纯 HTML 走隧道并发，JS 渲染走不限量端口"],
      ["成本大幅下降", "彻底摆脱托管 SaaS 按页积分线性涨价"],
      ["海外容器部署", "原生适配 Docker Compose 与 Kubernetes"]
    ],
    metrics: [
      ["60%–85%", "百万页级自托管对比托管 API 常见省幅"],
      ["¥270/月起", "隧道并发支撑 Firecrawl 轻量抓取通道"],
      ["¥600/月起", "不限量动态住宅支撑 Playwright Service"],
      ["标准 REST", "兼容现有 AI Agent / MCP 调用生态"]
    ],
    tableTitle: "自托管 Firecrawl 两大抓取通道的代理匹配建议",
    tableIntro: "自托管 Firecrawl 包含轻量 HTTP Fetcher 与 Playwright Service 渲染容器，分别匹配不同代理效果最佳：",
    tableRows: [
      ["Playwright Service（JS 动态网页渲染）", "完整浏览器加载，并行子请求多、流量大", "不限量动态住宅（5–500 端口）", "unlimit.residential.123proxy.cn:10253", "5 端口 ¥600/月起"],
      ["常规 HTTP 整站文档 / 知识库爬取", "纯 HTML/Markdown 轻量抓取，高频并发", "隧道代理并发线程", "proxy.123proxy.cn:36923", "5 并发 ¥270/月起"],
      ["跨国家本地化目标页定向读取", "按请求路由美国/日本/欧洲本地出口", "隧道住宅代理（+国家码）", "residential.123proxy.cn:33000", "1GB ¥20 起（低至 ¥3/GB）"],
      ["百 TB 级企业知识库与多模态构建", "长期持续高聚合吞吐", "高带宽代理 IP（10Gbps+）", "项目定制高带宽网关", "项目制不限流量"]
    ],
    workloadsTitle: "自托管 Firecrawl 接入代理的三条避坑要点",
    workloadsIntro: "减少自托管部署后常见的 407、Playwright 超时与内网环路问题：",
    workloads: [
      { index: "01", title: "将 Redis / 内部服务排除在代理之外", text: "切勿盲目在容器全局设置 HTTP_PROXY 覆盖内部 Redis 与 Playwright-Service 通信，优先使用 Firecrawl 专用的 PROXY_SERVER / PROXY_USERNAME / PROXY_PASSWORD 变量并配好 NO_PROXY。", meta: "容器规范：Docker / K8s 代理指南", href: "/integrations/docker-kubernetes-crawler/", linkLabel: "查看容器网络避坑" },
      { index: "02", title: "用 2027 TCO 模型对比自托管与 SaaS 费用", text: "月抓取量超过 50 万–100 万页后，自托管 Firecrawl + 123Proxy 不限流量代理的总成本（含海外云主机）远低于托管按页付费。", meta: "量化模型：抓取 API vs 自建 TCO", href: "/benchmarks/scraping-api-vs-proxy-tco-2027/", linkLabel: "查看完整 TCO 对比" },
      { index: "03", title: "合理控制并发 Worker 数与超时参数", text: "按所购端口或并发线程数配置 Worker 并发度，防止突发整站 `/crawl` 任务压垮目标站或触发 429。", meta: "错误排查：429 与超时诊断", href: "/tools/proxy-error-diagnoser/", linkLabel: "打开错误排查器" }
    ],
    codeTitle: "自托管 Firecrawl `.env` 与 Docker Compose 代理配置片段",
    codeIntro: "在 Firecrawl 自托管目录的 `.env` 中填入 123Proxy 固定网关即可生效，无需修改一行业务代码：",
    codeLabel: "Env · 自托管 Firecrawl 接入 123Proxy 环境变量",
    codeBadge: "Self-Hosted Firecrawl",
    code: `# 自托管 Firecrawl .env 核心代理配置（示例：不限量动态住宅端口，适合 Playwright Service）
PROXY_SERVER="http://unlimit.residential.123proxy.cn:10253"
PROXY_USERNAME="your_proxy_user"
PROXY_PASSWORD="your_proxy_pass"

# 如主要爬取纯静态公开文档且不限单一国家，也可改用隧道代理：
# PROXY_SERVER="http://proxy.123proxy.cn:36923"

# 确保内部微服务（Redis / Playwright Service）不走公网代理
NO_PROXY="localhost,127.0.0.1,redis,playwright-service"`,
    codeNotes: [
      "如需要为特定请求动态切换国家（+us/+jp/+gb），可将 PROXY_SERVER 设为 http://residential.123proxy.cn:33000 并在用户名末尾附带小写国家码",
      "自托管 Firecrawl 容器请部署在海外云主机上，确保符合合规边界与低链路延迟",
      "上线前可用 /tools/proxy-auth-builder/ 先在宿主机用一条 cURL 验证网关连通性"
    ],
    codeCtaHref: "/benchmarks/scraping-api-vs-proxy-tco-2027/",
    codeCtaLabel: "对比自托管 Firecrawl 与托管 API 的完整 TCO",
    faqs: [
      ["自托管 Firecrawl 跑整站 `/crawl` 应该买按流量还是不限流量代理？", "整站爬取经常遇到大量分页与动态脚本，按流量极易超出预期；建议直接搭配不限量动态住宅（5 端口 ¥600/月起）或隧道代理并发线程（¥270/月起）锁死成本。"],
      ["为什么配置完代理后，Firecrawl 内部调用 playwright-service 报 502？", "最常见原因是全局设置了 HTTP_PROXY 却没把 playwright-service、redis 等 Docker 内网服务名加入 NO_PROXY，导致内网请求被错误发往公网代理。"],
      ["Firecrawl 的单页超时时间建议设多少？", "通过海外住宅代理渲染复杂网页时，建议将单页抓取超时设为 25–45 秒，并限制单任务并发数。"],
      ["可以免费测试验证我的自托管 Firecrawl 实例吗？", "可以，动态三类代理均支持免费测试。"]
    ],
    ctaTitle: "自托管 Firecrawl 降本 60%+，立即接入 123Proxy 不限流量代理",
    ctaText: "申请动态免费测试，在你的海外 Docker 环境中直接验证整站转 Markdown 吞吐。"
  }),

  integrationLangchain: buildIntegrationPage({
    key: "langchain-llamaindex-rag",
    slug: "langchain-llamaindex-rag",
    toolName: "LangChain / LlamaIndex",
    name: "LangChain / LlamaIndex RAG 代理集成",
    title: "LangChain / LlamaIndex RAG 在线检索接入代理指南（2027）| 123Proxy",
    keywords: "LangChain爬虫代理,LlamaIndex网页加载代理,AI Agent代理IP,RAG在线抓取代理,大模型联网代理",
    description: "2027 LangChain 与 LlamaIndex RAG 知识库接入 123Proxy 海外代理指南：为 WebBaseLoader、AsyncHtmlLoader 与 Agent 联网工具注入固定代理网关，解决云服务器 IP 被拒问题。",
    h1: "LangChain / LlamaIndex RAG 在线网页加载与 Agent 代理接入指南",
    lead: "把 LangChain 或 LlamaIndex 部署在海外云服务器上给 AI Agent 做联网检索或构建 RAG 文档库时，云主机数据中心 IP 经常直接被海外公开站点返回 403。接入 123Proxy 固定住宅/隧道网关，即可稳定获取最新公开知识。",
    badge: "RAG & AI Agent",
    heroFacts: [
      ["解决云 IP 403", "8000万+ 住宅与约 95% 住宅混合池高通过率"],
      ["零门槛启动", "RAG 中小流量 1GB ¥20 起，无月最低消费"],
      ["多国知识源", "按查询主题动态切 +us/+jp/+gb/+de 语种视角"],
      ["无缝兼容", "直接注入 WebBaseLoader / httpx / aiohttp"]
    ],
    metrics: [
      ["¥20 起步", "轻量 Agent 联网检索极低门槛启动"],
      ["190+ 国", "按地区还原海外公开百科、文档与资讯"],
      ["¥270/月起", "高频 RAG 定时刷新选并发不限流量"],
      ["HTTP/SOCKS5", "Python 异步与同步生态全协议支持"]
    ],
    tableTitle: "AI Agent 与 RAG 知识库任务的代理选型矩阵",
    tableIntro: "区分“实时按需 Agent 联网”与“大规模离线 RAG 建库”两种典型负载：",
    tableRows: [
      ["AI Agent 实时按需读取用户提交的海外公开 URL", "单次轻量、国家多变、月流量数 GB–百 GB", "隧道住宅代理（按流量）", "residential.123proxy.cn:33000", "1GB ¥20 起（低至 ¥3/GB）"],
      ["RAG 知识库每日定时全量增量刷新公开技术文档", "纯 HTTP 高频批处理、无强单一国家要求", "隧道代理并发线程", "proxy.123proxy.cn:36923", "5 并发 ¥270/月起"],
      ["依赖前端 JS 渲染的公开知识门户抓取", "需结合 Playwright / Crawl4AI 渲染", "不限量动态住宅端口", "unlimit.residential.123proxy.cn:10253", "5 端口 ¥600/月起"],
      ["大规模多模态 RAG（论文 PDF + 图 + 视频字幕）", "TB 级下载吞吐", "高带宽代理 IP / YouTube API", "项目定制网关 / REST API", "项目制报价"]
    ],
    workloadsTitle: "AI Agent 与 RAG 接入代理的三条工程最佳实践",
    workloadsIntro: "防止 Agent 失控刷流量或因单页超时阻塞对话链路：",
    workloads: [
      { index: "01", title: "为 Agent 联网工具设置严格单次超时与最大字节上限", text: "给 `requests`/`httpx` 设置 `timeout=(8, 15)` 与最大正文截断（如 512KB），避免 Agent 误抓巨型文件拖垮响应速度与流量包。", meta: "安全封装：只读大小限制", href: "/use-cases/ai-llm-training-data/", linkLabel: "查看 AI 语料架构方案" },
      { index: "02", title: "对热门公开文档做本地向量库/Redis 缓存", text: "相同 URL 在 TTL 窗口内直接命中本地缓存，不重复外发代理请求，能立省 50%–80% RAG 代理费用。", meta: "成本分析：抓取 API vs 自建 TCO", href: "/benchmarks/scraping-api-vs-proxy-tco-2027/", linkLabel: "查看 TCO 成本模型" },
      { index: "03", title: "复杂网页交给 Crawl4AI / 自托管 Firecrawl 作为 Loader", text: "纯文本 HTML 用 `WebBaseLoader` 最快；遇到强 SPA 页面直接切 Crawl4AI + 不限量动态住宅端口。", meta: "框架联动：Crawl4AI 集成", href: "/integrations/crawl4ai-proxy/", linkLabel: "查看 Crawl4AI 代理教程" }
    ],
    codeTitle: "LangChain `WebBaseLoader` 接入 123Proxy 代理网关示例",
    codeIntro: "直接通过 `requests_kwargs` 注入 123Proxy 代理与超时参数，几行代码即可稳定加载海外公开文档进入向量库：",
    codeLabel: "Python · LangChain WebBaseLoader + 123Proxy 隧道代理",
    codeBadge: "LangChain RAG Loader",
    code: `import os
from urllib.parse import quote
from langchain_community.document_loaders import WebBaseLoader

user = quote(os.environ["PROXY_USER"], safe="")
password = quote(os.environ["PROXY_PASS"], safe="")
proxy_url = f"http://{user}:{password}@proxy.123proxy.cn:36923"

loader = WebBaseLoader(
    web_paths=("https://quotes.toscrape.com/page/1/",),
    requests_kwargs={
        "proxies": {"http": proxy_url, "https": proxy_url},
        "timeout": (10, 20),
    },
)
docs = loader.load()
print("加载文档数：", len(docs), "| 首篇字符数：", len(docs[0].page_content))`,
    codeNotes: [
      "LlamaIndex 的 SimpleWebPageReader 或自定义 httpx Reader 同样只需传入相同的 proxy_url",
      "务必在代理调用外部站点时隔离你的 LLM API（如 OpenAI / Gemini / 内部推理服务）域名，避免错误走代理",
      "支持免费测试隧道住宅（200MB）或隧道代理（800MB）快速跑通 RAG Demo"
    ],
    codeCtaHref: "/integrations/httpx-aiohttp-async/",
    codeCtaLabel: "查看 Python httpx / aiohttp 异步高并发代理模板",
    faqs: [
      ["在 LangChain 里设了全局 HTTP_PROXY 后，把大模型推理 API 请求也代理走了怎么办？", "千万不要把 123Proxy 设成全局环境变量去影响大模型推理接口！请像上面代码一样，只在 WebBaseLoader 或自定义网页抓取 httpx.AsyncClient 实例上局部传入 proxies 参数。"],
      ["AI Agent 偶尔被用户要求读日本或德国网站，怎么动态切换国家？", "在自定义工具函数中把网关指向 residential.123proxy.cn:33000，按需在用户名末尾拼上小写国家码（+jp/+de/+us）即可。"],
      ["LlamaIndex 接入方式一样吗？", "完全一样。只要底层是 requests、httpx、aiohttp 或 Playwright，均支持标准 HTTP(S) / SOCKS5 代理参数直连 123Proxy。"],
      ["支持高校或 AI 初创企业对公转账与开具增值税发票吗？", "支持。"]
    ],
    ctaTitle: "为你的 AI Agent 与 RAG 知识库配齐高通过率海外检索通道",
    ctaText: "申请免费测试动态代理，快速解决海外公开网页 403 拦截与多国访问难题。"
  }),

  integrationCrawlee: buildIntegrationPage({
    key: "crawlee-apify-proxy",
    slug: "crawlee-apify-proxy",
    toolName: "Crawlee",
    name: "Crawlee（Node.js / Python）代理配置",
    title: "Crawlee（Node.js / Python）接入 123Proxy 代理配置指南（2027）| 123Proxy",
    keywords: "Crawlee代理配置,Crawlee ProxyConfiguration,Apify开源爬虫代理,PlaywrightCrawler代理,Node.js爬虫代理",
    description: "2027 Crawlee（Node.js 与 Python 版）接入 123Proxy 海外代理完整指南：详解 ProxyConfiguration 固定网关配置、CheerioCrawler 隧道并发与 PlaywrightCrawler 不限量端口组合。",
    h1: "Crawlee（Node.js / Python）接入 123Proxy 代理与 ProxyConfiguration 指南",
    lead: "开源框架 Crawlee（支持 TypeScript/Node.js 与 Python）内置了请求队列、指纹伪装、会话池与自动重试机制，是 2027 年最受工程师青睐的现代化爬虫框架之一。搭配 123Proxy 固定网关，零成本摆脱托管云平台按量加价。",
    badge: "现代爬虫框架",
    heroFacts: [
      ["原生对接项", "ProxyConfiguration({ proxyUrls: [...] })"],
      ["Cheerio / HTTP", "配隧道代理并发线程（¥270/月起不限流量）"],
      ["PlaywrightCrawler", "配不限量动态住宅端口（¥600/月起不限并发）"],
      ["自动重试协同", "与 Crawlee SessionPool 和 429 退避完美配合"]
    ],
    metrics: [
      ["Node + Python", "双语言版本统一标准代理 URL 接入"],
      ["¥270/月起", "CheerioCrawler 高频抓取不限流量"],
      ["¥600/月起", "PlaywrightCrawler 每端口不限并发"],
      ["0 平台锁定", "自托管运行彻底省去托管云平台溢价"]
    ],
    tableTitle: "Crawlee 不同 Crawler 引擎的 123Proxy 最佳搭档",
    tableIntro: "Crawlee 的一大优势是同一套队列代码可自由切换轻量 HTTP 与浏览器引擎，代理也应随之匹配：",
    tableRows: [
      ["CheerioCrawler / BeautifulSoupCrawler / HttpCrawler", "纯 HTTP 轻量解析，吞吐极高", "隧道代理并发线程（5–500 线程）", "proxy.123proxy.cn:36923", "5 并发 ¥270/月起"],
      ["PlaywrightCrawler / PuppeteerCrawler", "真实浏览器渲染，并发子资源多", "不限量动态住宅（5–500 端口）", "unlimit.residential.123proxy.cn:10253", "5 端口 ¥600/月起"],
      ["多国精准本地化路由（电商/SERP）", "需按任务动态指定 190+ 国家码", "隧道住宅代理（+us/+jp/+gb）", "residential.123proxy.cn:33000", "1GB ¥20 起（低至 ¥3/GB）"],
      ["大规模多节点 Crawlee 媒体下载集群", "TB 级媒体归档吞吐", "高带宽代理 IP（10Gbps+）", "项目定制高带宽网关", "项目制不限流量"]
    ],
    workloadsTitle: "Crawlee 调优代理并发与 SessionPool 的三项经验",
    workloadsIntro: "让 Crawlee 的 AutoscaledPool 与 123Proxy 网关协同达到最高有效 QPS：",
    workloads: [
      { index: "01", title: "将 maxConcurrency 对齐购买的隧道并发数", text: "使用 CheerioCrawler 连接 50 并发隧道代理时，将 `maxConcurrency` 设为 40–45，避免 AutoscaledPool 过度扩张触发网关并发上限。", meta: "容量工具：并发线程换算器", href: "/tools/concurrency-port-calculator/", linkLabel: "精确换算 maxConcurrency" },
      { index: "02", title: "多端口不限量住宅可直接作为 proxyUrls 数组轮询", text: "不限量动态住宅可把多个已购端口（或账号）写入 `proxyUrls`，让 Crawlee 原生在多端口间均匀分发 Playwright 任务。", meta: "对比分析：Playwright vs HTTP 基准", href: "/benchmarks/playwright-vs-http-bandwidth-2027/", linkLabel: "查看浏览器带宽优化" },
      { index: "03", title: "动态生成不同 SESSION URL 配合 Crawlee SessionPool", text: "使用隧道住宅时，通过 `newUrlFunction` 按 Crawlee `sessionId` 动态拼装 12 位 SESSION 与国家码，实现优雅的会话粘性与封禁自动淘汰。", meta: "在线工具：鉴权 URL 生成器", href: "/tools/proxy-auth-builder/", linkLabel: "校验 SESSION 拼装格式" }
    ],
    codeTitle: "Crawlee（Node.js）`ProxyConfiguration` 接入 123Proxy 示例",
    codeIntro: "使用 `CheerioCrawler` 与 `ProxyConfiguration` 连接 123Proxy 隧道代理，配合显式并发控制稳定爬取公开站点：",
    codeLabel: "JavaScript (Node.js) · Crawlee CheerioCrawler + 123Proxy",
    codeBadge: "Crawlee + 123Proxy",
    code: `import { CheerioCrawler, ProxyConfiguration } from "crawlee";

const user = encodeURIComponent(process.env.PROXY_USER);
const pass = encodeURIComponent(process.env.PROXY_PASS);
const proxyConfiguration = new ProxyConfiguration({
  proxyUrls: [\`http://\${user}:\${pass}@proxy.123proxy.cn:36923\`],
});

const crawler = new CheerioCrawler({
  proxyConfiguration,
  maxConcurrency: 10, // 对齐购买的隧道并发线程数
  requestHandlerTimeoutSecs: 30,
  async requestHandler({ request, $, log }) {
    log.info(\`抓取成功: \${request.url} | 标题: \${$("title").text().trim()}\`);
  },
});

await crawler.run(["https://quotes.toscrape.com/page/1/", "https://books.toscrape.com/"]);`,
    codeNotes: [
      "切换到 PlaywrightCrawler 时只需将网关换成 unlimit.residential.123proxy.cn:10253，即可不限并发不限流量跑浏览器",
      "Python 版 Crawlee 同样提供 ProxyConfiguration(proxy_urls=[...])，参数与理念完全一致",
      "使用 Node.js 传统轻量脚本也可参考 /developers/examples/nodejs-axios-proxy/"
    ],
    codeCtaHref: "/developers/examples/nodejs-axios-proxy/",
    codeCtaLabel: "查看 Node.js Axios + Cheerio 完整可运行案例",
    faqs: [
      ["Crawlee 的 PlaywrightCrawler 支持直接传带账密的 http://user:pass@host 给 ProxyConfiguration 吗？", "支持！Crawlee 内部自动处理了 Chromium 代理鉴权桥接，只需按标准编码格式传入 proxyUrls 即可正常运行。"],
      ["如何在 Crawlee 中按不同 URL 切换美国、日本和德国出口？", "使用 ProxyConfiguration({ newUrlFunction: (sessionId) => ... }) 结合请求队列标签或 sessionId，在 residential.123proxy.cn:33000 用户名末尾动态附加 +us/+jp/+de 即可。"],
      ["自托管 Crawlee + 123Proxy 比直接买云爬虫平台便宜多少？", "当月请求超过 100 万次后，自托管 Crawlee 运行在普通海外云主机上配合 123Proxy 不限流量代理，通常可节省 60%–85% 成本（详见 /benchmarks/scraping-api-vs-proxy-tco-2027/）。"],
      ["支持先免费测试跑通我的 Crawlee 项目吗？", "支持，动态三类代理均提供免费测试。"]
    ],
    ctaTitle: "在自托管 Crawlee 集群中接入 123Proxy 固定网关",
    ctaText: "申请免费测试动态代理，几分钟内验证 CheerioCrawler 与 PlaywrightCrawler 实测吞吐。"
  }),

  integrationHttpxAiohttp: buildIntegrationPage({
    key: "httpx-aiohttp-async",
    slug: "httpx-aiohttp-async",
    toolName: "Python httpx / aiohttp",
    name: "Python httpx / aiohttp 异步高并发代理",
    title: "Python httpx / aiohttp 异步高并发接入隧道代理指南（2027）| 123Proxy",
    keywords: "Python httpx代理,aiohttp高并发代理,asyncio爬虫代理,隧道并发线程爬虫,SOCKS5异步代理",
    description: "2027 Python 异步高并发（httpx / aiohttp）接入 123Proxy 隧道代理完整指南：详解 asyncio.Semaphore 精准对齐 5–500 并发线程、连接池调优、429 指数退避与吞吐压测。",
    h1: "Python httpx / aiohttp 异步高并发接入 123Proxy 隧道代理指南",
    lead: "相较同步 `requests`，`httpx` 与 `aiohttp` 单机即可轻松驱动 50–500 个异步并发连接，是榨干 123Proxy 隧道代理按并发线程不限流量（¥270–¥22,500/月）吞吐性价比的最佳引擎。",
    badge: "异步高并发 Python",
    heroFacts: [
      ["单机高 QPS", "单 Python 进程轻松稳定维持 50–500 在途请求"],
      ["绝配计费模型", "隧道代理并发线程（5–500 线程，不限流量）"],
      ["精准背压控制", "asyncio.Semaphore + TCPConnector limit 对齐套餐"],
      ["双协议支持", "HTTP(S) 与 SOCKS5（httpx[socks] / aiohttp-socks）"]
    ],
    metrics: [
      ["5–500 线程", "与隧道代理全线并发档位精准对齐"],
      ["¥270/月起", "5 并发不限流量，大档低至 ¥45/线程"],
      ["10× 吞吐", "相比单线程 requests 显著降低服务器开销"],
      ["0 代理池维护", "固定网关 proxy.123proxy.cn:36923 自动轮换"]
    ],
    tableTitle: "Python 异步协程规模与 123Proxy 并发线程档位对照",
    tableIntro: "以平均响应时间 1.2 秒、留出 10% 缓冲为例，直接对应推荐的 Semaphore 与 123Proxy 档位：",
    tableRows: [
      ["轻量异步定时任务（~4–8 QPS）", "Semaphore = 5–9，日抓取约 35–70 万页", "隧道代理 5–10 并发", "proxy.123proxy.cn:36923", "¥270 – ¥540/月"],
      ["中型生产爬虫（~15–40 QPS）", "Semaphore = 18–45，日抓取约 130–340 万页", "隧道代理 20–50 并发", "proxy.123proxy.cn:36923", "¥1,080 – ¥2,700/月"],
      ["大型高频全网爬取（~80–400 QPS）", "多进程/多协程对齐 100–500 并发", "隧道代理 100–500 并发", "proxy.123proxy.cn:36923", "¥4,950 – ¥22,500/月"],
      ["多国精准定向异步爬取", "需按请求动态切换 +us/+jp/+gb/+de", "隧道住宅代理（按流量）", "residential.123proxy.cn:33000", "1GB ¥20 起（低至 ¥3/GB）"]
    ],
    workloadsTitle: "写好 Python 异步代理爬虫必做的三项调优",
    workloadsIntro: "防止“盲目 gather 几千个协程”打爆本地端口或触发网关超并发：",
    workloads: [
      { index: "01", title: "必须使用有界队列或 Semaphore，严禁无限制 gather", text: "一次 `asyncio.gather()` 塞入 5,000 个任务会瞬间耗尽并发配额并引发大面积超时。用 `asyncio.Semaphore` 锁死同时在途请求数为购买线程的 85%–95%。", meta: "并发公式：Little's Law 换算器", href: "/tools/concurrency-port-calculator/", linkLabel: "换算精确 Semaphore 值" },
      { index: "02", title: "理解 Keep-Alive 复用对每次换 IP 的影响", text: "在复用同一长连接时，连续发往同域名的请求可能落在同一条隧道连接上；若希望每个请求独立轮换出口，在连接池参数或请求头控制短连接。", meta: "路由机制：SESSION 与连接池", href: "/developers/guides/session-geo-rotation/", linkLabel: "阅读连接池与换 IP 原理" },
      { index: "03", title: "明确拆分 connect / read / pool 超时并分层重试", text: "遇到 407/403/404 立刻中止不重试；对 429/502/503/Timeout 做最多 3 次带抖动指数退避。", meta: "错误排查：交互式错误排查器", href: "/tools/proxy-error-diagnoser/", linkLabel: "打开错误排查器" }
    ],
    codeTitle: "Python `httpx.AsyncClient` 受控并发 + 429 退避生产模板",
    codeIntro: "使用 `httpx` 新版 `proxy=` 参数与 `Limits`、`Timeout`、`Semaphore`，开箱即用：",
    codeLabel: "Python · httpx.AsyncClient 高并发接入 123Proxy 隧道代理",
    codeBadge: "Async httpx Production",
    code: `import asyncio
import os
import random
from urllib.parse import quote
import httpx

user = quote(os.environ["PROXY_USER"], safe="")
password = quote(os.environ["PROXY_PASS"], safe="")
PROXY_URL = f"http://{user}:{password}@proxy.123proxy.cn:36923"
MAX_CONCURRENCY = 18  # 假设购买 20 并发线程套餐，预留 10% 缓冲

async def fetch_one(client: httpx.AsyncClient, sem: asyncio.Semaphore, url: str) -> tuple[str, int]:
    async with sem:
        for attempt in range(3):
            try:
                r = await client.get(url)
                if r.status_code == 429 or r.status_code >= 500:
                    await asyncio.sleep((2 ** attempt) + random.uniform(0.2, 0.8))
                    continue
                return url, r.status_code
            except httpx.HTTPError:
                if attempt == 2:
                    return url, -1
                await asyncio.sleep(2 ** attempt)
    return url, -1

async def main() -> None:
    sem = asyncio.Semaphore(MAX_CONCURRENCY)
    timeout = httpx.Timeout(connect=10.0, read=25.0, write=10.0, pool=10.0)
    limits = httpx.Limits(max_connections=MAX_CONCURRENCY, max_keepalive_connections=0)
    urls = ["https://quotes.toscrape.com/page/1/", "https://books.toscrape.com/"] * 10
    async with httpx.AsyncClient(proxy=PROXY_URL, timeout=timeout, limits=limits) as client:
        results = await asyncio.gather(*(fetch_one(client, sem, u) for u in urls))
    print("完成批次数：", len(results), "| 成功数：", sum(1 for _, code in results if code == 200))

asyncio.run(main())`,
    codeNotes: [
      "`max_keepalive_connections=0` 可防止隧道长连接被持续复用，让每次请求自然获取新出口 IP",
      "若偏好 aiohttp，注意 `aiohttp.ClientSession` 需按请求传 `proxy=PROXY_URL`（SOCKS5 需安装 `aiohttp-socks`）",
      "需要同步框架案例可继续查看 Scrapy 或 Python requests 完整案例"
    ],
    codeCtaHref: "/developers/examples/scrapy-proxy/",
    codeCtaLabel: "查看 Scrapy 代理并发与重试完整工程案例",
    faqs: [
      ["httpx 和 aiohttp 哪个更适合配合 123Proxy 隧道并发？", "两者性能都很优秀。httpx API 与 requests 最接近且原生支持 HTTP/2 与 SOCKS5（安装 httpx[socks]）；aiohttp 在极高并发（数百上千协程）下内存占用略低。"],
      ["为什么我设了 50 个协程，实际在控制台看到的并发线程只有 15 左右？", "当目标网站响应非常快（例如 200–300ms）且本地解析占用了部分 CPU 时间时，真正同时停留在代理网关上的在途请求会低于协程总数；这是正常现象，可按需微调协程数。"],
      ["使用 SOCKS5 协议时 httpx 怎么写？", "先安装 `pip install 'httpx[socks]'`，再把 PROXY_URL 协议前缀改为 `socks5h://` 即可自动走远端 DNS 解析。"],
      ["可以先免费测试 5 并发线程跑通异步压测脚本吗？", "可以，隧道代理提供 5 并发线程 4 小时免费测试（不限流量）。"]
    ],
    ctaTitle: "用异步 Python 把不限流量隧道并发的每一分预算用到极致",
    ctaText: "申请 5 线程 4 小时隧道代理免费测试，实测你的目标站点异步吞吐与平均延迟。"
  }),

  integrationImg2dataset: buildIntegrationPage({
    key: "img2dataset-proxy",
    slug: "img2dataset-proxy",
    toolName: "img2dataset",
    name: "img2dataset 高带宽代理下载指南",
    title: "img2dataset 大规模 AI 图片数据集接入 10Gbps+ 高带宽代理指南（2027）| 123Proxy",
    keywords: "img2dataset代理配置,AI图片数据集下载代理,大规模图片爬虫代理,10Gbps高带宽代理,多模态图片下载",
    description: "2027 img2dataset 大规模图像数据集构建接入 123Proxy 高带宽代理指南：解决长尾图片源站超时、单 IP 频控与 TB 级重传按 GB 失控问题，实现 10Gbps+ 聚合不限流量下载。",
    h1: "img2dataset 接入 123Proxy 10Gbps+ 高带宽代理指南（2027）",
    lead: "用 `img2dataset` 从公开图文索引（如开源多模态清单）下载数千万至数亿张图片时，数据量动辄数 TB 至数十 TB，且充斥大量长尾慢速源站。按 GB 买代理会让成本飙升至数十万元，123Proxy 高带宽不限流量代理专为这类 AI 图像流水线打造。",
    badge: "AI 多模态图片",
    heroFacts: [
      ["单项目能力", "10Gbps+ 不限流量，总网络底座 200Gbps+"],
      ["天然适配", "标准 HTTP_PROXY / HTTPS_PROXY 零改动接入"],
      ["抗重试放大", "不限流量模式不怕长尾源站重试与超时重拉"],
      ["支持 PoC", "先用 10 万–100 万张公开样本实测下载率"]
    ],
    metrics: [
      ["10Gbps+", "单项目聚合高带宽支撑千万级图片拉取"],
      ["不限流量", "彻底规避 TB 级图片下载按 GB 账单失控"],
      ["200Gbps+", "全网大带宽底座避免多 Worker 争抢"],
      ["PoC 先测", "先验证有效落盘率与吞吐再正式签约"]
    ],
    tableTitle: "不同图片数据集规模的 123Proxy 代理选型对照",
    tableIntro: "按预计总下载图片数与总落盘体积（假设平均单图 200KB–400KB）快速选择最省钱方案：",
    tableRows: [
      ["中小规模图像实验（< 50 万张 / < 200GB）", "验证管线与清洗质量", "隧道代理并发（10–20 线程）或按流量", "proxy.123proxy.cn:36923", "¥540 – ¥1,080/月"],
      ["百万级持续图片数据集（100万–1,000万张 / 0.5–4TB）", "高并发多域名持续拉取", "隧道代理高并发（50–200 线程）", "proxy.123proxy.cn:36923", "¥2,700 – ¥9,000/月"],
      ["千万至亿级多模态预训练图像集（5TB–100TB+）", "多节点并行高吞吐、定制池降低长尾拦截", "高带宽代理 IP（10Gbps+）", "项目专属高带宽网关", "项目制不限流量"],
      ["特定地区版权合规开源图库拉取", "需指定目标国家出口身份", "定制代理池 / 隧道住宅", "residential.123proxy.cn:33000", "项目制或 ¥3/GB 起"]
    ],
    workloadsTitle: "跑满 img2dataset 下载吞吐并提升成功率的三个参数技巧",
    workloadsIntro: "合理配置 `img2dataset` 的并发与超时，避免慢源站拖死整个批次：",
    workloads: [
      { index: "01", title: "把 url_list 随机打散（Shuffle）避免集中打爆单一域名", text: "按域名聚集的 URL 列表会瞬间触发单站 429 封禁；先对输入 Parquet/CSV 做全局随机打散，可把下载成功率提升 15%–30%。", meta: "图片方案：大规模图片数据方案", href: "/ai-image-proxy.html", linkLabel: "查看图片数据方案详情" },
      { index: "02", title: "严格设短 `--timeout`（如 10 秒）与合理 `--retries`", text: "长尾互联网图片存在大量死链与超慢站点，将单图超时设在 8–12 秒可防止 Worker 线程被死链长期占满。", meta: "并发原理：并发与超时指南", href: "/developers/guides/concurrency-qps-performance/", linkLabel: "查看并发调优指南" },
      { index: "03", title: "10TB 以上直接评估 10Gbps+ 高带宽代理并做 PoC", text: "按单图 300KB 算，5,000 万张图片约 15TB（含重试近 18TB），按 ¥3/GB 需超 ¥5.5 万元；切高带宽代理按周期封顶总价更划算。", meta: "在线测算：带宽与成本计算器", href: "/tools/bandwidth-cost-calculator/", linkLabel: "测算你的图片集总流量" }
    ],
    codeTitle: "img2dataset 通过环境变量接入 123Proxy 高带宽/隧道网关命令",
    codeIntro: "`img2dataset` 底层使用 `urllib3` 自动读取 `HTTP_PROXY`/`HTTPS_PROXY` 环境变量，可直接零改源码跑通：",
    codeLabel: "Shell · img2dataset 接入 123Proxy 代理批下载模板",
    codeBadge: "img2dataset Pipeline",
    code: `# 1. 注入 123Proxy 代理环境变量（测试期用隧道代理，大规模项目替换为专属高带宽网关）
export PROXY_USER="your_proxy_user"
export PROXY_PASS="your_url_encoded_pass"
export HTTP_PROXY="http://\${PROXY_USER}:\${PROXY_PASS}@proxy.123proxy.cn:36923"
export HTTPS_PROXY="http://\${PROXY_USER}:\${PROXY_PASS}@proxy.123proxy.cn:36923"
export NO_PROXY="localhost,127.0.0.1"

# 2. 启动 img2dataset（建议先打散 URL 列表，将 thread_count 对齐可用并发或高带宽配额）
img2dataset \\
  --url_list sample_public_images.parquet \\
  --input_format parquet \\
  --url_col url \\
  --caption_col caption \\
  --output_folder ./output_webdataset \\
  --output_format webdataset \\
  --processes_count 4 \\
  --thread_count 32 \\
  --timeout 10 \\
  --retries 2`,
    codeNotes: [
      "`processes_count × thread_count` 是总并发上限，用隧道并发套餐时请勿超过购买线程数；高带宽项目可按分配带宽成倍放大",
      "输出直接写 webdataset（.tar）格式并对接海外对象存储（S3/OSS/GCS），避免海量小文件打爆本地磁盘 inode",
      "请确保待下载图像清单仅包含依法可公开访问或具备开源许可的图像源"
    ],
    codeCtaHref: "/ai-image-proxy.html",
    codeCtaLabel: "了解 123Proxy 大规模图片数据高带宽代理方案",
    faqs: [
      ["为什么 img2dataset 直接在海外云主机跑经常下载率偏低？", "大量公开图片托管在 CDN 或电商/内容图床上，单一云服务器 IP 以每秒数百张的速度拉取极易触发 403/429 封禁；通过 123Proxy 自动轮换出口与高带宽定制池可大幅提升有效下载率。"],
      ["用 img2dataset 下载 20TB 图片大概需要多大持续带宽？", "假设希望 10 天内下完（含 20% 重试共 24TB），按 70% 有效利用率折算持续带宽约需 320 Mbps；可直接在 /tools/bandwidth-cost-calculator/ 或视频测算器精确核算。"],
      ["gallery-dl 或 aria2 批量下图片也能这样接入吗？", "完全一样，两者均原生支持标准 HTTP_PROXY / HTTPS_PROXY 与命令行代理参数。"],
      ["可以拿我们公开图片索引里的 10 万条样本先做 PoC 测试吗？", "可以，请联系 /contact.html#solutions 技术方案专家安排高带宽 PoC 或先用隧道代理免费测试跑小样本。"]
    ],
    ctaTitle: "加速你的千万级多模态图像数据集下载管线",
    ctaText: "联系 123Proxy 技术方案专家评估 10Gbps+ 高带宽代理池与 PoC 实测方案。"
  }),

  integrationDockerK8s: buildIntegrationPage({
    key: "docker-kubernetes-crawler",
    slug: "docker-kubernetes-crawler",
    toolName: "Docker / Kubernetes",
    name: "Docker / Kubernetes 爬虫集群代理配置",
    title: "Docker / Kubernetes 分布式爬虫集群接入固定代理网关指南（2027）| 123Proxy",
    keywords: "Docker爬虫代理,Kubernetes爬虫代理配置,K8s Secret代理账密,分布式爬虫网关,海外云集群代理",
    description: "2027 Docker 与 Kubernetes 分布式爬虫集群接入 123Proxy 固定代理网关指南：涵盖 K8s Secret 安全注入、NO_PROXY 内网隔离、Pod 副本并发预算控制与弹性扩缩。",
    h1: "Docker / Kubernetes 分布式爬虫集群接入 123Proxy 固定网关指南",
    lead: "在 Docker Compose 或 Kubernetes（EKS / GKE / 自建海外集群）中运行数十个爬虫 Pod 时，动态变化的 Pod IP 很难维护传统白名单，更不适合在容器内维护复杂的本地 IP 列表。123Proxy 固定网关 + 账密 Secret 注入天然适配云原生弹性扩缩。",
    badge: "云原生爬虫集群",
    heroFacts: [
      ["零 IP 列表同步", "全部 Pod 直连固定网关域名，云端自动轮换"],
      ["弹性扩缩无忧", "使用账密 Secret 注入，Pod 重建无需改白名单"],
      ["NAT 网关白名单", "若有固定海外 NAT Gateway 出口亦可用白名单"],
      ["严格内网隔离", "务必通过 NO_PROXY 放行集群内网与数据库"]
    ],
    metrics: [
      ["100% 无状态", "Pod 随启随停零本地代理池状态"],
      ["K8s Secret", "杜绝代理账密硬编码进镜像或 Git"],
      ["200Gbps+", "高聚合网络支撑多节点同时满载"],
      ["99.99%", "公开 /status/ 监控可对接 Prometheus/告警"]
    ],
    tableTitle: "云原生爬虫集群认证与代理架构选型",
    tableIntro: "根据你的海外 Kubernetes 集群出网形态与并发规模选择最稳妥的认证与套餐模式：",
    tableRows: [
      ["多节点弹性扩缩 HTTP 爬虫 Deployment", "Pod IP 随时变动，高并发持续抓取", "隧道代理并发线程（账密 Secret 模式）", "proxy.123proxy.cn:36923", "5 并发 ¥270/月起"],
      ["K8s Playwright 浏览器无头集群", "每个 Pod 跑 1–2 个 Chromium 实例", "不限量动态住宅（多端口分发）", "unlimit.residential.123proxy.cn:10253", "5 端口 ¥600/月起"],
      ["多国定向 CronJob 定时调度任务", "不同 CronJob 注入不同 COUNTRY_CODE", "隧道住宅代理（账密 + 国家码）", "residential.123proxy.cn:33000", "1GB ¥20 起（低至 ¥3/GB）"],
      ["固定海外 NAT Gateway 统一出网集群", "所有 Pod 共享 1–2 个固定公网 NAT IPv4", "动态三类套餐 IP 白名单（免传账密）", "各产品固定网关", "同对应标准套餐"]
    ],
    workloadsTitle: "Kubernetes 部署代理爬虫集群的三条生产红线",
    workloadsIntro: "线上容器集群最容易踩的三个网络与配额坑：",
    workloads: [
      { index: "01", title: "把集群内网后缀完整写进 NO_PROXY", text: "若使用全局 `HTTP_PROXY`，必须把 `.svc,.svc.cluster.local,10.0.0.0/8,172.16.0.0/12,169.254.169.254`（云元数据服务）加入 `NO_PROXY`，避免 K8s API/Redis/元数据请求误走代理。", meta: "故障排查：超时与 502 诊断", href: "/tools/proxy-error-diagnoser/", linkLabel: "打开错误排查器" },
      { index: "02", title: "计算“Pod 副本数 × 单 Pod 并发”对齐隧道线程上限", text: "购买 100 并发隧道代理时，若部署 10 个爬虫副本，则每个 Pod 内部并发上限应设在 8–9，给 HPA 扩容预留清晰预算边界。", meta: "容量工具：并发线程换算器", href: "/tools/concurrency-port-calculator/", linkLabel: "换算集群总并发" },
      { index: "03", title: "严禁把代理凭据打进 Docker 镜像层或打印到容器日志", text: "使用 `kubectl create secret generic` 挂载凭据，并在日志收集（Loki/ELK）前脱敏 URL 中的账密段。", meta: "安全准则：合规与凭据保护", href: "/compliance/", linkLabel: "阅读安全与合规指南" }
    ],
    codeTitle: "Kubernetes Deployment 通过 Secret 安全注入 123Proxy 网关清单",
    codeIntro: "标准 K8s YAML 示例，利用 `secretKeyRef` 注入账密并严格隔离集群内网与云元数据地址：",
    codeLabel: "YAML · Kubernetes Deployment 接入 123Proxy 固定网关",
    codeBadge: "Kubernetes Manifest",
    code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: overseas-crawler
spec:
  replicas: 5
  selector:
    matchLabels:
      app: overseas-crawler
  template:
    metadata:
      labels:
        app: overseas-crawler
    spec:
      containers:
        - name: worker
          image: registry.example.com/crawler:latest
          env:
            - name: PROXY_GATEWAY
              value: "proxy.123proxy.cn:36923"
            - name: PROXY_USER
              valueFrom:
                secretKeyRef:
                  name: proxy123-credentials
                  key: username
            - name: PROXY_PASS
              valueFrom:
                secretKeyRef:
                  name: proxy123-credentials
                  key: password
            - name: WORKER_CONCURRENCY
              value: "9" # 5 replicas * 9 = 45，精准对齐 50 并发隧道套餐
            - name: NO_PROXY
              value: "localhost,127.0.0.1,.svc,.svc.cluster.local,169.254.169.254"`,
    codeNotes: [
      "推荐使用应用代码读取 PROXY_GATEWAY / PROXY_USER / PROXY_PASS 局部构造代理，而非盲目覆盖容器全局 HTTP_PROXY",
      "如果海外集群所有 Pod 均通过固定公网 NAT Gateway 出网，也可在控制台添加 NAT 公网 IPv4 到套餐白名单（动态三类支持，长效静态仅支持账密）",
      "集群部署位置建议优先选择离目标网站就近的海外云区域（美东/美西/法兰克福/新加坡/东京）"
    ],
    codeCtaHref: "/developers/getting-started/",
    codeCtaLabel: "查看 5 分钟快速接入与 6 语言验证脚本",
    faqs: [
      ["在 Kubernetes 里用套餐 IP 白名单还是账密认证更好？", "如果集群没有固定公网 NAT Gateway 或经常跨节点弹性扩缩，首选账密认证（配合 K8s Secret），零运维成本；如果集群已有固定 NAT 公网 IPv4 且不需要在隧道纯住宅池用 SESSION，套餐 IP 白名单也很方便。"],
      ["为什么 Pod 里设了全局 HTTP_PROXY 后，读不到云主机的 IAM Role 或连不上内网数据库？", "因为云厂商元数据接口（169.254.169.254）和 K8s Service 域名被发到了公网代理。最佳实践是只在爬虫 HTTP 客户端实例里局部配置 proxy，同时配置完整的 NO_PROXY。"],
      ["可以在 K8s CronJob 里给多个国家任务共用一套 Secret 吗？", "完全可以！基础账密放在同一个 Secret 中，每个 CronJob 只需额外注入不同的 `TARGET_COUNTRY`（如 us / jp / gb / de）在代码里拼到隧道住宅用户名末尾即可。"],
      ["长效静态代理能配置到 K8s 白名单模式吗？", "两类长效静态产品不支持 123Proxy 套餐 IP 白名单认证，请在 K8s 中以 Secret 注入分配返回的固定 IP:PORT 与 HTTP 账密直连。"]
    ],
    ctaTitle: "让你的 Docker / Kubernetes 爬虫集群告别脆弱的本地代理池",
    ctaText: "申请动态免费测试，在你的海外容器集群中 5 分钟完成固定网关集成验证。"
  }),

  integrationCurlAria2: buildIntegrationPage({
    key: "curl-wget-aria2-proxy",
    slug: "curl-wget-aria2-proxy",
    toolName: "cURL / wget / aria2",
    name: "cURL / wget / aria2 命令行代理指南",
    title: "cURL / wget / aria2 命令行大文件与脚本自动化代理指南（2027）| 123Proxy",
    keywords: "curl代理命令,wget代理配置,aria2代理下载,socks5h命令行代理,海外大文件下载代理",
    description: "2027 cURL、wget 与 aria2 命令行接入 123Proxy 海外代理指南：涵盖 HTTP/SOCKS5h 远端 DNS、断点续传、aria2 多分片并发拉取公开大文件及 RTT 延迟诊断。",
    h1: "cURL / wget / aria2 命令行大文件与自动化脚本代理指南",
    lead: "无论是上线前的 30 秒链路排障（`curl`），还是 Shell 定时抓取公开归档包（`wget`）与多连接断点续传拉取开源大文件（`aria2c`），命令行工具都是工程师最顺手的武器。本页汇总 123Proxy 全产品标准 CLI 写法。",
    badge: "CLI & 命令行下载",
    heroFacts: [
      ["秒级排障", "cURL 测量 connect / TTFB / total 端到端耗时"],
      ["SOCKS5 远端 DNS", "用 socks5h:// 或 --socks5-hostname 避免本地解析"],
      ["断点续传大文件", "aria2c 多分片并发 + 10Gbps+ 高带宽代理"],
      ["兼容全产品", "动态支持 HTTP/SOCKS5；静态支持 HTTP 账密"]
    ],
    metrics: [
      ["30 秒验证", "一条 cURL 即可隔离网关层与目标站故障"],
      ["断点续传", "wget -c / aria2c -c 避免重传浪费带宽"],
      ["¥270/月起", "隧道代理并发支撑 Shell 批处理脚本"],
      ["10Gbps+", "大体积开源归档与媒体直连高带宽代理"]
    ],
    tableTitle: "三大命令行工具与 123Proxy 代理特性对照",
    tableIntro: "根据你的命令行用途（排障探测、镜像抓取、多线程分片下载）选择正确参数：",
    tableRows: [
      ["cURL（链路测试、延迟分析、轻量 API 脚本）", "原生支持 HTTP/SOCKS5h 与详细耗时输出", "全部 6 类产品（静态仅 HTTP）", "-x http://user:pass@host:port", "¥20 起 / 免费测试"],
      ["wget（定时递归归档公开文档与静态包）", "支持 -c 断点续传与限速 --limit-rate", "隧道代理 / 隧道住宅 / 高带宽", "http_proxy / https_proxy 环境变量", "¥270/月起或 ¥3/GB 起"],
      ["aria2c（多连接分片拉取大型开源/媒体文件）", "支持单文件多连接（-x/-s）与批量列表（-i）", "高带宽代理 IP / 隧道高并发", "--all-proxy=http://user:pass@host:port", "并发 ¥270 起或高带宽"],
      ["yt-dlp（公开视频、音频与字幕批量下载）", "内置分片重试与元数据导出", "高带宽代理 IP（10Gbps+）", "--proxy + --fragment-retries 20", "项目制不限流量"]
    ],
    workloadsTitle: "命令行工具接入代理的三个高频细节",
    workloadsIntro: "避开 Shell 特殊字符转义、SOCKS5 本地 DNS 与代理分片误区：",
    workloads: [
      { index: "01", title: "在 Shell 中传账密务必用双引号并避开历史记录泄露", text: "不要直接把明文密码敲进终端命令导致写入 `~/.bash_history`；先写入环境变量或用 `curl --proxy-user` 配合 `.netrc`/环境变量读取。", meta: "安全生成：代理鉴权生成器", href: "/tools/proxy-auth-builder/", linkLabel: "一键生成安全 cURL 命令" },
      { index: "02", title: "用 `socks5h://` 替代 `socks5://` 让代理端解析 DNS", text: "在 cURL 中 `-x socks5://` 会在本地先做 DNS 查询，而 `-x socks5h://` 会把目标域名完整交给代理节点解析，更稳定也更准确。", meta: "排障工具：交互式错误排查器", href: "/tools/proxy-error-diagnoser/", linkLabel: "打开 407/超时排查器" },
      { index: "03", title: "aria2c 使用 `-x` 多分片下载同一文件时留意出口一致性", text: "部分源站要求同一文件的多 Range 分片来自同一出口 IP；若用 aria2c 多分片拉取大文件，可配合纯住宅 SESSION 或高带宽 Sticky Session 网关。", meta: "视频/媒体案例：yt-dlp 完整案例", href: "/developers/examples/yt-dlp-proxy/", linkLabel: "查看 yt-dlp 分片重试案例" }
    ],
    codeTitle: "cURL / wget / aria2c 接入 123Proxy 标准命令合集",
    codeIntro: "直接复制以下三种命令行模板，在海外 Linux 终端中验证延迟、出口地区与断点续传下载：",
    codeLabel: "Shell · cURL 测速 / wget 续传 / aria2c 批量代理下载",
    codeBadge: "CLI Command Cookbook",
    code: `# 1) cURL：测试 123Proxy 隧道住宅（美国 +us）出口 IP 与各阶段耗时
curl -sS -m 20 -H "Connection: close" \\
  -w "\\nHTTP=%{http_code} | connect=%{time_connect}s | ttfb=%{time_starttransfer}s | total=%{time_total}s\\n" \\
  -x "http://\${PROXY_USER}%2Bus:\${PROXY_PASS}@residential.123proxy.cn:33000" \\
  "https://httpbin.org/ip"

# 2) wget：通过隧道代理断点续传公开文件
https_proxy="http://\${PROXY_USER}:\${PROXY_PASS}@proxy.123proxy.cn:36923" \\
  wget -c --tries=3 --timeout=25 -O sample.html "https://quotes.toscrape.com/page/1/"

# 3) aria2c：通过 HTTP 代理并发续传公开文件列表（urls.txt）
aria2c --all-proxy="http://\${PROXY_USER}:\${PROXY_PASS}@proxy.123proxy.cn:36923" \\
  -c -j 8 -x 2 --max-tries=3 --timeout=25 -i urls.txt`,
    codeNotes: [
      "注意 aria2c 原生仅支持 HTTP(S) 代理（不支持 SOCKS5），天然兼容 123Proxy 全线 HTTP 网关与长效静态代理",
      "使用 cURL 测试动态轮换时务必加上 -H 'Connection: close' 观察每次独立连接的出口变化",
      "大体积 TB 级开源归档或视频批量下载请评估 10Gbps+ 高带宽代理 IP"
    ],
    codeCtaHref: "/tools/proxy-auth-builder/",
    codeCtaLabel: "使用在线生成器自动编码 cURL 代理地址",
    faqs: [
      ["为什么我用 aria2c 填了 socks5:// 代理地址会报错？", "aria2c 客户端原生只支持 HTTP/HTTPS 代理，不支持 SOCKS5。直接传入 123Proxy 的 `http://user:pass@proxy.123proxy.cn:36923` 即可高速下载 HTTPS 目标链接。"],
      ["cURL 返回 `Proxy CONNECT aborted` 或 `407` 怎么快速排查？", "优先检查用户名中的 `+` 与密码特殊字符是否已做 URL 编码，并确认命令行所在服务器位于海外网络环境；详情可使用 /tools/proxy-error-diagnoser/。"],
      ["在 Linux 脚本里怎么限制 wget 或 aria2c 的单任务带宽避免打满机器？", "wget 可加 `--limit-rate=5m`，aria2c 可加 `--max-overall-download-limit=20M` 控制总下载速率。"],
      ["这些 CLI 命令都支持免费测试账号验证吗？", "全部支持。"]
    ],
    ctaTitle: "一条 cURL 即可实测 123Proxy 欧美亚出口质量与延迟",
    ctaText: "立即注册申请动态代理免费测试，30 秒在海外终端中跑通真实连通率测试。"
  }),

  integrationFingerprintBrowser: buildIntegrationPage({
    key: "fingerprint-browser-proxy",
    slug: "fingerprint-browser-proxy",
    toolName: "多环境浏览器（长效静态住宅）",
    name: "多环境浏览器配置长效静态住宅指南",
    title: "多环境浏览器配置 69 国长效静态住宅 ISP 指南（2027）| 123Proxy",
    keywords: "指纹浏览器静态住宅代理,AdsPower静态住宅IP配置,BitBrowser代理设置,69国独享静态住宅ISP,固定住宅IP",
    description: "2027 AdsPower / BitBrowser / 常规多环境浏览器接入 123Proxy 长效静态住宅 ISP 指南：覆盖 69 国独享固定住宅 IP（¥80/月起，不限流量）、HTTP 账密直连配置与合规使用边界。",
    h1: "多环境浏览器配置 123Proxy 69 国长效静态住宅 ISP 指南（2027）",
    lead: "面向跨境独立站本地化 QA 测试、多地区广告后台日常巡检与需要长期稳定海外住宅网络身份的合规业务，多环境浏览器（如 AdsPower、BitBrowser 及独立 Chromium Profile）最看重“100% 独享、不掉线、不轮换、不限流量”。本页详解 123Proxy 长效静态住宅的规范配置步骤。",
    badge: "独享静态住宅 ISP",
    heroFacts: [
      ["100% 独享固定", "整个套餐周期内固定同一真实住宅 ISP，不轮换"],
      ["69 国灵活自选", "涵盖美/英/德/法/日/韩/新/港/台/加/澳/巴等"],
      ["方案内不限流量", "单 IP 5–10Mbps，不怕浏览器加载图片和视频"],
      ["唯一接入规范", "协议选 HTTP · 认证选代理账密（不支持 SOCKS5）"]
    ],
    metrics: [
      ["¥80/IP 起", "长效静态住宅 ISP（500 IP 低至 ¥40/IP）"],
      ["¥40/IP 起", "长效静态机房 IP（1,000 IP 低至 ¥20/IP）"],
      ["69 个地区", "购买不锁地区，提取时按需选择"],
      ["9折 / 8折", "季付 9 折 · 半年及年付享 8 折"]
    ],
    tableTitle: "多环境浏览器场景下的静态与动态代理对比",
    tableIntro: "切勿混淆“独享固定长效静态”与“动态轮转住宅”，按业务连续性要求对号入座：",
    tableRows: [
      ["长期固定单一海外住宅身份（多月持续一致）", "周期内绝不换 IP、真实住宅 ISP、不限流量", "长效静态住宅（69 国独享）", "分配链接取固定 IP · 仅 HTTP 账密", "1 IP ¥80/月起（低至 ¥40）"],
      ["固定海外机房出口（常规后台/测试/白名单）", "周期内固定不轮换、不限流量、追求低价", "长效静态代理（69 国独享）", "分配链接取固定 IP · 仅 HTTP 账密", "1 IP ¥40/月起（低至 ¥20）"],
      ["高频切换国家抽测广告与本地化页面", "无需永久固定同一 IP，按需切换 190+ 国", "隧道住宅代理 / 不限量动态住宅", "固定网关 · HTTP(S) / SOCKS5", "¥20 起或 ¥600/月起"]
    ],
    workloadsTitle: "配置长效静态住宅最关键的三项操作核对",
    workloadsIntro: "按照以下三步配置，首次检测即可 100% 绿灯通过：",
    workloads: [
      { index: "01", title: "第一步：先调用控制台“分配链接”拿到真实 IP:PORT:USER:PASS", text: "切记“分配链接”是提取接口而非代理地址！在控制台获取每行一个 `IP:PORT:USER:PASS` 后妥善保存到本地台账，避免重复调用消耗可提额度。", meta: "接入手册：长效静态住宅手册", href: "/developers/products/static-residential-proxy/", linkLabel: "查看静态住宅完整手册" },
      { index: "02", title: "第二步：浏览器代理类型务必选择 HTTP（不是 SOCKS5）", text: "123Proxy 长效静态代理与长效静态住宅仅支持 HTTP 协议与分配的代理账密认证；在浏览器配置界面选择 `HTTP` 并分别填入主机、端口、用户名与密码。", meta: "对比详情：静态 ISP vs 机房 vs 动态", href: "/compare/static-isp-vs-datacenter-vs-residential/", linkLabel: "查看协议与认证边界" },
      { index: "03", title: "第三步：在海外合规环境运行并按时续费保留原 IP", text: "所有浏览器自动化与测试环境须在海外合规网络环境运行，严禁用于虚假账号、欺诈或翻墙；到期前在控制台及时续费即可持续保留原有固定 IP。", meta: "合规底线：合规使用边界", href: "/compliance/", linkLabel: "阅读合规使用规范" }
    ],
    codeTitle: "配置进浏览器前，先用一条命令验证分配到的独享静态住宅 IP",
    codeIntro: "把从控制台分配链接拿到的 `IP:PORT:USER:PASS` 先在海外终端校验连通性与归属国家，确认无误再填入浏览器：",
    codeLabel: "Shell · 独享长效静态住宅（HTTP 账密）一键验证",
    codeBadge: "Static ISP Verify",
    code: `# 假设控制台分配链接返回的一行静态住宅为：203.0.113.10:12345:static_user:static_pass
# 1. 仅使用 HTTP 协议 + 代理账密验证连通性与出口 IP
curl -sS -m 20 -x "http://static_user:static_pass@203.0.113.10:12345" "https://httpbin.org/ip"

# 2. 在多环境浏览器配置界面对应填写：
#    代理类型：HTTP（切勿选 SOCKS5）
#    代理主机：203.0.113.10
#    代理端口：12345
#    代理账号：static_user
#    代理密码：static_pass`,
    codeNotes: [
      "长效静态代理与长效静态住宅均不提供免费测试，最低支持 1 IP 起购（机房 ¥40、静态住宅 ¥80）",
      "批量采购阶梯大幅优惠：50 IP 静住 ¥3,200（¥64/IP）、100 IP ¥5,600（¥56/IP）、500 IP ¥20,000（¥40/IP），叠加半年/年付再享 8 折",
      "严禁使用静态住宅代理从事虚假注册、刷单、广告欺诈、绕过访问控制或个人翻墙"
    ],
    codeCtaHref: "/pricing.html?product=static-residential#configurator",
    codeCtaLabel: "打开长效静态住宅实时计价器查看 69 国清单",
    faqs: [
      ["为什么在浏览器里把长效静态住宅选成 SOCKS5 后测试连接失败？", "因为 123Proxy 长效静态代理与长效静态住宅仅支持 HTTP 协议与代理账密认证（HTTPS 网页通过 HTTP CONNECT 隧道正常访问），在浏览器中将代理类型切回 HTTP 即可正常连通。"],
      ["购买 10 个长效静态住宅 IP 可以分别选美国、英国、日本、德国和新加坡吗？", "可以。购买套餐时不锁定地区，在控制台提取分配每个固定 IP 时，均可在 69 个支持国家和地区清单中自由挑选。"],
      ["长效静态住宅提供免费试用吗？", "不提供。因为独享固定 IP 一旦分配即进入专属占用期，不提供免费测试，支持 1 IP（¥80/月）起购先做小规模验证。"],
      ["如果浏览器运行在中国大陆本地电脑上，能直连 123Proxy 长效静态住宅吗？", "不能。123Proxy 仅提供海外代理 IP 基础设施，不支持任何 VPN 或翻墙功能，相关业务环境须部署在海外合规网络环境（如海外云桌面/海外服务器）。"]
    ],
    ctaTitle: "需要 69 国 100% 独享、不限流量的长效静态住宅 ISP？",
    ctaText: "1 IP ¥80/月起，批量低至 ¥40/IP，叠加季付 9 折、半年/年付 8 折，支持国内企业对公转账与增值税发票。"
  })
};

export const phase3IntegrationOrder = [
  "integrationHub",
  "integrationCrawl4ai",
  "integrationFirecrawl",
  "integrationLangchain",
  "integrationCrawlee",
  "integrationHttpxAiohttp",
  "integrationImg2dataset",
  "integrationDockerK8s",
  "integrationCurlAria2",
  "integrationFingerprintBrowser"
];

export const phase3IntegrationLinks = [
  { href: "/integrations/", title: "2027 爬虫与 AI 框架集成中心", desc: "9 大现代 AI Agent、异步爬虫、容器与多模态下载代理集成总览" },
  { href: "/integrations/crawl4ai-proxy/", title: "Crawl4AI 代理集成", desc: "异步 Playwright 输出 LLM Markdown 与不限量端口配置" },
  { href: "/integrations/firecrawl-proxy/", title: "自托管 Firecrawl 代理配置", desc: "环境变量零改动接入固定网关，替代按页 SaaS 积分" },
  { href: "/integrations/langchain-llamaindex-rag/", title: "LangChain / LlamaIndex RAG", desc: "在线检索加载器局部注入代理网关，破解云主机 403" },
  { href: "/integrations/crawlee-apify-proxy/", title: "Crawlee 代理与 Session 配置", desc: "Node.js / Python ProxyConfiguration 对接隧道与不限量端口" },
  { href: "/integrations/httpx-aiohttp-async/", title: "Python httpx / aiohttp 异步高并发", desc: "Semaphore 对齐 5–500 并发线程与 429 指数退避模板" },
  { href: "/integrations/img2dataset-proxy/", title: "img2dataset 10Gbps+ 图片集下载", desc: "千万级 AI 图像数据集接入高带宽不限流量代理实践" },
  { href: "/integrations/docker-kubernetes-crawler/", title: "Docker / Kubernetes 集群代理", desc: "K8s Secret 注入固定网关、NO_PROXY 内网隔离与副本配额" },
  { href: "/integrations/curl-wget-aria2-proxy/", title: "cURL / wget / aria2 命令行代理", desc: "SOCKS5h 远端 DNS、断点续传与 30 秒链路延迟诊断" },
  { href: "/integrations/fingerprint-browser-proxy/", title: "多环境浏览器长效静态住宅指南", desc: "69 国独享不限流量静态住宅 ISP HTTP 账密配置规范" }
];
