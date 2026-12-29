const registerUrl = "https://console.123proxy.cn/register.html";

export const benchmarkPages = {
  benchmarkHub: {
    key: "benchmark-hub",
    kind: "collection",
    output: "benchmarks/index.html",
    route: "/benchmarks/",
    breadcrumbParent: null,
    name: "2027 代理性能与成本基准研究",
    serviceType: "2027 海外代理 IP 成本与吞吐基准研究中心",
    title: "2027 海外代理 IP 性能与成本基准研究 - 每 TB 成本、Playwright 带宽与 TCO 报告 | 123Proxy",
    keywords: "2027代理IP基准测试,海外代理每TB成本,Playwright代理带宽对比,爬虫TCO成本模型,不限流量代理性价比研究",
    description: "123Proxy 2027 工程基准研究中心：以可复现的人民币定价与吞吐公式，系统拆解每 TB 代理成本曲线、Playwright 浏览器 vs HTTP 流量并发倍数、托管抓取 API vs 自建代理 TCO 总成本。",
    h1: "2027 海外代理 IP 性能与成本基准研究中心",
    lead: "面向爬虫架构师与 AI 数据负责人，所有基准研究均基于 123Proxy 公开人民币 44 档月价（/catalog.json）与标准排队论、网络带宽公式构建，提供可复现的验证代码与直接可用的选型拐点。",
    primaryCta: { label: "打开代理带宽与成本计算器", href: "/tools/bandwidth-cost-calculator/", external: false, icon: "calculator" },
    secondaryCta: { label: "查看 44 档人民币公开价", href: "/pricing.html#published-tiers", external: false, icon: "tag" },
    points: [
      "全部基于 CNY 实付档位建模",
      "计入 10%–30% 重试流量放大",
      "附 Python 压测与采样验证代码",
      "联动在线工具一键代入自身业务参数"
    ],
    panelTitle: "2027 基准核心发现",
    panelBadge: "3 篇量化报告",
    heroFacts: [
      ["每 TB 拐点", "超过 300–500GB/月即应评估不限流量"],
      ["浏览器倍率", "Playwright 流量较 HTTP 放大 15–35 倍"],
      ["API vs 自建", "超过 100–300 万次/月自建代理省 60%+"],
      ["AI 视频下载", "1Gbps 70% 利用率 ≈ 7.4 TB/天"]
    ],
    metrics: [
      ["3 篇", "2027 量化成本与吞吐研究"],
      ["¥3/GB 起", "按流量住宅大档位公开参考线"],
      ["15–35×", "未阻断资源的无头浏览器流量放大"],
      ["100% 开源公式", "全部支持自定义参数复算"]
    ],
    navLinks: [
      ["#comparison", "2027 基准报告目录"],
      ["#scenarios", "核心工程结论速览"],
      ["#code", "复现采样脚本"],
      ["#faq", "方法论说明"],
      ["#related", "对比页与在线工具"]
    ],
    tableTitle: "123Proxy 2027 工程基准与成本研究索引",
    tableIntro: "每篇研究均包含完整人民币对照表、关键拐点公式与可直接运行的采样验证代码：",
    tableHeaders: ["研究报告", "核心问题", "关键量化结论", "配套交互工具", "阅读入口"],
    tableRows: [
      ["2027 每 TB 代理成本基准报告", "从 100GB 到 100TB 选按流量还是不限流量？", "10TB 净流量按 ¥3/GB 含重试约 ¥36,864；并发线程/高带宽可显著封顶成本", { label: "带宽与成本计算器", href: "/tools/bandwidth-cost-calculator/" }, { label: "阅读报告", href: "/benchmarks/cost-per-tb-2027/" }],
      ["2027 Playwright vs HTTP 带宽与并发基准", "浏览器自动化为何瞬间吃光流量包与线程？", "单页并行 10–20 请求、体积放大 15–35×；资源拦截 + 不限量端口可降本 70%+", { label: "并发与端口换算器", href: "/tools/concurrency-port-calculator/" }, { label: "阅读报告", href: "/benchmarks/playwright-vs-http-bandwidth-2027/" }],
      ["2027 抓取 API vs 自建代理 TCO 模型", "计入云主机与维护人力后，何时告别按次 API？", "100 万–1,000 万请求/月阶段自建代理架构总 TCO 可节省 60%–85%", { label: "架构对比指南", href: "/compare/scraping-api-vs-proxy/" }, { label: "阅读报告", href: "/benchmarks/scraping-api-vs-proxy-tco-2027/" }],
      ["视频下载高带宽 vs 按流量成本测算", "10TB–500TB 视频语料需要多大持续带宽？", "1Gbps ≈ 7.4 TB/天，10Gbps ≈ 74 TB/天（70% 利用率）；10TB+ 优选高带宽", { label: "视频带宽测算器", href: "/compare/video-download-proxy-cost/#calculator" }, { label: "查看专题", href: "/compare/video-download-proxy-cost/" }]
    ],
    tableNote: "所有基准测算均严格遵循 1 TB = 1,024 GB、1 Byte = 8 bits 标准换算，并以 123Proxy 公开 CNY 目录（/catalog.json）作为价格输入。",
    workloadsTitle: "三大基准研究对应的直接落地动作",
    workloadsIntro: "把基准结论转化为架构调整，通常只需调整代理计费类型或优化客户端请求行为：",
    workloads: [
      { index: "01", title: "用真实样本先测“有效每 GB 产出”", text: "不要仅按页面估算流量——必须把 TLS 握手、重定向、压缩比与 10%–30% 重试字节纳入实测，才能准确落在最佳计费区间。", meta: "工具：代理带宽与 CNY 成本计算器", href: "/tools/bandwidth-cost-calculator/", linkLabel: "立即测算业务月成本" },
      { index: "02", title: "为无头浏览器拦截非必要媒体与埋点", text: "在 Playwright 中拦截字体、视频、广告与统计脚本可削减 50%–75% 传输体积；持续运行集群再切换至不限量动态住宅端口。", meta: "深度研究：Playwright vs HTTP 基准", href: "/benchmarks/playwright-vs-http-bandwidth-2027/", linkLabel: "查看浏览器优化代码" },
      { index: "03", title: "将常规站点与高吞吐下载分层路由", text: "列表发现走精准国家住宅、高频 HTML 走隧道并发、TB 级音视频走 10Gbps+ 高带宽，组合路由往往比单一池省钱一半以上。", meta: "完整对比：2027 品牌与架构对比中心", href: "/compare/", linkLabel: "进入对比中心" }
    ],
    codeTitle: "复现方法：用 20 行 Python 统计你目标站点的真实单页字节与延迟",
    codeIntro: "每个目标站点的响应体积和限流比例都不同。先运行以下采样脚本测出 `avg_kb`、`avg_latency` 与 `retry_ratio`，再填入在线计算器即可得到精准预算。",
    codeLabel: "Python · 目标站点基准采样与重试放大测算",
    codeBadge: "Benchmark Methodology",
    code: `import os
import time
import requests

proxy_url = f"http://{os.environ['PROXY_USER']}:{os.environ['PROXY_PASS']}@proxy.123proxy.cn:36923"
proxies = {"http": proxy_url, "https": proxy_url}
targets = ["https://quotes.toscrape.com/page/1/", "https://books.toscrape.com/"] * 10

ok_bytes, total_bytes, ok_cnt, latencies = 0, 0, 0, []
for url in targets:
    t0 = time.perf_counter()
    try:
        r = requests.get(url, proxies=proxies, timeout=(10, 25))
        total_bytes += len(r.content)
        if r.status_code == 200:
            ok_cnt += 1
            ok_bytes += len(r.content)
            latencies.append(time.perf_counter() - t0)
    except requests.RequestException:
        pass

avg_kb = (ok_bytes / max(ok_cnt, 1)) / 1024
avg_ms = (sum(latencies) / max(len(latencies), 1)) * 1000
print(f"有效率 {ok_cnt}/{len(targets)} | 平均耗时 {avg_ms:.0f}ms | 有效单页 {avg_kb:.1f}KB | 流量放大 {total_bytes/max(ok_bytes,1):.2f}x")`,
    codeNotes: [
      "采样时务必统计包含失败/重试在内的总传输字节，按流量套餐正是按总传输字节扣减",
      "并发需求遵循 Little's Law：所需并发线程 ≈ 目标 QPS × 平均端到端响应秒数",
      "可先用 123Proxy 动态产品免费测试完成真实站点基准采样，再决定正式套餐"
    ],
    codeCtaHref: "/tools/",
    codeCtaLabel: "打开全部 4 个免费在线代理工程工具",
    faqIntro: "说明 123Proxy 2027 基准报告的数据口径、计算假设与复现方式。",
    faqs: [
      ["基准报告里的价格数据来源是什么？", "123Proxy 所有价格均直接取自官网 /pricing.html 与机器可读目录 /catalog.json 的公开月付人民币参考档位（不含多月 9 折/8 折额外优惠，若按季/半年/年采购实际成本会更低）。"],
      ["为什么报告强调计入 10%–30% 重试放大？", "在真实海外公开网站爬取中，网络抖动、目标站点偶发 429/503 或 HLS 分片重拉不可避免。只算落盘净数据量会低估按 GB 流量套餐 15%–30% 的真实支出。"],
      ["不同行业目标站点的基准数字会差异很大吗？", "会。纯 JSON 接口单次可能仅 15KB，而未裁剪的现代电商或内容页经 Playwright 渲染可能超过 3MB。因此建议结合我们的采样脚本和在线计算器代入你自己的目标参数。"],
      ["AI 大规模数据集团队可以申请定制 PoC 基准测试吗？", "可以。针对 10TB 以上视频、图片、代码或全网文档任务，可通过 /contact.html#solutions 联系架构师，使用代表性公开样本开展高带宽 PoC 实测。"]
    ],
    relatedTitle: "延伸探索：免费工程工具与 2027 品牌对比",
    relatedIntro: "将基准结论直接代入交互式计算器，或横向比选主流海外代理商。",
    ctaTitle: "想基于你的真实目标站点出一份专属吞吐与成本评估？",
    ctaText: "提供预计日抓取量或月总 TB 数、抓取引擎与目标区域，获取免费动态测试或高带宽 PoC 评估。"
  },

  benchmarkCostPerTb2027: {
    key: "benchmark-cost-per-tb-2027",
    kind: "benchmark",
    output: "benchmarks/cost-per-tb-2027/index.html",
    route: "/benchmarks/cost-per-tb-2027/",
    breadcrumbParent: { name: "2027 基准研究", href: "/benchmarks/" },
    name: "2027 海外代理每 TB 成本基准报告",
    serviceType: "2027 海外代理 IP 每 TB 人民币成本基准研究",
    title: "2027 海外代理每 TB 成本基准报告：按 GB 住宅 vs 并发线程 vs 端口 vs 10Gbps+ 高带宽 | 123Proxy",
    keywords: "2027代理IP每TB成本,大流量代理IP多少钱,按流量vs不限流量成本拐点,海外代理成本基准,10TB爬虫代理预算",
    description: "2027 量化拆解海外代理 IP 从 100GB 到 100TB 的真实人民币成本曲线：对比隧道住宅按流量（¥20–¥3/GB）、隧道并发线程（¥270/月起）、不限量住宅端口（¥600/月起）与 10Gbps+ 高带宽代理的成本拐点。",
    h1: "2027 海外代理每 TB 成本基准报告：100GB 到 100TB 计费拐点拆解",
    lead: "在海外爬虫与 AI 数据下载中，单价从 ¥20/GB 降到 ¥3/GB 看起来很便宜，但一旦月传输量突破 500GB 甚至达到 10TB–100TB，按 GB 计费仍会产生数万至数十万元账单。本报告基于 123Proxy 公开 CNY 阶梯，精确标出每一档规模的最优计费口径。",
    primaryCta: { label: "代入你的用量在线算月费", href: "/tools/bandwidth-cost-calculator/", external: false, icon: "calculator" },
    secondaryCta: { label: "查看 44 档人民币公开价", href: "/pricing.html#published-tiers", external: false, icon: "tag" },
    points: [
      "1 TB = 1,024 GB 严格工程口径",
      "含 +20% 失败重传流量放大对照",
      "直接映射 123Proxy 公开 CNY 档位",
      "覆盖 HTTP、浏览器与 AI 媒体三大负载"
    ],
    panelTitle: "每 TB 成本核心拐点（2027）",
    panelBadge: "CNY 成本研究",
    heroFacts: [
      ["< 100 GB / 月", "按流量住宅（¥20–¥8/GB）最灵活"],
      ["300 GB – 3 TB / 月", "隧道并发 / 不限量端口性价比反超"],
      ["10 TB 净流量按 GB", "含 20% 重试按 ¥3/GB 约 ¥36,864"],
      ["10 TB – 100+ TB", "高带宽代理 IP（10Gbps+）封顶周期成本"]
    ],
    metrics: [
      ["¥800", "隧道住宅 100GB 月价（¥8/GB）"],
      ["¥5,000", "隧道住宅 1,000GB 月价（¥5/GB）"],
      ["¥30,000", "隧道住宅 10,000GB 月价（¥3/GB）"],
      ["¥270–¥600", "隧道并发 / 不限量端口不限流量起步价"]
    ],
    navLinks: [
      ["#comparison", "100GB–100TB 成本矩阵"],
      ["#scenarios", "三道关键省钱拐点"],
      ["#code", "自动成本曲线测算代码"],
      ["#faq", "研究口径问答"],
      ["#related", "其他基准与工具"]
    ],
    tableTitle: "100GB 至 100TB 月度传输量：不同计费口径人民币参考支出对照（2027）",
    tableIntro: "统一按 `1 TB = 1,024 GB` 与常规 `+20%` 重试放大计算实际代理传输量，对比按流量住宅与不限流量架构的月度支出区间：",
    tableHeaders: ["月净数据量（含 20% 重试）", "所需稳态带宽（70% 利用率）", "隧道住宅按流量（参考月价）", "隧道代理并发 / 不限量端口参考", "2027 推荐计费模型"],
    tableRows: [
      ["100 GB（实传 ≈ 120 GB）", "≈ 0.5 Mbps", "100GB 档 ¥800（¥8/GB）起", "5 并发隧道 ¥270/月（需大区匹配）", "需精准 190 国选隧道住宅；大区 HTTP 选 5 并发隧道"],
      ["500 GB（实传 ≈ 600 GB）", "≈ 2.7 Mbps", "500GB 档 ¥3,000（¥6/GB）起", "10–20 并发隧道 ¥540–¥1,080 或 5–15 端口 ¥600–¥1,365", "持续任务拐点已至：优先切并发线程或不限量端口"],
      ["1 TB（实传 ≈ 1,229 GB）", "≈ 5.4 Mbps", "1,000GB 档 ¥5,000（¥5/GB）起", "20–50 并发隧道 ¥1,080–¥2,700 或 15–25 端口 ¥1,365–¥2,100", "不限流量并发/端口可较按 GB 节省 50%–75%"],
      ["5 TB（实传 ≈ 6,144 GB）", "≈ 27 Mbps", "按 ¥3.5–¥4/GB 估算约 ¥21,500–¥24,500", "50–100 并发隧道 ¥2,700–¥4,950 或 50–100 端口 ¥3,800–¥7,000", "强烈建议全面采用不限流量并发、端口或高带宽评估"],
      ["10 TB（实传 ≈ 12,288 GB）", "≈ 54 Mbps", "按最低 ¥3/GB 估算约 ¥36,864", "高带宽代理 IP（项目制不限流量）或高档并发/端口", "10TB 以上进入高带宽代理 IP 高性价比评估区"],
      ["50 TB（实传 ≈ 61,440 GB）", "≈ 271 Mbps", "按最低 ¥3/GB 线性放大 ≈ ¥184,320", "高带宽代理 IP（10Gbps+ 单项目不限流量定制池）", "高带宽代理 IP 固定周期总价，彻底规避重试账单失控"],
      ["100 TB（实传 ≈ 122,880 GB）", "≈ 542 Mbps", "按最低 ¥3/GB 线性放大 ≈ ¥368,640", "高带宽代理 IP（多节点聚合 + 定制代理池 PoC）", "必须采用高带宽不限流量定制架构"]
    ],
    tableNote: "说明：隧道代理按并发线程支持默认全球随机与欧美/北美/欧洲/亚洲/美国/日韩 6 大区；若任务严格要求单一小众国家（如单一瑞士/波兰纯住宅）且月流量不大，仍以隧道住宅按流量为主。",
    workloadsTitle: "读懂每 TB 成本曲线后的三条预算优化法则",
    workloadsIntro: "大多数团队的代理超支都发生在“任务扩容了 10 倍，却仍沿用冷启动时的按 GB 套餐”：",
    workloads: [
      { index: "01", title: "在 300–500GB/月 处主动触发计费切换复盘", text: "冷启动期买 10GB–100GB 隧道住宅非常明智；但一旦月消耗连续超过 300GB，立即核算并发线程或端口不限量，往往可直接腰斩月支出。", meta: "交互测算：代理带宽与成本计算器", href: "/tools/bandwidth-cost-calculator/", linkLabel: "立即测算切换省幅" },
      { index: "02", title: "把“发现阶段”与“下载阶段”拆分计费", text: "用少量隧道住宅流量（几十 GB）跑精准国家列表发现，把占比 95% 体积的详情页、图片和视频文件路由至不限流量隧道或高带宽代理。", meta: "视频专项：视频下载成本测算器", href: "/compare/video-download-proxy-cost/", linkLabel: "查看混合路由案例" },
      { index: "03", title: "稳定生产任务叠加季付 9 折与半年/年付 8 折", text: "确认目标站点长期运行后，隧道代理、隧道住宅、不限量动态住宅与两类长效静态均可叠加 3 个月 9 折、6/12 个月 8 折，再降 10%–20% 有效单价。", meta: "公开档位：查看完整 44 档表", href: "/pricing.html#published-tiers", linkLabel: "核对全部公开档位" }
    ],
    codeTitle: "用 Python 复现任意月流量下的按 GB 与不限流量成本对比",
    codeIntro: "以下 25 行脚本基于 123Proxy 真实公开阶梯计算任意月传输量（GB）对应的按流量住宅费用与持续 Mbps 需求：",
    codeLabel: "Python · 123Proxy 每 TB 代理成本拐点复算脚本",
    codeBadge: "2027 Cost Model",
    code: `# 基于 123Proxy 公开 CNY 阶梯复算月传输量（含重试）成本
RESIDENTIAL_TIERS = [
    (1, 20), (10, 150), (30, 360), (50, 500), (100, 800),
    (500, 3000), (1000, 5000), (3000, 12000), (10000, 30000),
]

def estimate_residential_cny(effective_gb: float) -> float:
    for cap, price in RESIDENTIAL_TIERS:
        if effective_gb <= cap:
            return price
    return round(effective_gb * 3.0)  # 10,000GB 以上按 ¥3/GB 基准线

for net_tb in [0.1, 0.5, 1, 5, 10, 50, 100]:
    eff_gb = net_tb * 1024 * 1.20  # 计入 +20% 重试放大
    mbps = (eff_gb * 8 * 1024) / (30 * 86400 * 0.70)
    res_cny = estimate_residential_cny(eff_gb)
    print(f"净量 {net_tb:>5} TB -> 实传 {eff_gb:>8.0f} GB | 稳态 {mbps:>6.1f} Mbps | 按流量参考 ¥{res_cny:>8,}")`,
    codeNotes: [
      "上式按 30 天均匀持续下载与 70% 有效链路利用率折算稳态 Mbps；若任务集中在夜间 8 小时跑完，峰值带宽需乘以 3 倍",
      "10,000GB 以上按 ¥3/GB 折算每 TB 净流量（含 20% 重试）≈ ¥3,686/TB，50TB 即超 ¥18 万，必须切高带宽不限流量",
      "可直接打开在线计算器输入每日页面数、单页体积与重试率实时比选"
    ],
    codeCtaHref: "/tools/bandwidth-cost-calculator/",
    codeCtaLabel: "打开交互式代理带宽与 CNY 成本计算器",
    faqIntro: "关于每 TB 代理成本计算假设与 123Proxy 不限流量切换时机的常见疑问。",
    faqs: [
      ["为什么 1 TB 按 1,024 GB 而不是 1,000 GB 算？", "代理网关流量计量与操作系统字节统计普遍采用二进制换算（1 TB = 1,024 GB），按 1,024 GB 测算更保守，不会在实际结算时出现预算缺口。"],
      ["按并发线程隧道代理真的能跑到每 TB 几百元人民币吗？", "对于响应较快（0.5–1.5 秒）且单页 100KB–500KB 的公开网页或静态资源，50 并发线程（¥2,700/月）持续满载月传输可达 5–15 TB，折合每 TB 确实仅需数百元人民币；具体取决于目标站点的实际吞吐上限。"],
      ["如果我的任务有 80% 流量只需欧美大区，20% 需要日本/新加坡精准国家，怎么买最省钱？", "采用混合路由：80% 欧美大流量走隧道代理并发线程（提取选“欧美”），20% 精准国家走隧道住宅代理（+jp/+sg），既满足定向精度又把整体每 TB 成本压到最低。"],
      ["10Gbps+ 高带宽代理如何获取准确报价？", "高带宽代理按目标站点难度、所需聚合带宽与周期项目制报价，支持先用代表性公开样本开展 PoC 测试，可通过 /contact.html#solutions 联系技术方案专家。"]
    ],
    relatedTitle: "继续阅读 2027 基准报告与在线工具",
    relatedIntro: "结合浏览器带宽研究、TCO 模型与在线计算器细化你的代理预算。",
    ctaTitle: "当前月消耗超过 500GB，想评估切换不限流量能省多少？",
    ctaText: "把现有月流量、目标区域和抓取类型告知技术方案专家，免费核算最匹配的不限流量档位并开通免费测试。"
  },

  benchmarkPlaywrightVsHttp2027: {
    key: "benchmark-playwright-vs-http-bandwidth-2027",
    kind: "benchmark",
    output: "benchmarks/playwright-vs-http-bandwidth-2027/index.html",
    route: "/benchmarks/playwright-vs-http-bandwidth-2027/",
    breadcrumbParent: { name: "2027 基准研究", href: "/benchmarks/" },
    name: "2027 Playwright vs HTTP 带宽与并发基准",
    serviceType: "2027 Playwright 无头浏览器与 HTTP 爬虫带宽并发基准研究",
    title: "2027 Playwright 浏览器 vs HTTP 直连爬虫代理流量与并发基准报告 | 123Proxy",
    keywords: "Playwright代理流量消耗,无头浏览器代理并发,Playwright省流量拦截,Selenium代理选型,不限量动态住宅代理",
    description: "2027 量化拆解 Playwright / Selenium / Puppeteer 无头浏览器对比 HTTP 直连爬虫（requests/Scrapy）的流量放大倍数（15–35×）与并发占用（10–20 线程/页），附资源拦截省流代码与不限量端口选型指南。",
    h1: "2027 Playwright vs HTTP 爬虫：代理流量、并发线程与人民币成本基准",
    lead: "很多研发团队在把爬虫从 Python `requests` 迁到 Playwright 后，惊讶地发现代理流量账单暴涨了 20 倍、隧道并发线程瞬间打满。本报告量化拆解浏览器渲染带来的子请求与流量放大，并给出代码优化与代理换型的双轨降本方案。",
    primaryCta: { label: "测算你的浏览器端口与并发需求", href: "/tools/concurrency-port-calculator/", external: false, icon: "calculator" },
    secondaryCta: { label: "查看不限量动态住宅方案", href: "/unlimited-residential-proxy.html", external: false, icon: "globe" },
    points: [
      "拆解单页 10–20 个并行子请求开销",
      "实测对比全加载 vs 拦截图片字体后的体积",
      "给出 Playwright route.abort 省流代码",
      "明示何时切不限量动态住宅 5 端口（¥600/月）"
    ],
    panelTitle: "浏览器 vs HTTP 关键基准",
    panelBadge: "2027 浏览器基准",
    heroFacts: [
      ["HTTP 直连（requests）", "单页 1 并发 · 约 40–150 KB"],
      ["Playwright 全加载", "单页 10–20 并发 · 约 1.5–4.0 MB"],
      ["Playwright 拦截优化", "阻断图/字体/媒体后可降 55%–75%"],
      ["最佳浏览器代理", "不限量动态住宅（每端口不限并发流量）"]
    ],
    metrics: [
      ["15–35×", "未裁剪浏览器单页流量相对 HTTP 倍数"],
      ["10–20 线程", "单浏览器页瞬时并行代理连接数"],
      ["¥600/月起", "不限量动态住宅 5 端口（不限并发流量）"],
      ["-65%", "Playwright 路由拦截典型流量降幅"]
    ],
    navLinks: [
      ["#comparison", "三种抓取模式基准表"],
      ["#scenarios", "浏览器降本三步法"],
      ["#code", "Playwright 省流拦截代码"],
      ["#faq", "浏览器代理常见问答"],
      ["#related", "延伸研究与工具"]
    ],
    tableTitle: "100,000 次页面抓取基准：HTTP 直连 vs Playwright 拦截 vs Playwright 全加载（2027）",
    tableIntro: "以常见海外现代公开商品/资讯页面为样本（原始 HTML ~90KB，完整页面含图片/字体/JS 约 2.2MB），对比三种模式抓取 10 万页的总流量、并发占用与人民币代理成本：",
    tableHeaders: ["抓取模式", "单页均传输体积", "单页瞬时并发连接", "10 万页总流量（含 15% 重试）", "按隧道住宅流量参考费", "推荐 123Proxy 代理型号"],
    tableRows: [
      ["HTTP 直连（requests / Scrapy / Go）", "≈ 90 KB（仅 HTML/JSON）", "1 个并发线程", "≈ 10 GB", "10GB 档 ¥150（精准国家）", { label: "隧道代理 / 隧道住宅", href: "/scraping-rotating-proxy.html" }],
      ["Playwright + 拦截图/字体/媒体", "≈ 650 KB（HTML + 核心 JS/XHR）", "6–10 个并发连接", "≈ 71 GB", "100GB 档 ¥800", { label: "不限量动态住宅", href: "/unlimited-residential-proxy.html" }],
      ["Playwright 全资源加载（含图/截图）", "≈ 2.2 MB（含图片/CSS/字体/JS）", "12–20 个并发连接", "≈ 242 GB", "500GB 档 ¥3,000（或高额按量）", { label: "不限量动态住宅", href: "/unlimited-residential-proxy.html" }],
      ["浏览器高频集群（100 万页/月 全加载）", "≈ 2.2 MB", "多实例并行百级连接", "≈ 2.4 TB", "按流量 ¥5/GB 约 ¥12,000+", { label: "不限量动态住宅（5–25 端口）", href: "/pricing.html?product=unlimited&tier=0#configurator" }]
    ],
    tableNote: "注：不限量动态住宅按端口与时长计费（5 端口 ¥600/月起，15 端口 ¥1,365/月，25 端口 ¥2,100/月），每个已购端口均不限制累计流量与同时并发线程数，彻底消除浏览器子请求放大惩罚。",
    workloadsTitle: "运行 Playwright / Selenium / Puppeteer 时的三步省钱架构",
    workloadsIntro: "结合客户端请求瘦身与正确的代理计费模型，可以把浏览器爬虫的代理成本压缩至原来的 1/5：",
    workloads: [
      { index: "01", title: "优先抓 XHR/JSON 接口，仅对必需页开浏览器", text: "许多 SPA 页面底层的数据来自公开 JSON 接口。用 Playwright 仅做首次发现或极少数强 JS 页，其余 90% 详情页切回 HTTP 直连。", meta: "完整案例：Python Requests 案例", href: "/developers/examples/python-requests-proxy/", linkLabel: "查看 HTTP 抓取案例" },
      { index: "02", title: "在 page.route 中拦截图片、字体、媒体与第三方统计", text: "如果任务不需要网页截图或图片像素，使用 Playwright 路由拦截直接 abort 非关键资源，既能省 55%–75% 代理带宽，还能把单页加载速度提升 2 倍。", meta: "完整案例：Playwright 代理案例", href: "/developers/examples/playwright-proxy/", linkLabel: "查看 Playwright 完整案例" },
      { index: "03", title: "长期运行的浏览器节点直接切不限量动态住宅端口", text: "给每个 Playwright Worker 绑定一个不限量动态住宅端口（unlimit.residential.123proxy.cn:10253，3–30m 自动轮转），每端口不限并发、不按 GB 扣费。", meta: "免费实测：5 端口 2 小时免费测试", href: "/unlimited-residential-proxy.html", linkLabel: "了解不限量动态住宅" }
    ],
    codeTitle: "Playwright 省流实战：拦截非必要静态资源 + 接入不限量住宅端口",
    codeIntro: "以下 Python Playwright 代码在保留完整 DOM 与核心 XHR 渲染的同时，直接拦截图片、字体、媒体与常见统计域名，显著降低带宽与加载耗时：",
    codeLabel: "Python Playwright · 路由资源拦截 + 123Proxy 不限量端口",
    codeBadge: "Playwright Bandwidth Saver",
    code: `import asyncio
import os
from playwright.async_api import async_playwright

BLOCKED_TYPES = {"image", "media", "font"}
BLOCKED_HINTS = ("google-analytics", "doubleclick", "googletagmanager", "facebook.net")

async def run() -> None:
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            headless=True,
            proxy={
                # 长期浏览器任务推荐不限量动态住宅网关（每端口不限并发与流量）
                "server": "http://unlimit.residential.123proxy.cn:10253",
                "username": os.environ["PROXY_USER"],
                "password": os.environ["PROXY_PASS"],
            },
        )
        context = await browser.new_context()
        page = await context.new_page()

        async def filter_route(route):
            req = route.request
            if req.resource_type in BLOCKED_TYPES or any(h in req.url for h in BLOCKED_HINTS):
                await route.abort()
            else:
                await route.continue_()

        await page.route("**/*", filter_route)
        await page.goto("https://quotes.toscrape.com/js/", wait_until="domcontentloaded", timeout=30000)
        print("页面标题：", await page.title())
        await browser.close()

asyncio.run(run())`,
    codeNotes: [
      "不限量动态住宅无需在用户名里设置 SESSION，每个端口按套餐设定周期（3–30 分钟）自动轮转出口",
      "若目标页需要截图或验证码视觉核验，请勿拦截 image 和 stylesheet，直接依靠不限量端口规避 GB 费用",
      "打开 /tools/concurrency-port-calculator/ 可直接切换“浏览器模式”自动估算所需端口数与并发线程"
    ],
    codeCtaHref: "/tools/concurrency-port-calculator/",
    codeCtaLabel: "打开并发线程与不限量端口换算器",
    faqIntro: "回答 Playwright、Selenium 和 Puppeteer 接入代理时关于并发、流量与端口分配的常见问题。",
    faqs: [
      ["为什么我买了 5 并发隧道代理，开 1 个 Chrome 浏览器就觉得很卡或偶尔超并发？", "现代网页打开一瞬间会并行下载 10–20 个 JS、CSS、图片与接口请求，每个请求都会占用 1 个隧道并发线程。因此单个浏览器标签页就可能瞬间占满 5–15 并发；浏览器自动化建议改用不限量动态住宅（每端口不限并发）。"],
      ["不限量动态住宅的 5 个端口可以同时跑多少个 Playwright 页面？", "不限量动态住宅不限制单个端口内的并发连接数，只受所选单端口带宽（5–100Mbps）与目标站点对单个出口 IP 的频率限制约束。建议每 1–2 个独立浏览器 Worker 独占 1 个端口，避免共享同一出口触发频控。"],
      ["拦截图片和字体会导致目标网站发现我在用无头浏览器吗？", "对绝大多数公开资讯、电商和文档页面不会造成影响；极少数强检测站点可能会检查关键资源加载，此时不要拦截资源，直接搭配 123Proxy 不限量动态住宅即可在不改渲染行为的前提下锁死流量成本。"],
      ["Selenium 4 和 Puppeteer 也有对应完整接入示例吗？", "有。开发者中心提供完整的 Selenium 4（含代理账密扩展认证）与 Puppeteer 代理代码案例，可直接复制运行。"]
    ],
    relatedTitle: "继续阅读其他 2027 基准报告与在线工具",
    relatedIntro: "从浏览器带宽延伸到整站每 TB 成本与 TCO 架构评估。",
    ctaTitle: "正在跑 Playwright / Selenium 浏览器集群且流量费居高不下？",
    ctaText: "申请 123Proxy 不限量动态住宅 5 端口 2 小时免费测试，亲测不限并发与不限流量的实际表现。"
  },

  benchmarkScrapingApiTco2027: {
    key: "benchmark-scraping-api-vs-proxy-tco-2027",
    kind: "benchmark",
    output: "benchmarks/scraping-api-vs-proxy-tco-2027/index.html",
    route: "/benchmarks/scraping-api-vs-proxy-tco-2027/",
    breadcrumbParent: { name: "2027 基准研究", href: "/benchmarks/" },
    name: "2027 抓取 API vs 自建代理 TCO 成本模型",
    serviceType: "2027 托管网页抓取 API 与自建爬虫代理总拥有成本研究",
    title: "2027 网页抓取 API vs 自建代理爬虫 TCO 总拥有成本模型（CNY 实算）| 123Proxy",
    keywords: "网页抓取API成本模型,爬虫TCO总拥有成本,自建爬虫vs抓取API,2027爬虫代理预算,百万请求代理多少钱",
    description: "2027 完整人民币 TCO 总拥有成本模型：把海外云服务器、工程维护工时与代理费全部算进去，对比 10万、100万、1,000万、5,000万与 1亿次请求规模下托管抓取 API 与自建 123Proxy 代理的真实总成本。",
    h1: "2027 抓取 API vs 自建代理爬虫：计入人力与服务器的完整 TCO 成本模型",
    lead: "评估“买托管抓取 API 还是自建爬虫 + 代理 IP”时，只比代理单价是不公平的——必须把海外云服务器费用、爬虫维护工时成本全部纳入总拥有成本（TCO）。本报告给出五档请求量下的完整 CNY TCO 对账表。",
    primaryCta: { label: "测算你的自建代理月费", href: "/tools/bandwidth-cost-calculator/", external: false, icon: "calculator" },
    secondaryCta: { label: "查看架构选型对比指南", href: "/compare/scraping-api-vs-proxy/", external: false, icon: "scale" },
    points: [
      "同时计入代理费 + 云主机 + 维护工时",
      "覆盖 10万 到 1亿 次/月五档规模",
      "区分纯 HTML 与 JS 渲染积分倍率",
      "支持用自定义工时单价复算 TCO"
    ],
    panelTitle: "TCO 临界点结论（2027）",
    panelBadge: "CNY TCO 模型",
    heroFacts: [
      ["10 万次/月（冷启动）", "两者总成本接近，优先选上手最快方案"],
      ["100 万次/月（常规）", "自建代理含主机维护已开始低 30%–65%"],
      ["1,000 万次/月", "自建代理 TCO 约 ¥5,500 vs API 数万元"],
      ["1 亿次/月", "不限流量代理 TCO 优势放大至 80%–92%"]
    ],
    metrics: [
      ["¥270–¥4,950", "5–100 并发隧道覆盖百万至亿级 HTML"],
      ["5–25×", "托管 API 开启住宅/JS 渲染常见积分倍率"],
      ["60%–90%", "千万级以上自建代理 TCO 常见省幅"],
      ["100% 掌控", "自建架构保留缓存、增量与数据主权"]
    ],
    navLinks: [
      ["#comparison", "五档规模 CNY TCO 表"],
      ["#scenarios", "模型假设与敏感性分析"],
      ["#code", "Python TCO 复算模型"],
      ["#faq", "TCO 常见问答"],
      ["#related", "延伸研究与工具"]
    ],
    tableTitle: "2027 五档月请求规模：托管抓取 API vs 自建爬虫（123Proxy）月度 TCO 对比（CNY）",
    tableIntro: "假设场景：常规海外公开网页（平均 100KB，含 20% 需浏览器渲染）；自建侧计入海外云主机（¥150–¥1,800/月）与常规维护工时（按 ¥200/小时、月 4–20 小时估算）；托管 API 按行业主流折合人民币计费区间估算：",
    tableHeaders: ["月有效请求规模", "托管抓取 API 估算月费（含 20% 渲染）", "自建代理费（123Proxy 公开价）", "自建主机 + 维护工时估算", "自建总 TCO（CNY）", "经济性结论"],
    tableRows: [
      ["10 万次 / 月", "约 ¥600 – ¥1,800", "隧道住宅 30GB ¥360 或 5 并发 ¥270", "主机 ¥150 + 维护 4h ¥800 = ¥950", "约 ¥1,220 – ¥1,310", "规模尚小，优先看研发人力是否充裕"],
      ["100 万次 / 月", "约 ¥5,500 – ¥16,000", "10 并发隧道 ¥540 + 5 端口不限量 ¥600 = ¥1,140", "主机 ¥350 + 维护 8h ¥1,600 = ¥1,950", "约 ¥3,090", "TCO 拐点已过，自建可省 45%–80%"],
      ["1,000 万次 / 月", "约 ¥45,000 – ¥130,000", "50 并发隧道 ¥2,700 + 15 端口不限量 ¥1,365 = ¥4,065", "主机 ¥800 + 维护 12h ¥2,400 = ¥3,200", "约 ¥7,265", "自建 TCO 优势极其显著（省 80%+）"],
      ["5,000 万次 / 月", "约 ¥180,000 – ¥500,000", "200 并发隧道 ¥9,000 + 50 端口不限量 ¥3,800 = ¥12,800", "主机 ¥1,500 + 维护 16h ¥3,200 = ¥4,700", "约 ¥17,500", "自建架构为唯一具备商业可持续性的选择"],
      ["1 亿次 / 月（或 TB 级媒体）", "约 ¥350,000+ 或不可行", "500 并发隧道 ¥22,500 或 10Gbps+ 高带宽项目", "多节点主机与专职架构维护约 ¥8,000–¥15,000", "约 ¥30,000 – ¥45,000", "必须采用不限流量高带宽代理架构"]
    ],
    tableNote: "注：若业务 100% 为纯静态 HTML/JSON 且无需浏览器渲染，托管 API 单价会降低，但 123Proxy 自建侧也无需购买不限量端口，两者拐点仍稳定落在 100 万–300 万次/月之间。",
    workloadsTitle: "影响 TCO 拐点位置的三个敏感变量",
    workloadsIntro: "每个团队的工程师时薪、目标站改版频率和渲染比例不同，决策前请重点核对以下三个变量：",
    workloads: [
      { index: "01", title: "JS 渲染占比越高，托管 API 越早失控", text: "若超过 30% 的页面需要执行 JavaScript，托管 API 5–25 倍积分倍率会把拐点前移至仅 20 万–30 万次/月；此时 Playwright + 不限量端口（¥600/月起）立刻胜出。", meta: "关联研究：Playwright vs HTTP 带宽基准", href: "/benchmarks/playwright-vs-http-bandwidth-2027/", linkLabel: "查看浏览器带宽模型" },
      { index: "02", title: "增量去重与本地缓存只属于自建架构", text: "自建爬虫可以基于 ETag、Last-Modified 或布隆过滤器跳过未变化页面，把实际外发请求量直接砍掉 40%–70%，进一步拉低代理与带宽成本。", meta: "工程指南：并发、QPS 与响应优化", href: "/developers/guides/concurrency-qps-performance/", linkLabel: "阅读并发与性能优化" },
      { index: "03", title: "混合模式：通用走代理 + 特定难源走专有 API", text: "不必走极端——把 95% 常规公开网站交给自建代理框架，把需要专门维护复杂协议的公开 YouTube 元数据/字幕交给 123Proxy YouTube 爬虫 API。", meta: "专有接口：YouTube 爬虫 API", href: "/ai-youtube-api.html", linkLabel: "了解 YouTube 爬虫 API" }
    ],
    codeTitle: "用 20 行 Python 代入你团队的真实工时单价复算 TCO",
    codeIntro: "把你们团队实际的月请求数、JS 渲染占比、单次 API 成本与工程师小时成本填进下述脚本，即可得出专属拐点：",
    codeLabel: "Python · 自定义参数 TCO 拐点对比计算器",
    codeBadge: "TCO Calculator Script",
    code: `def compare_tco(
    monthly_requests: int,
    js_ratio: float = 0.2,
    api_cny_per_1k_html: float = 3.0,
    api_js_multiplier: float = 10.0,
    proxy_cny: float = 1140.0,
    infra_cny: float = 350.0,
    eng_hours: float = 8.0,
    eng_rate_cny: float = 200.0,
) -> None:
    html_reqs = monthly_requests * (1 - js_ratio)
    js_reqs = monthly_requests * js_ratio
    api_total = (html_reqs / 1000) * api_cny_per_1k_html + (js_reqs / 1000) * api_cny_per_1k_html * api_js_multiplier
    self_hosted_total = proxy_cny + infra_cny + eng_hours * eng_rate_cny
    saving_pct = (1 - self_hosted_total / max(api_total, 1)) * 100
    print(f"月请求 {monthly_requests:,} | 托管 API ≈ ¥{api_total:,.0f} | 自建总 TCO ≈ ¥{self_hosted_total:,.0f} | 节省 {saving_pct:.1f}%")

compare_tco(1_000_000, proxy_cny=1140, infra_cny=350, eng_hours=8)
compare_tco(10_000_000, proxy_cny=4065, infra_cny=800, eng_hours=12)`,
    codeNotes: [
      "随着监控脚本与重试框架沉淀成熟，自建爬虫的边际维护工时会随请求量增长呈次线性下降",
      "对于没有研发人手但需要按批次交付公开数据的企业，可直接评估 123Proxy 企业爬虫服务（/data-scraping-service.html）",
      "所有 123Proxy 代理方案均支持国内对公转账与开具增值税发票，财务入账路径清晰"
    ],
    codeCtaHref: "/data-scraping-service.html",
    codeCtaLabel: "了解 123Proxy 企业公开数据爬虫交付服务",
    faqIntro: "澄清自建爬虫 TCO 核算中的服务器成本、反爬维护与混合部署问题。",
    faqs: [
      ["如果团队里完全没有专职爬虫工程师，应该强行自建吗？", "如果月请求量低于 20 万–30 万次且没有研发人员，无需强行自建；如果月请求量已达数百万甚至更高、急需降本又缺人力，可以直接评估 123Proxy 企业爬虫交付服务或由我们的技术方案专家协助提供可运行的起步模板。"],
      ["模型中为什么把隧道代理和不限量动态住宅组合在一起估算？", "在真实生产中，80% 的页面不需要启动完整浏览器（走隧道并发 ¥270–¥2,700/月效率最高），只有 20% 强 JS 渲染页需要 Playwright（走不限量住宅端口 ¥600–¥1,365/月），双池分工的 TCO 最低。"],
      ["海外云服务器应该选什么地区来配合 123Proxy？", "建议部署在离目标站点较近的海外云区域（如美国东部/西部、德国法兰克福、新加坡或东京），既符合海外网络环境部署前提，又能将爬虫到代理网关的链路延迟压至最低。"],
      ["可以先免费测试验证我们自己的目标站点是否能用自建代理稳定跑通吗？", "完全可以。隧道代理、隧道住宅与不限量动态住宅均提供免费测试额度，实测目标站点有效成功率后再正式投入开发与采购。"]
    ],
    relatedTitle: "继续阅读其他 2027 基准报告与免费工具",
    relatedIntro: "用在线计算器把你的真实业务量换算成具体代理档位与人民币月费。",
    ctaTitle: "想评估把现有抓取 API 迁移到自建 123Proxy 代理的落地路径？",
    ctaText: "联系 123Proxy 技术方案专家，获取针对你目标站点的并发/端口组合建议与免费测试额度。"
  }
};

export const benchmarkOrder = [
  "benchmarkHub",
  "benchmarkCostPerTb2027",
  "benchmarkPlaywrightVsHttp2027",
  "benchmarkScrapingApiTco2027"
];

export const benchmarkLinks = [
  { href: "/benchmarks/", title: "2027 性能与成本基准中心", desc: "每 TB 成本、Playwright 带宽放大与抓取 API TCO 量化报告汇总" },
  { href: "/benchmarks/cost-per-tb-2027/", title: "2027 每 TB 代理成本基准", desc: "100GB–100TB 按流量住宅 vs 并发线程 vs 10Gbps+ 高带宽拐点" },
  { href: "/benchmarks/playwright-vs-http-bandwidth-2027/", title: "Playwright vs HTTP 带宽基准", desc: "无头浏览器 15–35× 流量与并发开销拆解及省流拦截代码" },
  { href: "/benchmarks/scraping-api-vs-proxy-tco-2027/", title: "抓取 API vs 自建代理 TCO 模型", desc: "计入云主机与维护工时的百万至亿级请求 CNY 总成本测算" }
];
