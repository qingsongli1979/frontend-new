const registerUrl = "https://console.123proxy.cn/register.html";

function makeRegionPython(regionName, code, tunnelPreset) {
  return `import os
import requests

# ${regionName}隧道住宅代理（提取时在用户名末尾附加小写国家/地区码 +${code}）
# 若仅需“${tunnelPreset}”大区高频不限流量，可改连 proxy.123proxy.cn:36923
proxy_user = os.environ["PROXY_USER"]  # 示例: user-sess_a8F3kP9xQ2mL_15+${code}
proxy_pass = os.environ["PROXY_PASS"]
proxy_url = f"http://{proxy_user}:{proxy_pass}@residential.123proxy.cn:33000"

resp = requests.get(
    "https://httpbin.org/ip",
    proxies={"http": proxy_url, "https": proxy_url},
    timeout=(15, 30),
)
resp.raise_for_status()
print("${regionName}出口验证：", resp.json())`;
}

function buildPhase3Location({
  key,
  slug,
  regionName,
  shortName,
  code,
  tunnelPreset,
  keywords,
  description,
  lead,
  workload1,
  workload2,
  workload3,
  extraFaq
}) {
  return {
    key: `location-${key}`,
    kind: "location",
    output: `locations/${slug}/index.html`,
    route: `/locations/${slug}/`,
    breadcrumbParent: { name: "全球地区代理", href: "/locations/" },
    name: `${regionName}代理 IP`,
    serviceType: `${regionName}海外代理 IP 服务`,
    title: `${shortName}代理IP - ${shortName}住宅代理、静态ISP与不限流量方案 | 123Proxy`,
    keywords,
    description,
    h1: `${regionName}代理 IP：动态住宅（+${code}）、独享静态 ISP 与不限流量方案`,
    lead,
    primaryCta: { label: "申请免费测试动态代理", href: registerUrl, external: true, icon: "flask-conical" },
    secondaryCta: { label: "查看 44 档人民币公开价", href: "/pricing.html#published-tiers", external: false, icon: "tag" },
    points: [
      `隧道住宅支持 +${code} 精准定向`,
      `69 国长效静态均覆盖${regionName}`,
      "购买不锁地区，提取时按需选择",
      "支持国内对公转账与开具增值税发票"
    ],
    panelTitle: `${regionName}代理接入速览`,
    panelBadge: `地区码 +${code}`,
    heroFacts: [
      ["隧道住宅定向", `提取指定小写 +${code} 与 1–120m SESSION`],
      ["隧道代理区域", `提取可选 ${tunnelPreset}`],
      ["长效静态覆盖", `${regionName}机房（¥40起）与住宅 ISP（¥80起）`],
      ["动态免费测试", "隧道 5 线程 4h / 住宅 200MB / 不限量 5 端口 2h"]
    ],
    metrics: [
      [`+${code} 定向`, `精准匹配${regionName}真实住宅出口`],
      ["¥3/GB 起", "隧道住宅按实际传输流量计费"],
      ["¥40/月起", `${regionName}独享静态机房 IP（不限流量）`],
      ["¥80/月起", `${regionName}独享静态住宅 ISP（不限流量）`]
    ],
    navLinks: [
      ["#comparison", "可选产品对比"],
      ["#scenarios", "适用业务场景"],
      ["#code", "代码接入示例"],
      ["#faq", "常见问题"],
      ["#related", "更多地区与工具"]
    ],
    tableTitle: `${regionName}可用代理产品与人民币公开价格对比`,
    tableIntro: `购买 123Proxy 任意标准套餐时均不锁定${regionName}，在控制台提取或通过 API 分配代理时按各产品能力选择对应出口。`,
    tableHeaders: ["代理产品", `${regionName}定向方式`, "计费与公开起步价（CNY）", "协议与认证", "免费测试", "详情入口"],
    tableRows: [
      ["隧道住宅代理", `提取指定 +${code}，支持 1–120 分钟 SESSION`, "仅按流量，1GB ¥20 起（批量低至 ¥3/GB）", "HTTP(S) / SOCKS5；账密或白名单", "200MB 流量", { label: "查看隧道住宅", href: "/residential-proxy.html" }],
      ["隧道代理", `提取可选 ${tunnelPreset}`, "并发不限流量 ¥270/月起，或 60GB ¥432 起", "HTTP(S) / SOCKS5；账密或白名单", "5 线程 4h 或 800MB", { label: "查看隧道代理", href: "/scraping-rotating-proxy.html" }],
      ["不限量动态住宅", `提取时整套设为${regionName}，3–30 分钟轮转`, "按端口不限流量并发，5 端口 ¥600/月起", "HTTP(S) / SOCKS5；账密或白名单", "5 端口 2 小时", { label: "查看不限量住宅", href: "/unlimited-residential-proxy.html" }],
      ["长效静态代理", `69 国清单中提取${regionName}独享机房 IP`, "按 IP 不限流量，¥40/月起（低至 ¥20/IP）", "仅 HTTP；仅代理账密", "不提供", { label: "查看长效静态", href: "/static-datacenter-proxy.html" }],
      ["长效静态住宅", `69 国清单中提取${regionName}独享住宅 ISP`, "按 IP 不限流量，¥80/月起（低至 ¥40/IP）", "仅 HTTP；仅代理账密", "不提供", { label: "查看静态住宅", href: "/static-residential-proxy.html" }]
    ],
    workloadsTitle: `${regionName}代理 IP 三大典型落地场景`,
    workloadsIntro: `结合${regionName}目标站点对本地住宅身份、会话持久度与持续吞吐的要求，快速匹配对应产品：`,
    workloads: [workload1, workload2, workload3],
    codeTitle: `快速接入${regionName}住宅代理网关（+${code}）`,
    codeIntro: `通过固定住宅网关 residential.123proxy.cn:33000 并在完整代理用户名末尾追加小写 +${code} 即可指定${regionName}真实住宅出口；如需持续高并发且不限单一地区，可改连隧道代理网关。`,
    codeLabel: `Python requests · ${regionName}隧道住宅代理 (+${code})`,
    codeBadge: `Region +${code}`,
    code: makeRegionPython(regionName, code, tunnelPreset),
    codeNotes: [
      `地区码必须为全小写（+${code}）并始终放在完整用户名末尾；首次修改路由后预留约 3–15 分钟同步`,
      `长效静态代理与长效静态住宅均覆盖${regionName}，单 IP 带宽 5–10Mbps、周期内固定不轮换且不限流量`,
      "可使用在线工具 /tools/proxy-auth-builder/ 自动编码凭据并生成 6 语言可运行代码"
    ],
    codeCtaHref: "/tools/proxy-auth-builder/",
    codeCtaLabel: "打开在线代理鉴权 URL 与代码生成器",
    faqIntro: `核对${regionName}出口定向粒度、长效静态覆盖与合规使用前提。`,
    faqs: [
      [`${regionName}隧道住宅代理如何保持同一出口 IP 完成分页抓取？`, `在 residential.123proxy.cn:33000 网关的账密用户名中加入 12 位字母数字 SESSION ID、1–120 分钟时长及末尾小写 +${code}（例如 user-sess_a8F3kP9xQ2mL_15+${code}）；使用白名单模式时可在控制台保存对应套餐路由。`],
      [`${regionName}长效静态住宅和静态机房 IP 有什么区别？`, `两者均为${regionName}独享固定 IP、有效期内不轮换、不限流量（单 IP 5–10Mbps）、仅 HTTP 账密认证且不提供免费测试；区别在于静态住宅属于真实当地住宅 ISP 网络身份（¥80/月起），静态机房属于数据中心 ASN（¥40/月起）。`],
      extraFaq,
      [`${regionName}代理 IP 支持国内对公付款和开票吗？`, "支持。123Proxy 为粤 ICP 备主体，支持中国大陆企业对公转账与开具增值税发票；请注意爬虫程序需部署在海外网络环境，仅用于依法可访问的公开数据与合法业务，不支持 VPN 或翻墙。"]
    ],
    relatedTitle: "更多热门海外地区代理与选型工具",
    relatedIntro: "同一份隧道住宅流量套餐通用 190+ 国家/地区，可继续浏览周边市场与在线计算工具。",
    ctaTitle: `立即测试${regionName}代理连通率与目标站通过率`,
    ctaText: `动态三类产品均支持免费测试；如需批量${regionName}独享静态 IP 或 10Gbps+ 定制高带宽池，可直接联系技术方案专家。`
  };
}

export const phase3LocationPages = {
  locationHub: {
    key: "location-hub",
    kind: "collection",
    output: "locations/index.html",
    route: "/locations/",
    breadcrumbParent: null,
    name: "全球海外地区代理中心",
    serviceType: "190+ 国家动态住宅与 69 国独享静态海外代理地区目录",
    title: "全球海外代理 IP 地区目录 - 190+ 国家住宅与 69 国独享静态覆盖 | 123Proxy",
    keywords: "海外代理IP地区列表,全球住宅代理国家,美国日本香港英国代理IP,69国静态住宅IP,东南亚欧美代理",
    description: "浏览 123Proxy 全球 190+ 国家和地区动态住宅代理与 69 国独享长效静态 IP 覆盖：涵盖美、英、德、法、加、日、韩、新加坡、中国香港、中国台湾、澳洲、巴西等 18 个核心市场接入指南。",
    h1: "全球海外代理 IP 地区中心：190+ 动态住宅与 69 国长效静态覆盖",
    lead: "购买 123Proxy 任意标准套餐时均不锁定地区，提取代理时按业务需要即时切换。下表汇集欧美、亚太、港台及拉美 18 个核心海外市场的小写地区码、隧道区域预设与静态覆盖指南。",
    primaryCta: { label: "打开鉴权与国家码生成器", href: "/tools/proxy-auth-builder/", external: false, icon: "terminal" },
    secondaryCta: { label: "查看全球网络架构总览", href: "/global-network.html", external: false, icon: "globe" },
    points: [
      "动态隧道住宅覆盖 190+ 国家和地区",
      "独享长效静态覆盖 69 个国家和地区",
      "购买套餐不锁地区，提取时灵活指定",
      "不提供中国大陆境内代理 IP"
    ],
    panelTitle: "按区域快速选型",
    panelBadge: "18 个核心地区专题",
    heroFacts: [
      ["北美与欧洲主力", "美国 +us / 加拿大 +ca / 英国 +gb / 德法荷意西"],
      ["亚太低延迟枢纽", "中国香港 +hk / 中国台湾 +tw / 日本 +jp / 韩国 +kr / 新加坡 +sg"],
      ["新兴跨境增长区", "澳大利亚 +au / 巴西 +br / 印度 +in / 越南 +vn"],
      ["欧美大区不限流", "隧道代理提取原生支持 欧美 / 北美 / 欧洲 / 亚洲 / 美国 / 日韩"]
    ],
    metrics: [
      ["8000万+", "全球真实海外动态住宅 IP 池"],
      ["190+", "隧道住宅支持定位国家和地区"],
      ["69 国", "独享长效静态机房与静态住宅 ISP"],
      ["200Gbps+", "全球代理网络聚合带宽支撑"]
    ],
    navLinks: [
      ["#comparison", "18 个核心地区目录"],
      ["#scenarios", "跨国多区部署建议"],
      ["#code", "多国轮询路由代码"],
      ["#faq", "地区路由常见问题"],
      ["#related", "场景与工具入口"]
    ],
    tableTitle: "123Proxy 18 个热门海外地区代理接入与价格速查",
    tableIntro: "所有地区均支持隧道住宅（+小写码）与 69 国长效静态（¥40 机房 / ¥80 静态住宅 ISP），点击直接查看对应地区完整指南：",
    tableHeaders: ["国家 / 地区", "住宅国家码", "隧道代理可用预设", "长效静态机房 / 住宅 ISP", "适用典型业务", "地区指南"],
    tableRows: [
      ["美国", "+us", "美国 / 北美 / 欧美", "均支持（69 国清单）", "北美电商、SERP、AI 英文语料", { label: "美国代理 IP", href: "/locations/us-proxy/" }],
      ["日本", "+jp", "日韩 / 亚洲", "均支持（69 国清单）", "日亚/乐天价格监测、日语公开内容", { label: "日本代理 IP", href: "/locations/japan-proxy/" }],
      ["英国", "+gb", "欧洲 / 欧美", "均支持（69 国清单）", "英镑电商、欧洲金融公开数据", { label: "英国代理 IP", href: "/locations/uk-proxy/" }],
      ["德国", "+de", "欧洲 / 欧美", "均支持（69 国清单）", "欧盟电商、德语工业与商品资讯", { label: "德国代理 IP", href: "/locations/germany-proxy/" }],
      ["新加坡", "+sg", "亚洲", "均支持（69 国清单）", "东南亚枢纽低延迟爬取、API 白名单", { label: "新加坡代理 IP", href: "/locations/singapore-proxy/" }],
      ["欧美大区", "多国 +us/+gb/+de 等", "欧美 / 北美 / 欧洲", "欧美主要国家全覆盖", "高频不限流量欧美全网爬取与 AI 下载", { label: "欧美代理 IP", href: "/locations/europe-america-proxy/" }],
      ["中国香港", "+hk", "亚洲 / 全球随机", "均支持（69 国清单）", "亚太低延迟测试、跨境金融与贸易公开数据", { label: "香港代理 IP", href: "/locations/hong-kong-proxy/" }],
      ["中国台湾", "+tw", "亚洲 / 全球随机", "均支持（69 国清单）", "繁体中文电商、游戏资讯与本地搜索监测", { label: "台湾代理 IP", href: "/locations/taiwan-proxy/" }],
      ["韩国", "+kr", "日韩 / 亚洲", "均支持（69 国清单）", "Coupang/Naver 公开商品与韩语内容抓取", { label: "韩国代理 IP", href: "/locations/south-korea-proxy/" }],
      ["加拿大", "+ca", "北美 / 欧美", "均支持（69 国清单）", "北美双语电商比价、本地 SERP 监测", { label: "加拿大代理 IP", href: "/locations/canada-proxy/" }],
      ["法国", "+fr", "欧洲 / 欧美", "均支持（69 国清单）", "法语电商价格监测、欧盟公开合规资讯", { label: "法国代理 IP", href: "/locations/france-proxy/" }],
      ["澳大利亚", "+au", "全球随机", "均支持（69 国清单）", "澳新电商比价、本地差旅与公开行情", { label: "澳大利亚代理 IP", href: "/locations/australia-proxy/" }],
      ["荷兰", "+nl", "欧洲 / 欧美", "均支持（69 国清单）", "欧洲互联核心节点、欧盟公开检索与 QA", { label: "荷兰代理 IP", href: "/locations/netherlands-proxy/" }],
      ["意大利", "+it", "欧洲 / 欧美", "均支持（69 国清单）", "南欧时尚电商、旅游票价与本地化测试", { label: "意大利代理 IP", href: "/locations/italy-proxy/" }],
      ["西班牙", "+es", "欧洲 / 欧美", "均支持（69 国清单）", "西语公开语料、欧洲跨境电商与广告核验", { label: "西班牙代理 IP", href: "/locations/spain-proxy/" }],
      ["巴西", "+br", "全球随机", "均支持（69 国清单）", "拉美最大电商市场比价与葡语公开内容", { label: "巴西代理 IP", href: "/locations/brazil-proxy/" }],
      ["印度", "+in", "亚洲", "均支持（69 国清单）", "南亚电商监测、本地应用落地页核验", { label: "印度代理 IP", href: "/locations/india-proxy/" }],
      ["越南", "+vn", "亚洲", "均支持（69 国清单）", "东南亚跨境电商价格与本地社媒公开趋势", { label: "越南代理 IP", href: "/locations/vietnam-proxy/" }]
    ],
    tableNote: "除上述 18 个热门专题外，隧道住宅代理共支持 190+ 国家和地区，长效静态代理与长效静态住宅共支持 69 个国家和地区（实时可用库存以控制台提取页为准）；均不提供中国大陆境内代理 IP。",
    workloadsTitle: "跨国多地区爬虫的三条路由最佳实践",
    workloadsIntro: "同时覆盖多个海外市场时，合理规划代理池与部署节点能大幅提升有效成功率：",
    workloads: [
      { index: "01", title: "同一份隧道住宅流量跨 190+ 国家按请求切换", text: "无需为美、日、英、德分别买四个流量包。在隧道住宅网关 residential.123proxy.cn:33000 上，仅需按请求动态替换用户名末尾的 +us / +jp / +gb / +de 即可复用同一份流量。", meta: "接入工具：国家码与代码生成器", href: "/tools/proxy-auth-builder/", linkLabel: "生成多国路由代码" },
      { index: "02", title: "大区高频并发用隧道代理，单一国家精准用住宅", text: "如果目标站点不校验单一国家而只看欧美/日韩大区，用隧道代理并发线程（¥270/月起不限流量）可比按 GB 住宅节省数倍预算。", meta: "计费选型：不限流量 vs 按流量", href: "/compare/unlimited-vs-traffic-proxy/", linkLabel: "对比计费模式" },
      { index: "03", title: "长期固定国家会话用 69 国独享长效静态", text: "需要长期保持同一海外国家固定出口（如固定美国、香港、新加坡或日本住宅 ISP），选长效静态代理（¥40起）或静态住宅（¥80起），周期内不轮换且不限流量。", meta: "深度对比：静态 ISP vs 机房 vs 动态", href: "/compare/static-isp-vs-datacenter-vs-residential/", linkLabel: "查看静态选型指南" }
    ],
    codeTitle: "一份隧道住宅套餐动态轮询 6 个海外国家/地区示例",
    codeIntro: "同一个住宅套餐只需在请求级拼接不同小写国家码后缀，即可并行验证多国页面展示差异：",
    codeLabel: "Python · 单套餐跨 6 国并发抓取前健康检测",
    codeBadge: "Multi-Region Routing",
    code: `import os
from urllib.parse import quote
import requests

base_user = os.environ["PROXY_USER"]
password = quote(os.environ["PROXY_PASS"], safe="")

for code in ["us", "hk", "jp", "gb", "de", "sg"]:
    user = quote(f"{base_user}+{code}", safe="")
    proxy_url = f"http://{user}:{password}@residential.123proxy.cn:33000"
    r = requests.get("https://httpbin.org/ip", proxies={"http": proxy_url, "https": proxy_url}, timeout=(10, 25))
    print(f"+{code} -> HTTP {r.status_code} | {r.json().get('origin')}")`,
    codeNotes: [
      "注意英国使用标准 ISO 小写码 +gb（不是 +uk），且所有国家码必须位于用户名最末尾",
      "修改套餐级路由配置后请预留约 3–15 分钟生效时间，避免立刻验证误判",
      "中国大陆本地网络不支持直连代理网关，请将多国抓取程序部署在海外云服务器"
    ],
    codeCtaHref: "/use-cases/",
    codeCtaLabel: "浏览 10 大行业与业务场景代理落地指南",
    faqIntro: "回答跨国选区、69 国静态清单与地区库存相关的高频问题。",
    faqs: [
      ["购买套餐时如果选错了地区怎么办？", "不用担心——123Proxy 所有标准套餐在购买时均不锁定地区。购买后在控制台提取或分配代理时，再按产品能力选择所需国家或大区。"],
      ["不限量动态住宅可以给每个端口单独设置不同国家吗？", "不可以。不限量动态住宅在提取时按整个套餐统一设置地区，同一套餐内全部端口共享该地区设置；如需单请求自由切换 190+ 国家，请选隧道住宅代理。"],
      ["123Proxy 支持哪些地区提供长效静态住宅 ISP？", "覆盖 69 个国家和地区，包括美、加、英、德、法、荷、意、西、日、韩、新加坡、中国香港、中国台湾、澳大利亚、巴西、印度、越南等核心海外市场，可在价格页展开查看完整 69 国清单。"],
      ["123Proxy 是否提供中国大陆境内省市代理 IP？", "不提供。123Proxy 仅面向海外公开数据爬取与合法业务提供海外出口 IP，不提供中国大陆境内代理 IP，也不支持 VPN 或翻墙。"]
    ],
    relatedTitle: "延伸探索：业务场景方案与 2027 对比中心",
    relatedIntro: "确定目标地区后，继续按业务场景或框架选择最佳接入架构。",
    ctaTitle: "需要确认冷门国家实时住宅库存或定制区域高带宽池？",
    ctaText: "动态代理支持免费测试；如需特定国家批量长效静态 IP 或区域高带宽定制池，可直接联系 123Proxy 技术方案专家。"
  },

  locationHongKong: buildPhase3Location({
    key: "hong-kong",
    slug: "hong-kong-proxy",
    regionName: "中国香港",
    shortName: "香港",
    code: "hk",
    tunnelPreset: "亚洲 / 全球随机",
    keywords: "香港代理IP,香港住宅代理IP,香港静态住宅IP,香港ISP代理,香港SOCKS5代理",
    description: "123Proxy 提供中国香港代理 IP：覆盖香港动态住宅（+hk 定向、¥3/GB 起）、不限量动态住宅端口及香港独享长效静态机房（¥40/月起）与静态住宅 ISP（¥80/月起），适合亚太低延迟爬取与跨境数据监测。",
    lead: "中国香港是亚太核心互联网交换枢纽，兼具低延迟互联与国际化公开业务视角。123Proxy 提供香港动态住宅（+hk 定向与 SESSION）、不限量动态住宅端口及香港独享长效静态 IP。",
    workload1: { index: "01", title: "亚太公开财经、港股公告与贸易数据爬取", text: "通过香港动态住宅（+hk）或香港独享静态代理低延迟访问亚太公开财经资讯、港口物流查询与商业公告页。", meta: "推荐：隧道住宅代理 / 长效静态代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
    workload2: { index: "02", title: "港澳及大湾区出海电商本地化核验", text: "验证香港本地繁体中文页面展示、港币标价、配送时效与广告落地页跳转，结合 SESSION 保持多步骤连续性。", meta: "推荐：隧道住宅 / 不限量动态住宅", href: "/unlimited-residential-proxy.html", linkLabel: "查看不限量动态住宅" },
    workload3: { index: "03", title: "香港固定出口 API 白名单与长期住宅会话", text: "需要长期保持同一香港固定来源 IP 时，选用 69 国清单中的香港独享静态机房（¥40/月起）或静态住宅 ISP（¥80/月起），不限流量。", meta: "推荐：长效静态代理 / 长效静态住宅", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" },
    extraFaq: ["使用香港代理 IP 可以从中国大陆本地电脑直接连吗？", "不可以。依据 123Proxy 合规使用边界，所有抓取程序与测试脚本须部署在海外网络环境，不支持 VPN 或个人翻墙用途。"]
  }),

  locationTaiwan: buildPhase3Location({
    key: "taiwan",
    slug: "taiwan-proxy",
    regionName: "中国台湾",
    shortName: "台湾",
    code: "tw",
    tunnelPreset: "亚洲 / 全球随机",
    keywords: "台湾代理IP,台湾住宅代理IP,台湾静态住宅IP,台湾ISP代理,台湾爬虫代理",
    description: "123Proxy 提供中国台湾代理 IP，支持台湾动态住宅（+tw 国家/地区码定向、¥3/GB 起）、不限量动态住宅端口及台湾独享长效静态机房与静态住宅 ISP，适配繁体中文电商与公开数据监测。",
    lead: "面向繁体中文电商比价、游戏资讯、论坛趋势研究与台湾本地化 QA 巡检，123Proxy 提供台湾动态住宅（+tw 定向与 1–120m SESSION）、不限量动态住宅及台湾独享长效静态 IP。",
    workload1: { index: "01", title: "繁体中文电商与公开商品价格监测", text: "指定 +tw 住宅出口稳定获取新台币计价商品页、促销活动、公开库存与本地配送展示。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
    workload2: { index: "02", title: "台湾本地搜索结果与游戏/内容资讯爬取", text: "结合 Playwright 与不限量动态住宅端口持续监测台湾本地搜索排名、游戏榜单与公开媒体内容。", meta: "推荐：不限量动态住宅", href: "/unlimited-residential-proxy.html", linkLabel: "查看不限量动态住宅" },
    workload3: { index: "03", title: "长期固定台湾住宅 ISP 身份与白名单", text: "选配台湾独享长效静态住宅 ISP（¥80/月起）或静态机房（¥40/月起），整个有效周期固定不轮换且不限流量。", meta: "推荐：长效静态住宅 / 长效静态代理", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" },
    extraFaq: ["台湾代理套餐可以同时用于香港、日本和新加坡爬取吗？", "隧道住宅按流量套餐通用 190+ 国家和地区，可在用户名中按请求自由切换 +tw、+hk、+jp、+sg；长效静态则在提取每个 IP 时分别选择地区。"]
  }),

  locationSouthKorea: buildPhase3Location({
    key: "south-korea",
    slug: "south-korea-proxy",
    regionName: "韩国",
    shortName: "韩国",
    code: "kr",
    tunnelPreset: "日韩 / 亚洲",
    keywords: "韩国代理IP,韩国住宅代理IP,韩国静态住宅IP,韩国ISP代理,日韩爬虫代理",
    description: "123Proxy 提供韩国海外代理 IP：支持韩国动态住宅（+kr 国家定向、¥3/GB 起）、日韩隧道不限流量并发、不限量动态住宅及韩国独享静态机房与静态住宅 ISP。",
    lead: "面向韩国电商（Coupang 等公开商品）、Naver 本地搜索监测、韩语多模态 AI 语料与娱乐公开资讯，提供韩国动态住宅（+kr）、日韩高速隧道代理及韩国独享静态 IP。",
    workload1: { index: "01", title: "韩国电商商品、韩元定价与公开评论爬取", text: "使用韩国住宅出口（+kr）精准访问韩国本地电商公开详情页，搭配 1–120 分钟 SESSION 保持分页连续性。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
    workload2: { index: "02", title: "日韩高频网页与多语种语料不限流量爬取", text: "当任务同时覆盖日韩公开站点且不要求单一韩国出口时，隧道代理提取选择“日韩”并发套餐（¥270/月起不限流量）成本更低。", meta: "推荐：隧道代理并发线程", href: "/scraping-rotating-proxy.html", linkLabel: "查看隧道代理" },
    workload3: { index: "03", title: "韩国独享固定住宅 ISP 与长期自动化巡检", text: "韩国长效静态住宅 ISP（¥80/月起）提供真实韩国 ISP 身份且方案内不限流量，适合长期固定出口与本地化测试。", meta: "推荐：长效静态住宅", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" },
    extraFaq: ["要求 100% 全部为韩国 IP 时，该选隧道代理“日韩”还是隧道住宅“+kr”？", "隧道代理“日韩”预设会混合分配日本与韩国出口；严格要求 100% 韩国单一国家时，请选用隧道住宅（+kr）、不限量动态住宅（套餐设韩国）或韩国长效静态。"]
  }),

  locationCanada: buildPhase3Location({
    key: "canada",
    slug: "canada-proxy",
    regionName: "加拿大",
    shortName: "加拿大",
    code: "ca",
    tunnelPreset: "北美 / 欧美",
    keywords: "加拿大代理IP,加拿大住宅代理IP,加拿大静态住宅IP,北美爬虫代理,加拿大ISP代理",
    description: "123Proxy 提供加拿大海外代理 IP：覆盖加拿大动态住宅（+ca 定向、¥3/GB 起）、北美/欧美隧道并发不限流量及加拿大独享长效静态机房与静态住宅 ISP。",
    lead: "针对北美跨境电商英/法双语比价、加拿大本地搜索结果核验、房产与公开商业目录爬取，提供加拿大动态住宅（+ca）、北美隧道代理与加拿大独享静态 IP。",
    workload1: { index: "01", title: "加拿大电商加元定价与本地配送监测", text: "指定 +ca 加拿大住宅出口获取 Amazon.ca 等北美公开商品价格、税费展示与本地库存状态。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
    workload2: { index: "02", title: "北美（美加）大规模网页高频并发抓取", text: "同时爬取美国与加拿大公开资讯和语料时，使用隧道代理“北美 / 欧美”并发线程套餐可不限流量高速运行。", meta: "推荐：隧道代理 / 高带宽代理", href: "/scraping-rotating-proxy.html", linkLabel: "查看隧道代理" },
    workload3: { index: "03", title: "加拿大独享固定 IP 与企业接口白名单", text: "从 69 国清单提取加拿大独享静态机房（¥40/月起）或静态住宅 ISP（¥80/月起），整个有效期内固定不变、不限流量。", meta: "推荐：长效静态代理 / 长效静态住宅", href: "/static-datacenter-proxy.html", linkLabel: "查看长效静态代理" },
    extraFaq: ["同一份加拿大隧道住宅流量可以同时用来抓取美国站点吗？", "可以。隧道住宅套餐覆盖 190+ 国家和地区，按请求分别传入 +ca 和 +us 即可共享同一份流量额度。"]
  }),

  locationFrance: buildPhase3Location({
    key: "france",
    slug: "france-proxy",
    regionName: "法国",
    shortName: "法国",
    code: "fr",
    tunnelPreset: "欧洲 / 欧美",
    keywords: "法国代理IP,法国住宅代理IP,法国静态住宅IP,法国ISP代理,欧洲爬虫代理",
    description: "123Proxy 提供法国海外代理 IP：覆盖法国动态住宅（+fr 国家定向、¥3/GB 起）、欧洲/欧美隧道并发代理及法国独享长效静态机房与静态住宅 ISP。",
    lead: "面向法国与欧盟跨境零售监测、法语大模型公开语料抓取、欧洲差旅票价对比与本地合规巡检，提供法国动态住宅（+fr）、欧洲隧道与法国独享长效静态 IP。",
    workload1: { index: "01", title: "法国本土电商、时尚品牌与欧元比价监测", text: "通过 +fr 法国真实住宅出口抓取法语商品页、本地促销与配送展示，避免因非欧 IP 触发地区跳转。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
    workload2: { index: "02", title: "法语及欧洲多语种公开文本与文档爬取", text: "面向法语新闻、学术开放档案与公开论坛的大规模抓取，可选欧洲隧道并发线程或 10Gbps+ 高带宽定制池。", meta: "推荐：隧道代理 / 高带宽代理", href: "/ai-text-proxy.html", linkLabel: "查看全网文本方案" },
    workload3: { index: "03", title: "法国独享静态住宅 ISP 与长期本地会话", text: "选择法国长效静态住宅（¥80/月起）或静态机房（¥40/月起），周期内固定不轮换且不按 GB 计费。", meta: "推荐：长效静态住宅", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" },
    extraFaq: ["在欧盟开展公开数据爬取需要注意哪些合规边界？", "所有任务仅限访问依法可公开浏览的数据，严禁越权绕过登录/付费墙或存储欧盟个人隐私敏感信息（详见 /compliance/）。"]
  }),

  locationAustralia: buildPhase3Location({
    key: "australia",
    slug: "australia-proxy",
    regionName: "澳大利亚",
    shortName: "澳大利亚",
    code: "au",
    tunnelPreset: "全球随机",
    keywords: "澳大利亚代理IP,澳洲代理IP,澳大利亚住宅代理,澳洲静态住宅IP,澳大利亚ISP代理",
    description: "123Proxy 提供澳大利亚（澳洲）海外代理 IP：覆盖澳洲动态住宅（+au 国家定向、¥3/GB 起）、不限量动态住宅端口及澳洲独享长效静态机房与静态住宅 ISP。",
    lead: "面向澳新跨境电商价格监测、澳洲本地房产/招聘公开行情、差旅票价聚合与本地化页面测试，提供澳大利亚动态住宅（+au）、不限量动态住宅及澳洲独享静态 IP。",
    workload1: { index: "01", title: "澳新电商澳元标价与公开库存监控", text: "通过 +au 澳大利亚真实住宅 IP 稳定访问澳洲本土零售与跨境平台公开页，还原本地定价与运费规则。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
    workload2: { index: "02", title: "澳洲本地 Playwright 浏览器定时巡检", text: "针对需要完整 JS 渲染的澳洲公开门户与本地广告落地页，使用不限量动态住宅（套餐设澳洲）每端口不限并发。", meta: "推荐：不限量动态住宅", href: "/unlimited-residential-proxy.html", linkLabel: "查看不限量动态住宅" },
    workload3: { index: "03", title: "澳大利亚独享固定 IP 与长期会话", text: "69 国静态清单原生包含澳大利亚，独享静态机房 ¥40/月起、静态住宅 ISP ¥80/月起，不限流量。", meta: "推荐：长效静态住宅 / 长效静态代理", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" },
    extraFaq: ["隧道代理有单独的“澳大利亚”预设吗？", "隧道代理仅提供全球随机及欧美/北美/欧洲/亚洲/美国/日韩预设；需要确保 100% 澳大利亚出口请选隧道住宅（+au）、不限量动态住宅（套餐设澳洲）或澳大利亚长效静态。"]
  }),

  locationNetherlands: buildPhase3Location({
    key: "netherlands",
    slug: "netherlands-proxy",
    regionName: "荷兰",
    shortName: "荷兰",
    code: "nl",
    tunnelPreset: "欧洲 / 欧美",
    keywords: "荷兰代理IP,荷兰住宅代理IP,荷兰静态住宅IP,欧洲枢纽代理IP,荷兰ISP代理",
    description: "123Proxy 提供荷兰海外代理 IP：覆盖荷兰动态住宅（+nl 国家定向、¥3/GB 起）、欧洲隧道并发代理及荷兰独享长效静态机房与静态住宅 ISP，适合欧洲枢纽低延迟抓取与测试。",
    lead: "荷兰（阿姆斯特丹）是欧洲核心互联交换中心之一，网络互联质量高。123Proxy 提供荷兰动态住宅（+nl 定向与 SESSION）、欧洲不限流量隧道及荷兰独享长效静态 IP。",
    workload1: { index: "01", title: "比荷卢电商与欧洲公开商品数据监测", text: "指定 +nl 荷兰真实住宅出口获取荷语/英语本地化页面、欧元价格与配送政策展示。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
    workload2: { index: "02", title: "欧洲跨国高并发公开文档与资讯抓取", text: "覆盖西欧多国公开站点时，选用隧道代理“欧洲”区域按并发线程计费（¥270/月起），不按 GB 收费。", meta: "推荐：隧道代理", href: "/scraping-rotating-proxy.html", linkLabel: "查看隧道代理" },
    workload3: { index: "03", title: "荷兰独享固定机房与住宅 ISP 端点", text: "在欧洲需要高速稳定固定出口（合作方白名单、定时接口同步或长期会话），选荷兰长效静态机房（¥40起）或静态住宅（¥80起）。", meta: "推荐：长效静态代理 / 长效静态住宅", href: "/static-datacenter-proxy.html", linkLabel: "查看长效静态代理" },
    extraFaq: ["荷兰静态机房和静态住宅单 IP 带宽是多少？", "两者单 IP 带宽均为 5–10Mbps 且方案内不限累计流量，支持 3 个月 9 折、6/12 个月 8 折，批量最低至 ¥20/IP（机房）与 ¥40/IP（静态住宅）。"]
  }),

  locationItaly: buildPhase3Location({
    key: "italy",
    slug: "italy-proxy",
    regionName: "意大利",
    shortName: "意大利",
    code: "it",
    tunnelPreset: "欧洲 / 欧美",
    keywords: "意大利代理IP,意大利住宅代理IP,意大利静态住宅IP,意大利ISP代理,欧洲代理IP",
    description: "123Proxy 提供意大利海外代理 IP：覆盖意大利动态住宅（+it 定向、¥3/GB 起）、欧洲隧道并发代理及意大利独享长效静态机房与静态住宅 ISP。",
    lead: "面向意大利及南欧时尚零售价格监测、意语公开网页抓取、旅游票价聚合与本地化广告核验，提供意大利动态住宅（+it）、欧洲不限流量隧道与意大利独享静态 IP。",
    workload1: { index: "01", title: "意大利时尚电商与欧洲零售价格监测", text: "使用 +it 意大利住宅出口稳定访问意大利本土时尚品牌与综合电商公开商品页，获取准确欧元标价与库存。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
    workload2: { index: "02", title: "南欧航司、酒店与公开票价实时比对", text: "结合 1–120 分钟 SESSION 在多步骤查询流程中保持同一意大利住宅身份，减少价格页刷新重置。", meta: "推荐：隧道住宅 / 不限量动态住宅", href: "/use-cases/travel-fare-aggregation/", linkLabel: "查看差旅票价方案" },
    workload3: { index: "03", title: "意大利独享固定住宅 ISP 长期会话", text: "通过 69 国静态清单提取意大利独享静态住宅 ISP（¥80/月起）或静态机房（¥40/月起），整个周期固定不轮换。", meta: "推荐：长效静态住宅", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" },
    extraFaq: ["同时需要意大利、法国、德国和西班牙住宅出口，要买四份套餐吗？", "不需要。一份隧道住宅按流量套餐即可在 190+ 国家间按请求自由切换 +it、+fr、+de、+es，无需重复采购。"]
  }),

  locationSpain: buildPhase3Location({
    key: "spain",
    slug: "spain-proxy",
    regionName: "西班牙",
    shortName: "西班牙",
    code: "es",
    tunnelPreset: "欧洲 / 欧美",
    keywords: "西班牙代理IP,西班牙住宅代理IP,西班牙静态住宅IP,西语代理IP,欧洲代理IP",
    description: "123Proxy 提供西班牙海外代理 IP：覆盖西班牙动态住宅（+es 定向、¥3/GB 起）、欧洲隧道代理及西班牙独享长效静态机房与静态住宅 ISP。",
    lead: "针对西班牙及伊比利亚电商比价、西班牙语大模型公开语料抓取、欧洲广告落地页核验与固定出口需求，提供西班牙动态住宅（+es）、欧洲不限流量隧道与独享静态 IP。",
    workload1: { index: "01", title: "西班牙本土电商与西语公开商品监测", text: "通过 +es 西班牙真实住宅出口抓取本地商品参数、欧元价格与公开评论，避免跨区重定向误差。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
    workload2: { index: "02", title: "西班牙语全网公开语料与文档爬取", text: "面向西语新闻、维基、论坛与开源文档的大规模爬取，可结合欧洲隧道并发或 10Gbps+ 高带宽定制池控制每 TB 成本。", meta: "推荐：隧道代理 / 高带宽代理", href: "/use-cases/ai-llm-training-data/", linkLabel: "查看大模型语料方案" },
    workload3: { index: "03", title: "西班牙独享静态机房与静态住宅 ISP", text: "69 国清单原生覆盖西班牙，支持 1 IP 起购（机房 ¥40/月起、静态住宅 ¥80/月起），方案内不限流量。", meta: "推荐：长效静态住宅 / 长效静态代理", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" },
    extraFaq: ["西班牙代理如何申请免费测试？", "注册后在价格页或控制台申请隧道住宅（200MB）、隧道代理（5 线程 4h / 800MB）或不限量动态住宅（5 端口 2h）免费测试并联系客服企业微信开通。"]
  }),

  locationBrazil: buildPhase3Location({
    key: "brazil",
    slug: "brazil-proxy",
    regionName: "巴西",
    shortName: "巴西",
    code: "br",
    tunnelPreset: "全球随机",
    keywords: "巴西代理IP,巴西住宅代理IP,巴西静态住宅IP,拉美代理IP,南美爬虫代理",
    description: "123Proxy 提供巴西海外代理 IP：覆盖巴西动态住宅（+br 国家定向、¥3/GB 起）、不限量动态住宅端口及巴西独享长效静态机房与静态住宅 ISP，适配拉美跨境电商与公开数据监测。",
    lead: "巴西是拉丁美洲规模最大的互联网与电商市场，本土站点对海外机房 IP 往往有较强地域限制。123Proxy 提供巴西真实动态住宅（+br 定向与 SESSION）、不限量端口及巴西独享静态 IP。",
    workload1: { index: "01", title: "拉美跨境电商（Mercado Libre 等公开页）比价", text: "使用 +br 巴西真实住宅出口稳定获取雷亚尔定价、本地分期展示与公开商品热销排行。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
    workload2: { index: "02", title: "葡萄牙语公开资讯与巴西本地化浏览器测试", text: "通过不限量动态住宅（套餐设巴西）运行 Playwright/Selenium，每端口不限并发与流量，从容应对富媒体页面。", meta: "推荐：不限量动态住宅", href: "/unlimited-residential-proxy.html", linkLabel: "查看不限量动态住宅" },
    workload3: { index: "03", title: "巴西独享长效静态机房与静态住宅 ISP", text: "69 国清单原生包含巴西，支持 1 IP 起购（机房 ¥40/月起、住宅 ISP ¥80/月起），周期内固定不轮换且不限流量。", meta: "推荐：长效静态住宅", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" },
    extraFaq: ["同时监测巴西、墨西哥、哥伦比亚和智利拉美多国怎么买最方便？", "首选隧道住宅代理按流量套餐，同一套餐支持按请求动态指定 +br、+mx、+co、+cl、+ar、+pe；同时上述 6 个拉美核心国家均在 69 国长效静态清单内。"]
  }),

  locationIndia: buildPhase3Location({
    key: "india",
    slug: "india-proxy",
    regionName: "印度",
    shortName: "印度",
    code: "in",
    tunnelPreset: "亚洲",
    keywords: "印度代理IP,印度住宅代理IP,印度静态住宅IP,南亚爬虫代理,印度ISP代理",
    description: "123Proxy 提供印度海外代理 IP：覆盖印度动态住宅（+in 国家定向、¥3/GB 起）、亚洲隧道并发代理及印度独享长效静态机房与静态住宅 ISP。",
    lead: "面向印度电商价格监测、本地移动/Web 广告落地页核验、南亚公开资讯抓取与软件本地化测试，提供印度动态住宅（+in）、亚洲隧道代理与印度独享长效静态 IP。",
    workload1: { index: "01", title: "印度电商与卢比公开价格实时监测", text: "通过 +in 印度真实住宅出口抓取印度本土零售平台公开商品详情、促销折扣与地区配送展示。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
    workload2: { index: "02", title: "印度本地 SERP、广告跳转与自动化测试", text: "验证印度本地搜索展示与广告投放落地页，配合不限量动态住宅端口降低浏览器长期巡检流量开销。", meta: "推荐：不限量动态住宅", href: "/use-cases/ad-verification-brand-protection/", linkLabel: "查看广告核验方案" },
    workload3: { index: "03", title: "印度独享固定 IP 与企业定时同步", text: "69 国清单原生包含印度，提供印度独享静态机房（¥40/月起）与静态住宅 ISP（¥80/月起），方案内不限流量。", meta: "推荐：长效静态代理 / 长效静态住宅", href: "/static-datacenter-proxy.html", linkLabel: "查看长效静态代理" },
    extraFaq: ["访问印度目标站时，爬虫服务器部署在哪个海外云区域延迟更低？", "建议部署在新加坡、孟买或周边亚太海外云节点，可显著降低到印度目标站点的往返延迟并减少超时重试。"]
  }),

  locationVietnam: buildPhase3Location({
    key: "vietnam",
    slug: "vietnam-proxy",
    regionName: "越南",
    shortName: "越南",
    code: "vn",
    tunnelPreset: "亚洲",
    keywords: "越南代理IP,越南住宅代理IP,越南静态住宅IP,东南亚代理IP,越南ISP代理",
    description: "123Proxy 提供越南海外代理 IP：覆盖越南动态住宅（+vn 国家定向、¥3/GB 起）、亚洲隧道并发代理及越南独享长效静态机房与静态住宅 ISP，助力东南亚跨境数据监测。",
    lead: "面向东南亚跨境电商价格监测、越南语公开社媒趋势研究、应用本地化测试与固定出口接入，提供越南动态住宅（+vn）、亚洲隧道与越南独享长效静态 IP。",
    workload1: { index: "01", title: "东南亚跨境电商与越南盾公开商品爬取", text: "使用 +vn 越南真实住宅出口抓取本地商品详情、公开销量趋势与配送费规则，同一流量池可无缝兼顾泰、马、印尼、菲、新。", meta: "推荐：隧道住宅代理", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
    workload2: { index: "02", title: "东南亚公开社媒与内容趋势监测", text: "配合 Playwright 路由拦截或不限量动态住宅端口，持续监测越南本地公开内容热度与创作者公开信息。", meta: "推荐：不限量动态住宅", href: "/use-cases/social-media-public-data/", linkLabel: "查看社媒公开数据方案" },
    workload3: { index: "03", title: "越南独享静态机房与静态住宅 ISP", text: "69 国清单原生包含越南，支持 1 IP 起购（机房 ¥40/月起、住宅 ISP ¥80/月起），整个周期固定不轮换且不限流量。", meta: "推荐：长效静态住宅", href: "/static-residential-proxy.html", linkLabel: "查看长效静态住宅" },
    extraFaq: ["同时需要越南、泰国、马来西亚、印尼和新加坡五个东南亚国家的静态 IP，123Proxy 都覆盖吗？", "全部覆盖！69 国长效静态机房与静态住宅清单均包含 VN、TH、MY、ID、SG、PH 等东南亚核心市场，可在控制台提取时逐一选择。"]
  })
};

export const phase3LocationOrder = [
  "locationHub",
  "locationHongKong",
  "locationTaiwan",
  "locationSouthKorea",
  "locationCanada",
  "locationFrance",
  "locationAustralia",
  "locationNetherlands",
  "locationItaly",
  "locationSpain",
  "locationBrazil",
  "locationIndia",
  "locationVietnam"
];

export const phase3LocationLinks = [
  { href: "/locations/", title: "全球 190+ 国家地区代理中心", desc: "18 个核心海外市场国家码、隧道区域预设与 69 国静态清单速查" },
  { href: "/locations/hong-kong-proxy/", title: "中国香港代理 IP", desc: "+hk 低延迟住宅定向、香港独享静态机房与静态住宅 ISP" },
  { href: "/locations/taiwan-proxy/", title: "中国台湾代理 IP", desc: "+tw 住宅定向、繁体中文电商监测与台湾独享静态 IP" },
  { href: "/locations/south-korea-proxy/", title: "韩国代理 IP", desc: "+kr 住宅定向、日韩高速不限流量隧道与韩国静态 ISP" },
  { href: "/locations/canada-proxy/", title: "加拿大代理 IP", desc: "+ca 住宅定向、北美不限流量隧道与加拿大独享静态" },
  { href: "/locations/france-proxy/", title: "法国代理 IP", desc: "+fr 住宅定向、法语公开语料与法国独享静态 ISP" },
  { href: "/locations/australia-proxy/", title: "澳大利亚代理 IP", desc: "+au 澳新住宅定向、不限量端口与澳洲独享静态 IP" },
  { href: "/locations/netherlands-proxy/", title: "荷兰代理 IP", desc: "+nl 欧洲互联枢纽住宅、欧洲隧道与荷兰独享静态" },
  { href: "/locations/italy-proxy/", title: "意大利代理 IP", desc: "+it 南欧电商与差旅住宅定向及意大利静态 ISP" },
  { href: "/locations/spain-proxy/", title: "西班牙代理 IP", desc: "+es 西语公开语料住宅定向与西班牙独享静态 IP" },
  { href: "/locations/brazil-proxy/", title: "巴西代理 IP", desc: "+br 拉美最大电商市场住宅定向与巴西独享静态" },
  { href: "/locations/india-proxy/", title: "印度代理 IP", desc: "+in 南亚电商与广告核验住宅及印度独享静态 IP" },
  { href: "/locations/vietnam-proxy/", title: "越南代理 IP", desc: "+vn 东南亚跨境住宅定向与越南独享静态 ISP" }
];
