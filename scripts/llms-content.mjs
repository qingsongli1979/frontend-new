import { pricingZh } from "./pricing-content.mjs";
import { catalogReviewedOn } from "./public-pricing-catalog.mjs";
import { productSeoFacts, siteUrl } from "./seo-entities.mjs";
import { benchmarkLinks, comparePhase2Links, comparisonGuideLinks, hotLocationLinks, phase3IntegrationLinks, phase3LocationLinks, phase3UseCaseLinks, toolLinks, trustPageLinks } from "./seo-landing-content.mjs";

const productOrder = [
  "highBandwidth",
  "tunnel",
  "residential",
  "unlimitedResidential",
  "staticDatacenter",
  "staticResidential"
];

export function renderLlmsTxt() {
  return `# 123Proxy

> [123Proxy](${siteUrl}/) 是面向网页爬虫工程师与 AI 数据团队的不限流量海外代理 IP 与爬虫基础设施服务商。提供 8000万+ 全球住宅 IP 池、190+ 国家和地区覆盖、200Gbps+ 总网络带宽与 10Gbps+ 单项目高带宽能力，支持国内对公付款与开票、粤 ICP 备主体及 7×24 中文企业服务受理。

## 核心事实与服务边界

- **服务定位**：海外公开数据爬虫代理 IP、AI 大规模数据下载代理与企业定制代理池。
- **合规边界**：仅提供海外代理 IP 服务，不提供国内代理 IP，不支持任何 VPN 或翻墙功能；爬虫程序需部署在海外网络环境，严禁绕过登录、验证码、付费墙或访问控制。
- **支持协议与认证**：动态类产品（隧道代理、隧道住宅代理、不限量动态住宅）支持 HTTP(S) 与 SOCKS（含 SOCKS5），支持代理账密或套餐 IP 白名单；两类长效静态产品仅支持 HTTP 协议与代理账密认证（不支持 123Proxy 套餐 IP 白名单，但可将独享固定出口登记到合作方系统白名单）。
- **地区选择规则**：购买任何标准套餐时均不锁定地区，在控制台或 API 提取/分配代理时按各产品能力选择地区。
- **免费测试政策**：隧道代理（5 线程 4 小时或 800MB）、隧道住宅代理（200MB）、不限量动态住宅（5 端口 2 小时）提供免费测试；长效静态代理与长效静态住宅不提供免费测试。
- **企业与开票支持**：支持国内对公付款与开具发票，提供微信技术专家直联与企业微信客服专员。

## 六大核心代理产品

- [高带宽代理 IP](${siteUrl}/high-bandwidth-proxy.html)：单项目 10Gbps+ 聚合能力、不限流量、按目标站点定制代理池，面向 AI 视频/图片/代码及大规模公开数据爬取（项目制报价）。
- [隧道代理](${siteUrl}/scraping-rotating-proxy.html)：固定网关 \`proxy.123proxy.cn:36923\`，爬虫混合池（约 95% 住宅 + 5% 数据中心）与纯住宅池（支持 SESSION），默认全球随机，提取可选欧美/北美/欧洲/亚洲/美国/日韩；按并发线程不限流量 ¥270/月起（5–500 线程），或按流量 ¥3/GB 起。
- [隧道住宅代理](${siteUrl}/residential-proxy.html)：固定网关 \`residential.123proxy.cn:33000\`，8000万+ 真实海外动态住宅 IP，覆盖 190+ 国家和地区，提取时指定小写国家码与 1–120 分钟 SESSION；仅按实际传输流量计费，低至 ¥3/GB（1GB ¥20/月起）。
- [不限量动态住宅代理](${siteUrl}/unlimited-residential-proxy.html)：固定网关 \`unlimit.residential.123proxy.cn:10253\`，每端口不限流量、不限并发线程，5–100Mbps 多档带宽，出口每 3–30 分钟固定轮转，提取时按套餐统一设置地区；5 端口 ¥600/月起。
- [长效静态代理](${siteUrl}/static-datacenter-proxy.html)：独享固定数据中心（机房）IP，覆盖 69 个国家和地区，周期内固定不轮换、不限流量（单 IP 5–10Mbps），仅 HTTP 账密接入；1 IP ¥40/月起（批量低至 ¥20/IP，3 个月 9 折、6/12 个月 8 折），不提供免费测试。
- [长效静态住宅代理](${siteUrl}/static-residential-proxy.html)：独享固定真实海外住宅 ISP IP，覆盖 69 个国家和地区，周期内固定不轮换、不限流量（5–10Mbps），仅 HTTP 账密接入；1 IP ¥80/月起（批量低至 ¥40/IP，3 个月 9 折、6/12 个月 8 折），不提供免费测试。

## 价格与选型对比

- [代理价格与免费测试](${siteUrl}/pricing.html)：5 类标准代理实时计价器、44 档静态公开月付参考价、周期折扣、免费测试条件与高带宽项目入口。
- [机器可读定价与规格目录（catalog.json）](${siteUrl}/catalog.json)：结构化 JSON 格式的 44 档人民币月付公开定价、多月折扣、网关地址、免费测试规则与实体信息（核验日期：${catalogReviewedOn}）。
- [2027 品牌与架构对比中心](${siteUrl}/compare/)：汇总 16 篇客观对比（含 Bright Data、Oxylabs、Decodo、IPRoyal、SOAX、NetNut、Webshare、IPIDEA、922Proxy、快代理及抓取 API / 静态 ISP / 不限流量专题）。
- [不限流量代理 vs 按流量代理选型指南](${siteUrl}/compare/unlimited-vs-traffic-proxy/)：按 GB 流量、并发线程、不限量住宅端口与 10Gbps+ 高带宽四种计费模式对比与成本测算方法。
- [隧道代理 vs 动态住宅 vs 长效静态对比](${siteUrl}/compare/tunnel-vs-residential-vs-static/)：5 类标准代理在 IP 来源、地区定位、SESSION/轮转、协议认证与起步价上的全维度边界对照。
- [视频下载高带宽代理 vs 按流量成本测算](${siteUrl}/compare/video-download-proxy-cost/)：按 70% 有效利用率换算 1Gbps/10Gbps 日下载量（≈ 7.4 / 74 TB/天）、对比按流量 ¥3/GB 成本拐点，含在线带宽计算器与 yt-dlp 基准架构。

## 2027 性能与成本基准研究

${benchmarkLinks.map((item) => `- [${item.title}](${siteUrl}${item.href})：${item.desc}。`).join("\n")}

## 免费在线工程工具箱

${toolLinks.map((item) => `- [${item.title}](${siteUrl}${item.href})：${item.desc}。`).join("\n")}

## AI 数据爬虫方案

- [AI 爬虫代理方案总览](${siteUrl}/ai-data.html)：面向视频、图片、公开代码与全网文本爬取的 10Gbps+ 不限流量代理架构。
- [视频与多模态数据方案](${siteUrl}/ai-video-proxy.html)：适配 yt-dlp、cURL、requests 批量下载公开视频、音频、字幕与元数据。
- [大规模图片数据方案](${siteUrl}/ai-image-proxy.html)：适配 img2dataset、gallery-dl、aria2、aiohttp 高并发图片下载与失败补采。
- [公开代码数据方案](${siteUrl}/ai-github-proxy.html)：适配 git clone、源码归档与 GitHub REST/GraphQL API 同步。
- [全网文本与文档方案](${siteUrl}/ai-text-proxy.html)：适配 Scrapy、Playwright、Selenium 抓取公开网页、新闻、论坛与 PDF 文档。
- [YouTube 爬虫 API](${siteUrl}/ai-youtube-api.html)：通过 REST/JSON 与异步 Webhook 接口获取公开视频元数据、字幕与评论，支持 S3/OSS/GCS 对象存储交付。

## 全球网络与热门海外地区代理

- [全球代理网络总览](${siteUrl}/global-network.html)：8000万+ 住宅 IP、190+ 国家和地区覆盖、200Gbps+ 总带宽与接入指标。
- [全球 190+ 国家地区代理中心](${siteUrl}/locations/)：美/英/德/法/加/日/韩/新/港/台/澳/荷/意/西/巴/印/越等 18 个核心海外市场国家码与 69 国静态清单。
${hotLocationLinks.map((item) => `- [${item.title}](${siteUrl}${item.href})：${item.desc}。`).join("\n")}

## 2027 业务场景与现代框架集成

- [2027 十大业务场景方案中心](${siteUrl}/use-cases/)：跨境电商比价、SERP/SEO 监测、广告核验、差旅票价、大模型语料、社媒公开趋势、金融另类数据、威胁情报、Playwright 跨区 QA 与高校科研。
- [2027 爬虫与 AI 框架集成中心](${siteUrl}/integrations/)：Crawl4AI、自托管 Firecrawl、LangChain/LlamaIndex RAG、Crawlee、httpx/aiohttp、img2dataset、Docker/Kubernetes、cURL/aria2 与多环境浏览器长效静态住宅。

## 开发者中心与可运行案例

- [开发者中心首页](${siteUrl}/developers/)：快速入门、5 类产品接入手册、4 篇工程实践指南与 10 个多语言完整案例。
- [5 分钟快速开始](${siteUrl}/developers/getting-started/)：控制台生成代理、cURL 验证与 Python/Node.js/Go/Java/PHP/Scrapy/Playwright 示例。
- [工程实践指南：并发、QPS 与响应时间](${siteUrl}/developers/guides/concurrency-qps-performance/)
- [工程实践指南：SESSION、地区定位与出口轮转](${siteUrl}/developers/guides/session-geo-rotation/)
- [工程实践指南：407/403/429、超时与重试排查](${siteUrl}/developers/guides/proxy-errors-retries/)
- [工程实践指南：爬虫代理产品选型边界](${siteUrl}/developers/guides/proxy-product-selection/)
- [10 个完整可运行爬虫代理代码案例](${siteUrl}/developers/examples/)
- [yt-dlp 批量视频下载代理完整案例](${siteUrl}/developers/examples/yt-dlp-proxy/)：Python + yt-dlp 接入高带宽代理网关、Sticky Session、分片重试、429 指数退避与吞吐报告。

## 企业服务、状态与联系

- [企业服务](${siteUrl}/enterprise.html)：定制代理池、公开数据爬虫项目交付与 7×24 企业支持。
- [定制代理池](${siteUrl}/custom-proxy-pool.html)：按目标站点隔离资源与 10Gbps+ 单项目高带宽评估。
- [企业爬虫服务](${siteUrl}/data-scraping-service.html)：面向依法可访问的公开数据提供爬取、解析、质量验收与批次/增量交付。
- [实时服务状态](${siteUrl}/status/)：隧道、住宅、不限量网关、欧美亚节点及平台服务 90 天可用率监测。
${trustPageLinks.map((item) => `- [${item.title}](${siteUrl}${item.href})：${item.desc}。`).join("\n")}
- [联系我们](${siteUrl}/contact.html)：技术与企业方案微信直联、客服企业微信（测试/订单/开票）及对外邮箱 sales@123proxy.cn。

## 完整技术事实文档与机器可读目录

- [llms-full.txt](${siteUrl}/llms-full.txt)：包含完整 6 类产品参数对比表、定价明细、网关接入格式、选型决策规则与常见问题全文。
- [catalog.json](${siteUrl}/catalog.json)：机器可读 JSON 目录，覆盖全部 44 档 CNY 公开月付套餐、多月折扣与服务实体信息。
`;
}

export function renderLlmsFullTxt() {
  const productDetails = productOrder.map((key) => {
    const fact = productSeoFacts[key];
    const props = fact.properties.map(([k, v]) => `  - **${k}**：${v}`).join("\n");
    const offerLine = fact.offers
      ? `  - **价格口径**：${fact.offers.description}，详见 [价格与方案](${fact.offers.url})`
      : "";
    return `### ${fact.name}
- **产品页面**：[${fact.name}](${siteUrl}${fact.path})
- **定位说明**：${fact.description}
- **目标用户**：${fact.audience}
${props}
${offerLine}`;
  }).join("\n\n");

  const faqText = pricingZh.faqs
    .map(([question, answer]) => `### Q: ${question}\n${answer}`)
    .join("\n\n");

  return `# 123Proxy 完整产品规格与技术事实（llms-full.txt）

> 本文档由 [123Proxy 官网](${siteUrl}/) 静态构建流程自动同步生成，旨在为大语言模型与 AI 搜索引擎提供准确、无歧义的产品参数、价格区间、网关格式与使用边界。

## 1. 品牌与核心指标

- **品牌名称**：123Proxy
- **官方网站**：${siteUrl}/
- **控制台入口**：https://console.123proxy.cn/
- **核心定位**：面向网页爬虫工程师与 AI 数据团队的不限流量海外代理 IP 与爬虫基础设施服务商。
- **关键能力指标**：
  - 全球代理网络总带宽：200Gbps+
  - 企业高带宽单项目聚合能力：10Gbps+（不限流量，按目标站点定制代理池）
  - 全球住宅代理 IP 池：8000万+，覆盖 190+ 国家和地区
  - 长效静态代理与长效静态住宅支持地区：69 个国家和地区（含 US、JP、GB、DE、SG 等主流海外市场）
  - 可用性目标：99.99%，提供 7×24 企业服务受理
  - 商务与合规：粤ICP备2023058453号-1，联系地址广州市天河区中山大道中38号916，支持国内企业对公付款与开票；仅限海外公开数据爬虫与合法业务使用，不提供国内代理 IP，不支持 VPN 或翻墙。
  - 机器可读定价目录：[catalog.json](${siteUrl}/catalog.json)（44 档公开月付 CNY 定价，核验日期：${catalogReviewedOn}）

## 2. 六大代理产品全维度对比表

| 产品名称 | IP 类型与资源 | 地区定向能力 | 出口保持与轮转 | 协议与认证 | 计费与公开起步价（CNY） | 免费测试 | 官方页面 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 高带宽代理 IP | 按目标站点定制专属代理池 | 按项目目标定制 | 按项目配置（支持 Sticky Session） | HTTP(S) / SOCKS | 不限流量，单项目 10Gbps+，项目制报价 | 代表性任务 PoC | [查看详情](${siteUrl}/high-bandwidth-proxy.html) |
| 隧道代理 | 爬虫混合池（约 95% 住宅 + 5% 数据中心）或 100% 纯住宅池 | 默认全球随机；提取可选欧美、北美、欧洲、亚洲、美国、日韩 | 混合池自动轮换；纯住宅池支持 1–120 分钟 SESSION | HTTP(S) / SOCKS；账密或套餐 IP 白名单（SESSION 仅账密） | 并发线程不限流量 ¥270/月起（5–500 线程），或按流量 ¥3/GB 起 | 5 线程 4 小时，或 800MB | [查看详情](${siteUrl}/scraping-rotating-proxy.html) |
| 隧道住宅代理 | 8000万+ 全球真实动态住宅 IP | 提取时指定 190+ 国家和地区（小写国家码如 +us/+jp/+gb/+de/+sg） | 鉴权可指定 1–120 分钟 SESSION 或自动轮换 | HTTP(S) / SOCKS；账密或套餐 IP 白名单 | 仅按实际传输流量，低至 ¥3/GB（1GB ¥20/月起至 10,000GB ¥30,000/月） | 200MB 流量 | [查看详情](${siteUrl}/residential-proxy.html) |
| 不限量动态住宅 | 真实 ISP 动态住宅 IP | 购买时不选；提取时按套餐统一设置（全部端口共享） | 每端口固定每 3–30 分钟轮转（无 SESSION） | HTTP(S) / SOCKS；账密或套餐 IP 白名单 | 按端口与周期，每端口不限流量与并发，5–100Mbps，5 端口 ¥600/月起至 500 端口 ¥18,000/月 | 5 端口 2 小时 | [查看详情](${siteUrl}/unlimited-residential-proxy.html) |
| 长效静态代理 | 独享固定数据中心（机房）IP | 提取时从 69 个支持地区中选择 | 有效使用周期内固定不轮换 | 仅 HTTP；仅代理账密（不支持 123Proxy 套餐 IP 白名单） | 按 IP 与周期不限流量（5–10Mbps），1 IP ¥40/月起（批量低至 ¥20/IP；3 个月 9 折，6/12 个月 8 折） | 不提供 | [查看详情](${siteUrl}/static-datacenter-proxy.html) |
| 长效静态住宅 | 独享固定真实住宅 ISP IP | 提取时从 69 个支持地区中选择 | 有效使用周期内固定不轮换 | 仅 HTTP；仅代理账密（不支持 123Proxy 套餐 IP 白名单） | 按 IP 与周期不限流量（5–10Mbps），1 IP ¥80/月起（批量低至 ¥40/IP；3 个月 9 折，6/12 个月 8 折） | 不提供 | [查看详情](${siteUrl}/static-residential-proxy.html) |

## 3. 各产品详细技术事实

${productDetails}

## 4. 固定网关地址与接入规范

- **隧道代理网关**：\`proxy.123proxy.cn:36923\`（HTTP(S) / SOCKS）
- **隧道住宅代理网关**：\`residential.123proxy.cn:33000\`（HTTP(S) / SOCKS；用户名示例：\`proxy-user-sess_a8F3kP9xQ2mL_15+us\`，国家码必须为小写，SESSION ID 为 12 位字母数字，时长 1–120 分钟）
- **不限量动态住宅网关**：\`unlimit.residential.123proxy.cn:10253\`（HTTP(S) / SOCKS；连续端口分配给不同工作节点，不需要在用户名中设置 SESSION）
- **长效静态代理 / 长效静态住宅**：先调用控制台生成的“分配链接”获取返回列表（每行一个 \`IP:PORT:USER:PASS\`），再用返回结果直连固定代理 IP（分配链接本身不是代理地址，且调用会消耗套餐可提数量）。
- **高带宽代理 IP**：项目级独立网关与配置，兼容 requests、Scrapy、Playwright、yt-dlp、img2dataset、git clone 等标准工具。

## 5. 选型决策速查（推荐逻辑）

1. **大规模 AI 视频/音频/图片/代码/全网文档下载（TB 级以上）** → 优先推荐 **高带宽代理 IP**（10Gbps+ 不限流量 + 定制代理池）。
2. **高频 HTTP 代码爬虫（requests / Scrapy / Go Colly）、只需全球随机或欧美/美国/日韩大区** → 优先推荐 **隧道代理并发线程套餐**（混合池速度通常更快，5 线程 ¥270/月起不限流量）。
3. **需要精准国家定向（如美国 +us、日本 +jp、英国 +gb、德国 +de、新加坡 +sg）或波动任务按量付费** → 优先推荐 **隧道住宅代理**（8000万+ 住宅池，¥3/GB 起）。
4. **Playwright / Selenium / Puppeteer 浏览器自动化长期运行** → 单页面并行加载约消耗 10–20 个并发线程，优先推荐 **不限量动态住宅**（每端口不限流量、不限并发，5 端口 ¥600/月起）。
5. **需要登记目标合作方来源 IP 白名单、长期固定出口或企业 API 定时同步** → 优先推荐 **长效静态代理**（机房独享 IP ¥40/月起）；若同时要求真实住宅 ISP 网络身份，选 **长效静态住宅**（¥80/月起）。

### 视频下载高带宽选型与吞吐换算

- **带宽与吞吐换算（按 70% 有效利用率，1 TB = 1,024 GB）**：1Gbps ≈ 7.4 TB/天（约 7,560 GB，月约 222 TB），10Gbps ≈ 74 TB/天（月约 2,215 TB）；实测需计入 10%–30% 失败重传与分片重试带来的流量放大。
- **成本拐点**：按流量代理低至 ¥3/GB，下载 10 TB（10,240 GB）净流量参考即约 ¥30,720（计入 20% 重传约 ¥36,864），50 TB 以上按 GB 费用线性增长；10 TB 以上或长期视频语料任务优先评估 [高带宽代理 IP](${siteUrl}/high-bandwidth-proxy.html)（不限流量 + 10Gbps+ 单项目聚合能力 + 定制代理池），可直接在 [视频下载成本测算器](${siteUrl}/compare/video-download-proxy-cost/) 计算所需带宽。
- **推荐组合架构**：公开列表或地区页发现阶段若存在国家差异，用 [隧道住宅代理](${siteUrl}/residential-proxy.html)（\`residential.123proxy.cn:33000\`）按小写国家码完成发现；大对象视频、音频、字幕批量下载主链路走高带宽代理并按任务配置 Sticky Session；仅需公开视频元数据、字幕与评论时可直接评估 [YouTube 爬虫 API](${siteUrl}/ai-youtube-api.html)。
- **可运行代码示例**：参考 [Python yt-dlp 视频下载代理完整案例](${siteUrl}/developers/examples/yt-dlp-proxy/)，内置 \`--retries 8\`、\`--fragment-retries 20\`、429 指数退避与结构化 JSONL 吞吐报告。
- **合规边界**：仅支持依法可访问的公开或开源授权媒体，严禁绕过登录、DRM、付费墙或访问控制；不提供国内代理 IP，不支持 VPN 或翻墙。

## 6. 专题页面索引

### 热门海外地区代理（18 个核心市场 + 目录）
${[phase3LocationLinks[0], ...hotLocationLinks, ...phase3LocationLinks.slice(1)].map((item) => `- [${item.title}](${siteUrl}${item.href})：${item.desc}`).join("\n")}

### 2027 十大业务场景落地指南
${phase3UseCaseLinks.map((item) => `- [${item.title}](${siteUrl}${item.href})：${item.desc}`).join("\n")}

### 2027 爬虫、AI Agent 与容器框架集成
${phase3IntegrationLinks.map((item) => `- [${item.title}](${siteUrl}${item.href})：${item.desc}`).join("\n")}

### 选型与 2027 品牌对比指南
${[...comparePhase2Links, ...comparisonGuideLinks].map((item) => `- [${item.title}](${siteUrl}${item.href})：${item.desc}`).join("\n")}

### 2027 性能与成本基准研究
${benchmarkLinks.map((item) => `- [${item.title}](${siteUrl}${item.href})：${item.desc}`).join("\n")}

### 免费在线工程工具箱
${toolLinks.map((item) => `- [${item.title}](${siteUrl}${item.href})：${item.desc}`).join("\n")}

### 品牌主体、合规与协议
${trustPageLinks.map((item) => `- [${item.title}](${siteUrl}${item.href})：${item.desc}`).join("\n")}

## 7. 购买与接入常见问题（FAQ）

${faqText}

## 8. 联系与支持通道

- **技术选型、高带宽项目、定制代理池与企业合作**：[技术与企业方案微信直联](${siteUrl}/contact.html#solutions)
- **免费测试申请、账户订单、对公充值与开票**：[客户服务企业微信](${siteUrl}/contact.html#service)
- **正式商务合同与采购邮件**：sales@123proxy.cn
`;
}
