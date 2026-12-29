const registerUrl = "https://console.123proxy.cn/register.html";

export function renderToolWidget(widgetKey) {
  if (widgetKey === "bandwidth-cost") {
    return `
      <section class="seo-section seo-section-soft" id="tool">
        <div class="container">
          <header class="seo-section-head">
            <h2>在线计算：月流量、所需带宽与 123Proxy 人民币方案对比</h2>
            <p>所有计算在浏览器本地即时完成，直接基于 123Proxy 公开 44 档人民币月付价（/catalog.json）匹配最优计费口径。</p>
          </header>
          <div class="video-calc-shell" id="bandwidthCostTool">
            <div class="video-calc-card">
              <h3>输入你的爬虫任务负载</h3>
              <div class="video-calc-presets" role="group" aria-label="典型场景快捷预设">
                <button class="video-calc-preset" type="button" data-bw-preset="light-api">轻量 API（5万/天）</button>
                <button class="video-calc-preset is-active" type="button" data-bw-preset="ecommerce-http">电商 HTML（50万/天）</button>
                <button class="video-calc-preset" type="button" data-bw-preset="playwright">Playwright（5万页/天）</button>
                <button class="video-calc-preset" type="button" data-bw-preset="ai-video">AI 视频（2TB/天）</button>
              </div>
              <div class="video-calc-field">
                <label for="bwDailyRequests">日均请求或页面数</label>
                <input id="bwDailyRequests" type="number" min="100" max="500000000" step="1000" value="500000">
                <small>填写每天需要完成的公开页面、接口或媒体文件下载次数。</small>
              </div>
              <div class="video-calc-field">
                <label for="bwPayloadKb">单次平均传输体积（KB）</label>
                <input id="bwPayloadKb" type="number" min="1" max="5000000" step="10" value="120">
                <small>参考：纯 JSON ≈ 20–50KB；HTML ≈ 80–200KB；Playwright 页面 ≈ 650–2,200KB；短视频 ≈ 20,000KB+。</small>
              </div>
              <div class="video-calc-field">
                <label for="bwEngine">抓取引擎与地区要求</label>
                <select id="bwEngine">
                  <option value="http-broad" selected>HTTP 代码爬虫（全球随机或欧美/美国/日韩大区）</option>
                  <option value="http-geo">HTTP 代码爬虫（必须精准指定 190+ 单一国家）</option>
                  <option value="browser">Playwright / Selenium / Puppeteer 浏览器渲染</option>
                  <option value="media">大体积视频 / 图片 / 代码归档批量下载</option>
                </select>
              </div>
              <div class="video-calc-field">
                <label for="bwRetry">预估失败重传与重试放大比例</label>
                <select id="bwRetry">
                  <option value="0.1">+10%（目标源站稳定）</option>
                  <option value="0.2" selected>+20%（常规海外公开站）</option>
                  <option value="0.3">+30%（高限流 / 分片大文件）</option>
                </select>
              </div>
              <div class="video-calc-field">
                <label for="bwPeriod">计划采购周期（自动叠加官方折扣）</label>
                <select id="bwPeriod">
                  <option value="1" selected>1 个月（标准月付）</option>
                  <option value="3">3 个月（季付 9 折）</option>
                  <option value="6">6 个月（半年付 8 折）</option>
                </select>
              </div>
            </div>
            <div class="video-calc-card is-result" aria-live="polite">
              <h3>月度传输量与 CNY 成本测算结果</h3>
              <div class="video-calc-metrics">
                <div class="video-calc-metric is-highlight">
                  <span>预计月总传输量（含重试）</span>
                  <strong id="bwOutMonthly">2,060 GB（2.01 TB）</strong>
                </div>
                <div class="video-calc-metric">
                  <span>建议持续聚合带宽（70% 利用率）</span>
                  <strong id="bwOutMbps">9.2 Mbps</strong>
                </div>
                <div class="video-calc-metric">
                  <span>隧道住宅按流量月参考</span>
                  <strong id="bwOutResCost">¥12,000 / 月</strong>
                </div>
                <div class="video-calc-metric">
                  <span>推荐不限流量方案参考</span>
                  <strong id="bwOutUnlimitedCost">20 并发 · ¥1,080/月</strong>
                </div>
              </div>
              <div class="video-calc-rec">
                <small>系统推荐最优产品与档位</small>
                <strong id="bwOutRecTitle">隧道代理（20 并发线程 · 折合 ¥1,080/月）</strong>
                <p id="bwOutRecNote">高频 HTTP 代码爬虫在默认全球随机或欧美/美国/日韩大区下，选隧道代理按并发线程不限累计流量，月度成本较按 GB 住宅大幅下降。</p>
              </div>
              <div class="video-calc-actions">
                <a class="btn btn-primary" id="bwOutAction" href="/pricing.html?product=tunnel&billing=concurrency&tier=0#configurator">去价格页配置此方案</a>
                <button class="btn btn-on-dark" id="bwCopyBtn" type="button">复制测算报告</button>
              </div>
              <p class="video-calc-feedback" id="bwCopyFeedback" role="status"></p>
            </div>
          </div>
        </div>
      </section>`;
  }

  if (widgetKey === "concurrency-port") {
    return `
      <section class="seo-section seo-section-soft" id="tool">
        <div class="container">
          <header class="seo-section-head">
            <h2>在线换算：目标 QPS、并发线程数与不限量住宅端口配置</h2>
            <p>基于排队论 Little's Law（在途并发 = 吞吐率 × 平均端到端响应时间），自动折算 HTTP 并发线程与浏览器并行子请求开销。</p>
          </header>
          <div class="video-calc-shell" id="concurrencyPortTool">
            <div class="video-calc-card">
              <h3>输入吞吐与响应时间参数</h3>
              <div class="video-calc-presets" role="group" aria-label="并发典型预设">
                <button class="video-calc-preset" type="button" data-cp-preset="small-http">轻量 HTTP（10 QPS）</button>
                <button class="video-calc-preset is-active" type="button" data-cp-preset="mid-scrapy">高频 Scrapy（40 QPS）</button>
                <button class="video-calc-preset" type="button" data-cp-preset="playwright">Playwright 集群（8 页/秒）</button>
                <button class="video-calc-preset" type="button" data-cp-preset="large-crawl">大型全网抓取（250 QPS）</button>
              </div>
              <div class="video-calc-field">
                <label for="cpTargetQps">目标稳态吞吐（页面/请求数 每秒）</label>
                <input id="cpTargetQps" type="number" min="0.1" max="10000" step="1" value="40">
                <small>例如：每天抓取 345 万页 ≈ 40 页/秒（按 24 小时均匀运行）。</small>
              </div>
              <div class="video-calc-field">
                <label for="cpLatencyMs">平均端到端响应时间（毫秒 ms）</label>
                <input id="cpLatencyMs" type="number" min="100" max="60000" step="100" value="1200">
                <small>含代理握手、目标站点处理与响应体下载总耗时；HTTP 常见 600–1,800ms，浏览器常见 2,500–8,000ms。</small>
              </div>
              <div class="video-calc-field">
                <label for="cpMode">运行引擎类型</label>
                <select id="cpMode">
                  <option value="http" selected>HTTP 直连代码爬虫（1 请求 = 1 并发线程）</option>
                  <option value="browser-opt">Playwright / Selenium（已拦截图片字体，约 6 子请求/页）</option>
                  <option value="browser-full">Playwright / Selenium（全资源加载，约 15 子请求/页）</option>
                </select>
              </div>
              <div class="video-calc-field">
                <label for="cpHeadroom">峰值突发与重试安全冗余系数</label>
                <select id="cpHeadroom">
                  <option value="1.2">1.2×（平稳定时队列）</option>
                  <option value="1.4" selected>1.4×（工程常态推荐冗余）</option>
                  <option value="1.8">1.8×（高峰突发 / 偶发慢响应）</option>
                </select>
              </div>
            </div>
            <div class="video-calc-card is-result" aria-live="polite">
              <h3>所需并发线程与端口档位测算</h3>
              <div class="video-calc-metrics">
                <div class="video-calc-metric is-highlight">
                  <span>所需稳态并发线程（含冗余）</span>
                  <strong id="cpOutThreads">68 线程</strong>
                </div>
                <div class="video-calc-metric">
                  <span>等价日处理能力（24h）</span>
                  <strong id="cpOutDaily">3,456,000 次 / 天</strong>
                </div>
                <div class="video-calc-metric">
                  <span>匹配隧道并发档位</span>
                  <strong id="cpOutTunnelTier">100 并发 · ¥4,950/月</strong>
                </div>
                <div class="video-calc-metric">
                  <span>匹配不限量住宅端口参考</span>
                  <strong id="cpOutPortTier">15 端口 · ¥1,365/月</strong>
                </div>
              </div>
              <div class="video-calc-rec">
                <small>架构选型建议</small>
                <strong id="cpOutRecTitle">推荐：隧道代理 100 并发线程（不限流量）</strong>
                <p id="cpOutRecNote">基于 Little's Law 与引擎并发放大系数自动匹配最经济的 123Proxy 套餐档位。</p>
              </div>
              <div class="video-calc-actions">
                <a class="btn btn-primary" id="cpOutAction" href="/pricing.html?product=tunnel&billing=concurrency&tier=0#configurator">去价格页查看对应档位</a>
                <button class="btn btn-on-dark" id="cpCopyBtn" type="button">复制换算摘要</button>
              </div>
              <p class="video-calc-feedback" id="cpCopyFeedback" role="status"></p>
            </div>
          </div>
        </div>
      </section>`;
  }

  if (widgetKey === "proxy-auth") {
    return `
      <section class="seo-section seo-section-soft" id="tool">
        <div class="container">
          <header class="seo-section-head">
            <h2>在线生成：123Proxy 规范鉴权 URL、国家码、SESSION 与多语言代码</h2>
            <p>全部计算在本地浏览器执行，绝不上传或保存任何账号密码；自动校验小写国家码、12 位 SESSION ID 与静态直连协议边界。</p>
          </header>
          <div class="video-calc-shell" id="proxyAuthBuilderTool">
            <div class="video-calc-card">
              <h3>配置代理产品与路由参数</h3>
              <div class="video-calc-field">
                <label for="authProduct">选择 123Proxy 产品</label>
                <select id="authProduct">
                  <option value="residential" selected>隧道住宅代理（residential.123proxy.cn:33000）</option>
                  <option value="tunnel">隧道代理（proxy.123proxy.cn:36923）</option>
                  <option value="unlimited">不限量动态住宅（unlimit.residential.123proxy.cn:10253）</option>
                  <option value="static-dc">长效静态代理（直连分配的固定机房 IP，仅 HTTP）</option>
                  <option value="static-res">长效静态住宅（直连分配的固定住宅 ISP，仅 HTTP）</option>
                </select>
              </div>
              <div class="video-calc-field">
                <label for="authProtocol">代理协议</label>
                <select id="authProtocol">
                  <option value="http" selected>HTTP(S) 代理（http://）</option>
                  <option value="socks5h">SOCKS5 代理（socks5h://，仅动态三类支持）</option>
                </select>
                <small id="authProtocolHint">动态产品支持 HTTP(S) 与 SOCKS5；两类长效静态仅支持 HTTP。</small>
              </div>
              <div class="video-calc-field">
                <label for="authUser">控制台基础用户名（示例占位符即可）</label>
                <input id="authUser" type="text" value="your_proxy_user" autocomplete="off">
              </div>
              <div class="video-calc-field">
                <label for="authPass">代理密码（支持特殊字符自动 URL 编码）</label>
                <input id="authPass" type="text" value="your_proxy_pass" autocomplete="off">
              </div>
              <div class="video-calc-field" id="authStaticRow" style="display:none;">
                <label for="authStaticHost">分配返回的固定代理 HOST:PORT</label>
                <input id="authStaticHost" type="text" value="203.0.113.10:12345" autocomplete="off">
                <small>请填入调用控制台“分配链接”后返回的真实 IP:PORT（分配链接本身不是代理地址）。</small>
              </div>
              <div class="video-calc-field" id="authCountryRow">
                <label for="authCountry">目标国家/地区码（自动规范为小写 ISO 两字母）</label>
                <select id="authCountry">
                  <option value="us" selected>美国（+us）</option>
                  <option value="jp">日本（+jp）</option>
                  <option value="gb">英国（+gb，注意不是 uk）</option>
                  <option value="de">德国（+de）</option>
                  <option value="sg">新加坡（+sg）</option>
                  <option value="ca">加拿大（+ca）</option>
                  <option value="fr">法国（+fr）</option>
                  <option value="au">澳大利亚（+au）</option>
                  <option value="kr">韩国（+kr）</option>
                  <option value="">不指定国家（全球随机）</option>
                </select>
              </div>
              <div class="video-calc-field" id="authSessionRow">
                <label for="authSessionMin">SESSION 粘性会话时长（1–120 分钟，0 表示每次轮换）</label>
                <input id="authSessionMin" type="number" min="0" max="120" step="5" value="15">
                <small id="authSessionHint">隧道住宅账密模式支持 1–120 分钟 SESSION（白名单模式下国家与 SESSION 由控制台保存为套餐路由）。</small>
              </div>
              <div class="video-calc-field">
                <label for="authLang">生成代码语言</label>
                <select id="authLang">
                  <option value="curl" selected>cURL 命令行验证</option>
                  <option value="python">Python requests</option>
                  <option value="playwright">Python Playwright</option>
                  <option value="nodejs">Node.js axios</option>
                  <option value="go">Go net/http</option>
                  <option value="ytdlp">yt-dlp 命令行</option>
                </select>
              </div>
            </div>
            <div class="video-calc-card is-result" aria-live="polite">
              <h3>规范化鉴权结果与可运行片段</h3>
              <div class="video-calc-metrics">
                <div class="video-calc-metric is-highlight">
                  <span>规范代理网关</span>
                  <strong id="authOutGateway">residential.123proxy.cn:33000</strong>
                </div>
                <div class="video-calc-metric">
                  <span>生成完整用户名</span>
                  <strong id="authOutUsername" style="font-size:14px;word-break:break-all;">your_proxy_user-sess_a8F3kP9xQ2mL_15+us</strong>
                </div>
              </div>
              <div class="video-calc-rec">
                <small>标准代理 URL（已做 URL 安全编码）</small>
                <p id="authOutUrl" class="video-calc-url">http://your_proxy_user-sess_a8F3kP9xQ2mL_15%2Bus:your_proxy_pass@residential.123proxy.cn:33000</p>
              </div>
              <div class="seo-code-box" style="margin-bottom:16px;">
                <div class="seo-code-head">
                  <span id="authOutCodeLabel">cURL 命令行验证</span>
                  <span>Local Only</span>
                </div>
                <pre><code id="authOutCode">curl -sS -x &quot;http://your_proxy_user-sess_a8F3kP9xQ2mL_15%2Bus:your_proxy_pass@residential.123proxy.cn:33000&quot; &quot;https://httpbin.org/ip&quot;</code></pre>
              </div>
              <div class="video-calc-actions">
                <button class="btn btn-primary" id="authCopyCodeBtn" type="button">复制代码片段</button>
                <button class="btn btn-on-dark" id="authRegenSessionBtn" type="button">随机换一个 12 位 SESSION ID</button>
              </div>
              <p class="video-calc-feedback" id="authCopyFeedback" role="status"></p>
            </div>
          </div>
        </div>
      </section>`;
  }

  if (widgetKey === "error-diagnoser") {
    return `
      <section class="seo-section seo-section-soft" id="tool">
        <div class="container">
          <header class="seo-section-head">
            <h2>交互排查：按产品与报错症状定位根因与修复命令</h2>
            <p>选择当前使用的 123Proxy 产品和遇到的 HTTP 状态码或传输异常，立即获得针对性排查清单、cURL 隔离测试命令与修复代码。</p>
          </header>
          <div class="video-calc-shell" id="proxyErrorDiagnoserTool">
            <div class="video-calc-card">
              <h3>选择报错症状与当前产品</h3>
              <div class="video-calc-presets" role="group" aria-label="常见高频报错快捷选择">
                <button class="video-calc-preset is-active" type="button" data-err-code="407">407 鉴权失败</button>
                <button class="video-calc-preset" type="button" data-err-code="429">429 频控/超并发</button>
                <button class="video-calc-preset" type="button" data-err-code="403">403 目标拦截</button>
                <button class="video-calc-preset" type="button" data-err-code="timeout">连接/TLS 超时</button>
                <button class="video-calc-preset" type="button" data-err-code="sticky">出口未按预期轮换/保持</button>
                <button class="video-calc-preset" type="button" data-err-code="static-wl">静态白名单/分配链接报错</button>
              </div>
              <div class="video-calc-field">
                <label for="errCode">报错类型 / HTTP 状态码</label>
                <select id="errCode">
                  <option value="407" selected>HTTP 407 Proxy Authentication Required（代理鉴权失败）</option>
                  <option value="429">HTTP 429 Too Many Requests / 并发线程打满</option>
                  <option value="403">HTTP 403 Forbidden（目标站点风控或拒绝访问）</option>
                  <option value="502">HTTP 502 / 503 Bad Gateway（上游节点瞬时异常）</option>
                  <option value="timeout">TCP Connect / TLS Handshake / Read Timeout 超时</option>
                  <option value="sticky">出口 IP 未按预期保持 SESSION 或未发生轮换</option>
                  <option value="static-wl">长效静态代理：IP 白名单或分配链接直接报错</option>
                </select>
              </div>
              <div class="video-calc-field">
                <label for="errProduct">当前使用的 123Proxy 产品</label>
                <select id="errProduct">
                  <option value="tunnel" selected>隧道代理（proxy.123proxy.cn:36923）</option>
                  <option value="residential">隧道住宅代理（residential.123proxy.cn:33000）</option>
                  <option value="unlimited">不限量动态住宅（unlimit.residential.123proxy.cn:10253）</option>
                  <option value="static">长效静态代理 / 长效静态住宅（独享固定 IP）</option>
                </select>
              </div>
              <div class="video-calc-field">
                <label for="errEnv">爬虫运行所在网络环境</label>
                <select id="errEnv">
                  <option value="overseas" selected>海外云服务器 / 海外合规数据中心</option>
                  <option value="mainland">中国大陆本地网络或境内服务器</option>
                </select>
                <small>123Proxy 仅提供海外代理 IP，抓取程序须部署在海外网络环境。</small>
              </div>
            </div>
            <div class="video-calc-card is-result" aria-live="polite">
              <h3>诊断结论与隔离排查方案</h3>
              <div class="video-calc-rec">
                <small id="errOutBadge">鉴权与凭据层 · 勿盲目重试</small>
                <strong id="errOutTitle">HTTP 407：代理鉴权未通过</strong>
                <p id="errOutSummary">网关已收到请求，但用户名、密码编码、白名单 IP 同步状态或套餐状态校验未通过。</p>
              </div>
              <ul class="seo-code-notes" id="errOutChecklist">
                <li><span>•</span><span>确认用户名中的 +us/+gb 等字符或密码中的 @ : / # 已做 URL 编码（可用在线鉴权生成器校验）</span></li>
                <li><span>•</span><span>若使用套餐 IP 白名单，确认同步已过 3–15 分钟且登记的是服务器真实出网公网 IP（隧道代理纯住宅池的 SESSION 仅支持账密认证；隧道住宅白名单的地区与 SESSION 由控制台保存为套餐路由）</span></li>
                <li><span>•</span><span>核对控制台对应套餐是否到期或剩余流量归零，并确认没有把静态产品错用成白名单模式</span></li>
              </ul>
              <div class="seo-code-box" style="margin-bottom:16px;">
                <div class="seo-code-head">
                  <span>建议立即执行的 cURL 隔离验证命令</span>
                  <span>Diagnostics</span>
                </div>
                <pre><code id="errOutCommand"># 1. 用最小 cURL 隔离验证网关连通性与出口 IP（关闭连接复用）
curl -sS -m 20 -H &quot;Connection: close&quot; -w &quot;\nHTTP=%{http_code} | total=%{time_total}s\n&quot; \
  -x &quot;http://\${PROXY_USER}:\${PROXY_PASS}@proxy.123proxy.cn:36923&quot; \
  &quot;https://httpbin.org/ip&quot;</code></pre>
              </div>
              <div class="video-calc-actions">
                <button class="btn btn-primary" id="errCopyBtn" type="button">复制排查清单与命令</button>
                <a class="btn btn-on-dark" href="/developers/guides/proxy-errors-retries/">阅读完整错误处理手册</a>
              </div>
              <p class="video-calc-feedback" id="errCopyFeedback" role="status"></p>
            </div>
          </div>
        </div>
      </section>`;
  }

  return "";
}

export const toolPages = {
  toolsHub: {
    key: "tools-hub",
    kind: "collection",
    output: "tools/index.html",
    route: "/tools/",
    breadcrumbParent: null,
    name: "免费在线代理工程工具箱",
    serviceType: "面向爬虫工程师的免费在线代理计算与调试工具箱",
    title: "爬虫代理工程师免费在线工具箱 - 带宽计算器、并发换算、鉴权生成与错误排查 | 123Proxy",
    keywords: "代理IP计算器,爬虫并发线程换算,代理鉴权URL生成器,代理407错误排查,海外代理工具箱",
    description: "123Proxy 免费在线代理工具箱：提供代理带宽与 CNY 成本计算器、Little's Law 并发与不限量端口换算器、规范鉴权 URL 与代码生成器、407/403/429 交互式排查器及视频高带宽测算器。",
    h1: "爬虫代理工程师免费在线工具箱",
    lead: "买代理前先算清月流量、稳态 Mbps、并发线程和端口数量，接入前一键生成无拼写错误的代理鉴权代码，上线后快速隔离 407/403/429 报错。全部工具纯本地浏览器计算，零数据上传。",
    primaryCta: { label: "打开带宽与 CNY 成本计算器", href: "/tools/bandwidth-cost-calculator/", external: false, icon: "calculator" },
    secondaryCta: { label: "打开鉴权 URL 生成器", href: "/tools/proxy-auth-builder/", external: false, icon: "terminal" },
    points: [
      "100% 浏览器本地计算，绝不上传凭据",
      "内置 123Proxy 公开 44 档 CNY 定价",
      "一键复制 cURL / Python / Playwright 代码",
      "覆盖选型、接入、压测与排障全流程"
    ],
    panelTitle: "工具箱快速入口",
    panelBadge: "5 个免费工具",
    heroFacts: [
      ["成本与带宽", "输入日抓取量自动匹配 123Proxy 档位"],
      ["并发与端口", "Little's Law 自动换算线程与端口数"],
      ["鉴权生成器", "自动规范 +us/+gb 小写国家码与 SESSION"],
      ["错误排查器", "407/403/429/超时定位与 cURL 隔离命令"]
    ],
    metrics: [
      ["5 个", "免费免登录在线工程工具"],
      ["0 上传", "纯前端本地运行保障凭据安全"],
      ["6 语言", "支持 cURL/Python/Playwright/Node/Go/yt-dlp"],
      ["44 档同步", "内置 123Proxy 实时公开 CNY 价目"]
    ],
    navLinks: [
      ["#comparison", "全部工具目录"],
      ["#scenarios", "选型到排障工作流"],
      ["#code", "本地验证基准命令"],
      ["#faq", "工具使用问答"],
      ["#related", "对比与基准研究"]
    ],
    tableTitle: "123Proxy 免费在线工程工具目录（共 5 款）",
    tableIntro: "按当前开发阶段直接进入对应工具页面，无需注册即可使用：",
    tableHeaders: ["在线工具", "适用阶段", "输入参数", "核心输出结果", "立即使用"],
    tableRows: [
      ["代理带宽与 CNY 成本计算器", "预算评估与选型", "日请求数、单页 KB、引擎类型、重试率、周期", "月总 GB/TB、稳态 Mbps、住宅 vs 不限流量 CNY 对比", { label: "打开工具", href: "/tools/bandwidth-cost-calculator/" }],
      ["并发线程与不限量端口换算器", "架构容量规划", "目标 QPS、平均延迟 ms、HTTP/浏览器模式、冗余", "所需在途并发线程、推荐隧道档位与不限量端口参考", { label: "打开工具", href: "/tools/concurrency-port-calculator/" }],
      ["代理鉴权 URL 与代码生成器", "联调与开发接入", "产品类型、协议、国家码、SESSION 时长、语言", "规范化代理 URL、URL 编码凭据与 6 语言可运行代码", { label: "打开工具", href: "/tools/proxy-auth-builder/" }],
      ["代理错误码交互式排查器", "测试与生产排障", "HTTP 407/429/403/502/超时、产品型号、部署环境", "根因分层判断、核查清单与 cURL 隔离验证命令", { label: "打开工具", href: "/tools/proxy-error-diagnoser/" }],
      ["视频下载高带宽与成本测算器", "AI 多模态视频下载", "总 TB 量、完成天数、重试放大、有效利用率", "持续聚合 Gbps、日均 TB、¥3/GB 对比高带宽拐点", { label: "打开工具", href: "/compare/video-download-proxy-cost/#calculator" }]
    ],
    tableNote: "所有工具完全在你的浏览器本地运行，不会向 123Proxy 或任何第三方服务器发送你输入的用户名、密码或业务规模参数。",
    workloadsTitle: "研发团队从选型到上线的标准三步用法",
    workloadsIntro: "按照“算量 → 建码 → 排障”的顺序配合免费测试，通常 30 分钟即可完成新目标站的完整验证：",
    workloads: [
      { index: "01", title: "上线前：用带宽与并发工具定型套餐", text: "输入预计日请求数与响应延迟，提前识别应选隧道并发、隧道住宅还是不限量动态住宅端口，避免买错计费口径。", meta: "第一步：带宽与 CNY 成本计算器", href: "/tools/bandwidth-cost-calculator/", linkLabel: "打开成本计算器" },
      { index: "02", title: "联调期：用鉴权生成器消除格式坑", text: "杜绝把英国写成 +uk、忘记密码 URL 编码或把静态分配链接当成代理地址等低级错误，直接复制 cURL 与 Python 片段运行。", meta: "第二步：代理鉴权 URL 生成器", href: "/tools/proxy-auth-builder/", linkLabel: "打开鉴权生成器" },
      { index: "03", title: "排障期：用错误排查器分层隔离问题", text: "遇到 407、429、403 或 TLS 超时时，先区分是代理网关层、并发配额层还是目标源站反爬层，用最小 cURL 30 秒定位。", meta: "第三步：代理错误排查器", href: "/tools/proxy-error-diagnoser/", linkLabel: "打开错误排查器" }
    ],
    codeTitle: "配合工具箱使用的最小代理链路连通性验证命令",
    codeIntro: "在任何海外云服务器终端中执行下面一条 cURL，可同时观察代理握手、出口 IP 与端到端延迟：",
    codeLabel: "Shell · 最小化代理连通性与 RTT 延迟测量",
    codeBadge: "Quick Health Check",
    code: `# 替换环境变量后执行，测量通过 123Proxy 网关访问公网的出口 IP 与耗时
export PROXY_USER="your_proxy_user"
export PROXY_PASS="your_proxy_pass"

curl -sS -w "\\nHTTP=%{http_code} | connect=%{time_connect}s | ttfb=%{time_starttransfer}s | total=%{time_total}s\\n" \\
  -x "http://\${PROXY_USER}:\${PROXY_PASS}@proxy.123proxy.cn:36923" \\
  "https://httpbin.org/ip"`,
    codeNotes: [
      "把上述命令测出的 time_total 毫秒数直接输入“并发与端口换算器”，即可获得精确的并发线程规划",
      "测试住宅国家定向时将网关换成 residential.123proxy.cn:33000 并在用户名末尾追加小写国家码（如 +us）",
      "验证通过后可直接参考开发者中心 10 个完整可运行工程案例集成到生产代码"
    ],
    codeCtaHref: "/developers/examples/",
    codeCtaLabel: "进入开发者中心查看 10 个完整工程案例",
    faqIntro: "关于 123Proxy 在线工具箱隐私安全性与计算精度的说明。",
    faqs: [
      ["在鉴权 URL 生成器里输入我的代理用户名和密码安全吗？", "完全安全。工具代码为纯前端静态脚本（/assets/proxy-tools.js），所有 URL 拼接、编码和代码渲染全部在你的浏览器本地内存中执行，不发送任何网络请求；你也可以直接用占位符生成模板后再通过环境变量注入真实凭据。"],
      ["工具箱算出来的人民币价格和控制台实时价格一致吗？", "工具箱内置的是 123Proxy 公开月付参考 44 档人民币价目（与 /catalog.json 一致）及官方 3 个月 9 折、6 个月 8 折规则；最终地区库存与实时活动价请以控制台下单页为准。"],
      ["工具推荐了“10Gbps+ 高带宽代理”时怎么获取报价？", "当月传输量进入 TB 级且持续带宽需求较高时，建议直接点击结果卡片的“复制测算报告”，通过 /contact.html#solutions 发给技术方案专家评估定制高带宽 PoC。"],
      ["这些工具需要注册登录才能用吗？", "不需要，全部免费开放给所有爬虫工程师与 AI 数据团队使用。"]
    ],
    relatedTitle: "配套资源：2027 基准报告与产品对比",
    relatedIntro: "深入了解工具背后的数学公式、基准数据与竞品对比。",
    ctaTitle: "测算完毕，准备用真实目标站点验证连通率与速度？",
    ctaText: "动态三类代理均可免费测试，先实测后采购，支持国内对公转账与开具增值税发票。"
  },

  toolBandwidthCost: {
    key: "tool-bandwidth-cost",
    kind: "tool",
    output: "tools/bandwidth-cost-calculator/index.html",
    route: "/tools/bandwidth-cost-calculator/",
    breadcrumbParent: { name: "在线工具箱", href: "/tools/" },
    name: "代理带宽与 CNY 成本计算器",
    serviceType: "爬虫代理带宽、月流量与人民币成本在线计算工具",
    title: "爬虫代理带宽与 CNY 成本计算器 - 按流量 vs 不限流量月费测算 | 123Proxy",
    keywords: "代理IP成本计算器,爬虫流量计算器,代理带宽Mbps换算,不限流量代理划算吗,住宅代理月费测算",
    description: "免费在线爬虫代理带宽与人民币成本计算器：输入日请求数、单次响应体积、引擎类型与重试率，实时估算月总 GB/TB、持续 Mbps，并自动对比 123Proxy 按流量住宅、并发线程、不限量端口与高带宽方案月费。",
    h1: "爬虫代理带宽、月流量与人民币成本在线计算器",
    lead: "只需输入每天的抓取量、单页体积和重试比例，即可自动换算每月总传输量（GB/TB）、所需持续带宽（Mbps/Gbps），并用 123Proxy 真实公开人民币阶梯横向对比按流量与不限流量月度花费。",
    primaryCta: { label: "直接开始测算", href: "#tool", external: false, icon: "calculator" },
    secondaryCta: { label: "查看 44 档人民币公开价", href: "/pricing.html#published-tiers", external: false, icon: "tag" },
    points: [
      "实时对比按流量 vs 不限流量月费",
      "支持叠加季付 9 折与半年付 8 折",
      "一键复制完整测算摘要发给架构师",
      "纯浏览器本地计算，零数据上传"
    ],
    panelTitle: "内置计费换算公式",
    panelBadge: "在线计算器",
    heroFacts: [
      ["月实传 GB", "日请求 × 单页 KB × 30 × (1+重试) ÷ 1024²"],
      ["稳态 Mbps", "月实传 GB × 8 × 1024 ÷ (30×86400×0.7)"],
      ["按流量参考", "映射 123Proxy 隧道住宅 1GB–10,000GB 档"],
      ["不限流量参考", "自动匹配并发线程 / 不限量端口 / 高带宽"]
    ],
    metrics: [
      ["44 档内置", "与 catalog.json 同步的真实 CNY 档位"],
      ["4 种预设", "API / 电商 HTML / Playwright / AI 视频"],
      ["9折 / 8折", "支持按 1 / 3 / 6 个月周期自动折算"],
      ["0 秒出结果", "修改任意参数实时联动更新"]
    ],
    navLinks: [
      ["#tool", "交互式计算器"],
      ["#comparison", "常见页面体积参考"],
      ["#scenarios", "选型判别逻辑"],
      ["#code", "本地复算公式"],
      ["#faq", "常见问题"]
    ],
    toolWidget: "bandwidth-cost",
    extraScript: "/assets/proxy-tools.js",
    tableTitle: "不知道单页体积填多少？四类常见目标单次传输体积参考",
    tableIntro: "如果尚未对目标站点做采样，可以先参考以下行业常见均值填入计算器进行粗估：",
    tableHeaders: ["目标负载类型", "典型单次传输体积", "常规重试放大", "常见月规模", "优先关注产品"],
    tableRows: [
      ["公开 JSON / REST / GraphQL 接口", "15 – 60 KB", "+10% – +15%", "10GB – 300GB", { label: "隧道代理 / 隧道住宅", href: "/residential-proxy.html" }],
      ["标准 HTML 公开商品/新闻详情页", "80 – 250 KB", "+15% – +20%", "100GB – 5TB", { label: "隧道代理并发线程", href: "/scraping-rotating-proxy.html" }],
      ["Playwright / Selenium 渲染页（拦截 vs 全加载）", "650 KB – 2.5 MB", "+15% – +25%", "200GB – 10TB", { label: "不限量动态住宅", href: "/unlimited-residential-proxy.html" }],
      ["高清图片数据集（img2dataset）", "150 KB – 1.2 MB / 张", "+15% – +25%", "1TB – 50TB", { label: "高带宽代理 IP", href: "/ai-image-proxy.html" }],
      ["公开视频、音频与字幕（yt-dlp）", "20 MB – 500 MB / 条", "+20% – +30%", "10TB – 500TB", { label: "高带宽代理 IP", href: "/ai-video-proxy.html" }]
    ],
    tableNote: "更精准的方法是先申请 123Proxy 免费测试，用目标站点真实跑 20–50 个 URL 测量实际传输字节再填入计算器。",
    workloadsTitle: "如何解读计算器输出的推荐方案？",
    workloadsIntro: "计算器不仅算体积，还会结合你的“引擎类型 + 地区要求 + 吞吐规模”综合推荐：",
    workloads: [
      { index: "01", title: "精准 190+ 国小流量 → 隧道住宅按流量", text: "月实传低于 100GB 且必须精准指定国家码（+us/+jp/+gb）时，按实际传输流量购买隧道住宅代理最灵活、无闲置浪费。", meta: "低门槛起步：1GB ¥20 起", href: "/residential-proxy.html", linkLabel: "查看隧道住宅代理" },
      { index: "02", title: "高频大区 HTTP → 隧道并发线程", text: "日抓取数十万至数百万页面且仅需全球随机或欧美/美国/日韩大区时，隧道并发线程不限流量可把单位成本压到最低。", meta: "高频主力：5 并发 ¥270/月起", href: "/scraping-rotating-proxy.html", linkLabel: "查看隧道代理" },
      { index: "03", title: "浏览器集群或 10TB+ 媒体 → 端口 / 高带宽", text: "浏览器任务优先切不限量动态住宅端口（每端口不限并发流量）；月总传输超 5–10TB 的视频/图片/代码任务直接评估 10Gbps+ 高带宽。", meta: "AI 大吞吐：10Gbps+ 定制池", href: "/high-bandwidth-proxy.html", linkLabel: "查看高带宽代理 IP" }
    ],
    codeTitle: "用单行表达式在本地终端快速核对月流量与持续带宽",
    codeIntro: "计算器背后的核心数学公式完全透明，方便你在排期文档或成本评审表中直接引用：",
    codeLabel: "Python · 月传输量与 70% 利用率带宽核心公式",
    codeBadge: "Formula Reference",
    code: `# 输入：日请求数、单次平均 KB、重试放大比例、有效链路利用率
daily_requests = 500_000
avg_kb = 120
retry_ratio = 0.20
utilization = 0.70

monthly_gb = (daily_requests * avg_kb * 30 * (1 + retry_ratio)) / (1024 * 1024)
sustained_mbps = (monthly_gb * 8 * 1024) / (30 * 86400 * utilization)
print(f"月实际传输 ≈ {monthly_gb:,.1f} GB ({monthly_gb/1024:.2f} TB) | 建议持续带宽 ≈ {sustained_mbps:.1f} Mbps")`,
    codeNotes: [
      "若任务只在每天特定 6–8 小时高峰窗口执行，请将测算出的持续 Mbps 乘以 3–4 倍评估峰值带宽",
      "配合 /tools/concurrency-port-calculator/ 可进一步核对并发线程数与端口数",
      "需要多人评审成本模型时，可直接点击“复制测算报告”粘贴进飞书/企微文档"
    ],
    codeCtaHref: "/benchmarks/cost-per-tb-2027/",
    codeCtaLabel: "阅读 2027 每 TB 代理成本完整基准报告",
    faqIntro: "关于带宽计算假设、峰值换算与多月折扣的常见问题。",
    faqs: [
      ["为什么计算出来的“隧道住宅按流量”和“推荐不限流量”价差那么大？", "当你的日抓取量很大且不需要单一冷门国家定向时，按 GB 计费会随流量线性膨胀；而隧道代理按并发线程或高带宽代理按吞吐能力计费，不按累计 GB 收费，因此大流量场景价差显著。"],
      ["计算器里 70% 链路利用率是什么意思？", "实际网络传输受 TCP 慢启动、TLS 握手、目标源站限速与重试间歇影响，很难长时间跑满 100% 标称带宽，工程上通常按 70% 有效利用率预留合理余量。"],
      ["3 个月和 6 个月折扣适用于所有产品吗？", "是的。隧道代理、隧道住宅、不限量动态住宅与两类长效静态均支持 3 个月 9 折、6 个月 8 折（隧道住宅与两类静态还支持 12 个月 8 折）。"],
      ["计算器是否考虑了 HTTP Gzip/Brotli 压缩？", "你在“单次平均传输体积（KB）”中应填写网络层实际传输字节（含 HTTP 响应头与压缩后的正文）；若按解压后的 HTML 字符长度估算，实际代理流量通常会更低一些。"]
    ],
    relatedTitle: "继续使用其他免费在线工程工具",
    relatedIntro: "完成带宽测算后，接着换算并发线程数或一键生成接入代码。",
    ctaTitle: "需要基于这份测算结果申请动态免费测试或高带宽 PoC？",
    ctaText: "点击“复制测算报告”发给 123Proxy 技术方案专家，快速确认最匹配的产品与实测方案。"
  },

  toolConcurrencyPort: {
    key: "tool-concurrency-port",
    kind: "tool",
    output: "tools/concurrency-port-calculator/index.html",
    route: "/tools/concurrency-port-calculator/",
    breadcrumbParent: { name: "在线工具箱", href: "/tools/" },
    name: "并发线程与不限量端口换算器",
    serviceType: "Little's Law 爬虫并发线程、QPS 与不限量住宅端口在线换算工具",
    title: "并发线程、QPS 与不限量住宅端口换算器（Little's Law）| 123Proxy",
    keywords: "爬虫并发线程计算器,QPS换算并发数,Little Law代理并发,Playwright需要多少并发,不限量动态住宅端口计算",
    description: "免费在线并发线程与端口换算器：基于 Little's Law 输入目标 QPS、平均响应延迟与运行引擎（HTTP / Playwright），精确计算所需在途并发线程数，自动匹配 123Proxy 隧道并发与不限量动态住宅端口档位。",
    h1: "并发线程、QPS 与不限量住宅端口在线换算器",
    lead: "买少了并发线程频频报错、买多了又白花预算？根据排队论 Little's Law（并发数 = QPS × 平均响应秒数），输入你的目标吞吐、实测延迟与引擎类型，一键算出精准线程与端口档位。",
    primaryCta: { label: "立即开始换算", href: "#tool", external: false, icon: "gauge" },
    secondaryCta: { label: "阅读并发与性能工程指南", href: "/developers/guides/concurrency-qps-performance/", external: false, icon: "book-open" },
    points: [
      "严格基于 Little's Law 排队论公式",
      "自动计入浏览器单页 6–15× 并行子请求",
      "映射 123Proxy 5–500 并发与 5–500 端口档位",
      "内置峰值与重试安全冗余系数"
    ],
    panelTitle: "Little's Law 核心关系",
    panelBadge: "并发容量规划",
    heroFacts: [
      ["HTTP 直连公式", "并发线程 = QPS × (延迟ms ÷ 1000) × 冗余"],
      ["浏览器放大系数", "拦截后约 6× · 全资源加载约 15×"],
      ["隧道并发档位", "5 / 10 / 20 / 50 / 100 / 200 / 500 线程"],
      ["不限量端口档位", "5 / 15 / 25 / 50 / 100 / 200 / 500 端口"]
    ],
    metrics: [
      ["5–500 线程", "隧道代理按并发不限流量全档位"],
      ["5–500 端口", "不限量动态住宅每端口不限并发"],
      ["1.4×", "工程常态推荐峰值安全冗余"],
      ["0 秒换算", "同步给出人民币月费参考"]
    ],
    navLinks: [
      ["#tool", "交互式换算器"],
      ["#comparison", "QPS 与并发速查表"],
      ["#scenarios", "并发调优要点"],
      ["#code", "并发控制代码参考"],
      ["#faq", "常见问题"]
    ],
    toolWidget: "concurrency-port",
    extraScript: "/assets/proxy-tools.js",
    tableTitle: "常见 HTTP 爬虫 QPS 与 123Proxy 隧道并发档位速查表",
    tableIntro: "以常规 1.4× 峰值冗余、HTTP 直连代码爬虫为前提，不同响应延迟下对应推荐的 123Proxy 隧道并发档位：",
    tableHeaders: ["目标稳态 QPS", "平均响应 500ms 所需线程", "平均响应 1,500ms 所需线程", "平均响应 3,000ms 所需线程", "1,500ms 对应 123Proxy 档位（CNY）"],
    tableRows: [
      ["5 QPS（≈ 43 万/天）", "4 线程", "11 线程", "21 线程", "20 并发 · ¥1,080/月"],
      ["15 QPS（≈ 130 万/天）", "11 线程", "32 线程", "63 线程", "50 并发 · ¥2,700/月"],
      ["40 QPS（≈ 345 万/天）", "28 线程", "84 线程", "168 线程", "100 并发 · ¥4,950/月"],
      ["100 QPS（≈ 864 万/天）", "70 线程", "210 线程", "420 线程", "200–500 并发 · ¥9,000–¥22,500/月"],
      ["浏览器 5 页/秒（全加载）", "约 38–60 并发连接", "约 100–160 并发连接", "约 200+ 并发连接", "改选不限量动态住宅 15–25 端口 · ¥1,365–¥2,100/月"]
    ],
    tableNote: "可见响应延迟翻倍，所需在途并发线程就会同步翻倍；把爬虫部署在目标就近的海外云区域并启用连接池，能直接降低所需线程档位。",
    workloadsTitle: "提高单线程产出、少买并发档位的三个工程技巧",
    workloadsIntro: "在扩容并发之前，先检查以下三个最容易白白占用在途线程的隐患：",
    workloads: [
      { index: "01", title: "设置合理的 connect/read 超时，防止慢请求“占坑”", text: "不设超时或超时高达 120 秒时，少量挂起连接会把整个并发槽位堵死。建议设置 timeout=(10, 25)，快速释放无效占位。", meta: "排查参考：超时与重试指南", href: "/developers/guides/proxy-errors-retries/", linkLabel: "查看超时与重试指南" },
      { index: "02", title: "浏览器任务坚决不走按并发线程套餐", text: "一个 Playwright 页面同时拉取十几个静态子资源，会瞬间吃掉 10–20 个线程。浏览器负载直接上不限量动态住宅端口，单端口内不限并发。", meta: "数据支撑：Playwright vs HTTP 基准", href: "/benchmarks/playwright-vs-http-bandwidth-2027/", linkLabel: "查看浏览器基准报告" },
      { index: "03", title: "在爬虫框架层做显式并发限流（Semaphore）", text: "把 Scrapy `CONCURRENT_REQUESTS` 或 `asyncio.Semaphore` 设置为购买并发数的 85%–95%，避免客户端盲目堆压触发网关限流。", meta: "代码示例：Scrapy 代理完整案例", href: "/developers/examples/scrapy-proxy/", linkLabel: "查看 Scrapy 代理配置" }
    ],
    codeTitle: "Scrapy 精准对齐隧道并发线程的核心配置项",
    codeIntro: "在 `settings.py` 中直接将全局并发数与超时参数与购买的 123Proxy 隧道并发档位对齐：",
    codeLabel: "Python Scrapy · settings.py 并发与超时调优模板",
    codeBadge: "Scrapy Concurrency",
    code: `# 假设已购买 123Proxy 隧道代理 50 并发线程套餐（proxy.123proxy.cn:36923）
CONCURRENT_REQUESTS = 45            # 预留约 10% 缓冲，防止重定向/重试瞬时超限
CONCURRENT_REQUESTS_PER_DOMAIN = 16 # 保护单一目标域名，降低 429 频控概率
DOWNLOAD_TIMEOUT = 25               # 及时释放慢连接，提高有效 QPS
RETRY_TIMES = 2
RETRY_HTTP_CODES = [429, 500, 502, 503, 504]`,
    codeNotes: [
      "如需要持续监测运行中的并发占用率，可在 123Proxy 控制台实时查看线程使用曲线",
      "500 并发以上或大规模多模态媒体下载需求，建议直接评估 10Gbps+ 高带宽代理 IP",
      "同时需要评估带宽与月流量费用时，可联动使用 /tools/bandwidth-cost-calculator/"
    ],
    codeCtaHref: "/tools/bandwidth-cost-calculator/",
    codeCtaLabel: "继续使用代理带宽与 CNY 成本计算器",
    faqIntro: "澄清并发线程、QPS、连接池与不限量端口在工程计算上的常见误区。",
    faqs: [
      ["10 并发线程是不是等于每秒只能发 10 个请求（10 QPS）？", "不是。并发线程指的是“同一时刻正在传输或等待响应的在途请求数”。如果目标响应只需 0.5 秒，10 并发线程理论可达 20 QPS；如果目标响应要 2 秒，10 并发线程稳态约 5 QPS。"],
      ["不限量动态住宅的推荐端口数是怎么估算出来的？", "由于不限量动态住宅每个端口不限制并发数，端口数量主要取决于独立工作节点（Worker）数量与每 IP 频控阈值。工具会按单个端口承载合理并发与带宽上限给出 5–500 端口的保守起步档位。"],
      ["如果我的任务偶发峰值很高，平时很低，应该按峰值买并发吗？", "如果高峰期仅占全天 1–2 小时，可考虑用队列削峰填谷以买更低档并发；若全天大部分时间闲置且月流量不大，按流量购买隧道代理（60GB ¥432 起）或隧道住宅（1GB ¥20 起）反而更省钱。"],
      ["可以中途升级更高的并发线程档位吗？", "可以在控制台随时增购或升级套餐；上线前推荐先用 5 并发线程 4 小时免费测试实测真实响应时间（ms），再填入换算器一步选准档位。"]
    ],
    relatedTitle: "继续使用其他免费在线工程工具",
    relatedIntro: "规划完并发容量后，可一键生成标准代理代码或诊断联调报错。",
    ctaTitle: "想先用免费测试测出目标站点的真实平均延迟？",
    ctaText: "隧道代理提供 5 线程 4 小时免费测试，不限量动态住宅提供 5 端口 2 小时免费测试，实测后再精确选档。"
  },

  toolProxyAuthBuilder: {
    key: "tool-proxy-auth-builder",
    kind: "tool",
    output: "tools/proxy-auth-builder/index.html",
    route: "/tools/proxy-auth-builder/",
    breadcrumbParent: { name: "在线工具箱", href: "/tools/" },
    name: "代理鉴权 URL 与代码生成器",
    serviceType: "123Proxy 代理鉴权 URL、国家码、SESSION 与多语言代码在线生成工具",
    title: "123Proxy 代理鉴权 URL、国家码与 SESSION 在线生成器（6 语言代码）| 123Proxy",
    keywords: "代理URL生成器,住宅代理SESSION生成,代理账密URL编码,Playwright代理代码生成,123Proxy接入工具",
    description: "免费在线 123Proxy 代理鉴权与代码生成器：覆盖隧道代理、隧道住宅（自动小写国家码 +us/+gb 与 12 位 SESSION）、不限量动态住宅与长效静态直连，纯本地生成 cURL、Python、Playwright、Node.js、Go 与 yt-dlp 代码。",
    h1: "123Proxy 代理鉴权 URL、国家码与多语言代码生成器",
    lead: "接入代理最常见的 407 与定向失效，往往源于密码含特殊字符未 URL 编码、国家码写成大写或误把英国写成 `+uk`、或把静态分配链接直接填进了代理参数。本工具在本地浏览器自动按 123Proxy 规范组装完整 URL 与 6 语言代码。",
    primaryCta: { label: "立即生成代码", href: "#tool", external: false, icon: "terminal" },
    secondaryCta: { label: "查看 5 分钟快速开始", href: "/developers/getting-started/", external: false, icon: "rocket" },
    points: [
      "100% 本地浏览器生成，零凭据上传",
      "自动对密码中 @ : / # 等字符 URL 编码",
      "内置 12 位 SESSION 随机生成与校验",
      "覆盖全部 5 类标准产品与 6 种语言"
    ],
    panelTitle: "123Proxy 网关速查",
    panelBadge: "本地零上传",
    heroFacts: [
      ["隧道代理网关", "proxy.123proxy.cn:36923"],
      ["隧道住宅网关", "residential.123proxy.cn:33000"],
      ["不限量住宅网关", "unlimit.residential.123proxy.cn:10253"],
      ["长效静态接入", "先调分配链接取固定 IP，仅 HTTP 账密"]
    ],
    metrics: [
      ["5 类产品", "自动适配各产品协议与路由边界"],
      ["6 种语言", "cURL / Python / Playwright / Node / Go / yt-dlp"],
      ["0 网络请求", "所有凭据与代码仅存于本地页面"],
      ["一键复制", "防拼写错误直接粘贴验证"]
    ],
    navLinks: [
      ["#tool", "交互式生成器"],
      ["#comparison", "各产品用户名与协议规则"],
      ["#scenarios", "四个常见鉴权避坑"],
      ["#code", "环境变量安全注入"],
      ["#faq", "常见问题"]
    ],
    toolWidget: "proxy-auth",
    extraScript: "/assets/proxy-tools.js",
    tableTitle: "123Proxy 五类标准产品网关、协议与用户名格式规范",
    tableIntro: "生成器严格遵循以下官方产品接入边界，自动拦截不支持的协议或 SESSION 参数组合：",
    tableHeaders: ["产品名称", "固定网关 / 接入点", "支持协议", "国家码与 SESSION 规则", "官方接入手册"],
    tableRows: [
      ["隧道代理", "proxy.123proxy.cn:36923", "HTTP(S) / SOCKS5", "混合池自动轮换；纯住宅池账密支持 1–120m SESSION", { label: "查看手册", href: "/developers/products/scraping-rotating-proxy/" }],
      ["隧道住宅代理", "residential.123proxy.cn:33000", "HTTP(S) / SOCKS5", "末尾追加小写国家码（+us/+gb/+jp），SESSION 为 12 位字母数字 + 1–120m", { label: "查看手册", href: "/developers/products/residential-rotating-proxy/" }],
      ["不限量动态住宅", "unlimit.residential.123proxy.cn:10253", "HTTP(S) / SOCKS5", "地区按套餐统一设置，每端口固定 3–30m 轮转，不在用户名设 SESSION", { label: "查看手册", href: "/developers/products/unlimited-residential-proxy/" }],
      ["长效静态代理", "控制台分配链接返回的固定 IP:PORT", "仅 HTTP（不支持 SOCKS）", "周期内固定不轮换，无 SESSION，仅支持代理账密认证", { label: "查看手册", href: "/developers/products/static-datacenter-proxy/" }],
      ["长效静态住宅", "控制台分配链接返回的固定 IP:PORT", "仅 HTTP（不支持 SOCKS）", "周期内固定不轮换，无 SESSION，仅支持代理账密认证", { label: "查看手册", href: "/developers/products/static-residential-proxy/" }]
    ],
    tableNote: "提示：若控制台直接生成的用户名中已包含地区或 SESSION 后缀，请以控制台提取页生成的完整用户名为准，勿重复拼接。",
    workloadsTitle: "接入联调中最容易踩坑的三个格式问题",
    workloadsIntro: "以下三项占了首次联调失败工单的 70% 以上，用本工具可直接规避：",
    workloads: [
      { index: "01", title: "英国国家码必须用小写 +gb，而不是 +uk 或 +GB", text: "123Proxy 隧道住宅遵循 ISO 3166-1 小写两位国家码规范，英国为 +gb、美国为 +us、日本为 +jp、德国为 +de、新加坡为 +sg。", meta: "地区专题：英国代理 IP 方案", href: "/locations/uk-proxy/", linkLabel: "查看英国代理接入说明" },
      { index: "02", title: "用户名/密码含特殊字符时必须做 URL 编码", text: "当用户名含 + 号或密码含 @、:、# 等字符，直接拼进 http://user:pass@host 会导致 URL 解析错位触发 407，必须使用 urllib.parse.quote 或 encodeURIComponent。", meta: "报错排查：407 鉴权失败排查器", href: "/tools/proxy-error-diagnoser/", linkLabel: "打开错误码排查器" },
      { index: "03", title: "SOCKS5 请优先使用 socks5h:// 走远端 DNS 解析", text: "使用 socks5:// 会在本地做 DNS 解析，既可能泄露本地解析路径也可能在受限环境解析失败；改用 socks5h:// 可将域名解析交由代理端完成。", meta: "工程指南：SESSION 与路由", href: "/developers/guides/session-geo-rotation/", linkLabel: "查看路由与 SESSION 指南" }
    ],
    codeTitle: "生产环境最佳安全实践：始终通过环境变量 + URL 编码构造代理地址",
    codeIntro: "在本地用工具验证格式无误后，生产代码中切勿硬编码账密，请按如下方式动态编码拼装：",
    codeLabel: "Python · 安全环境变量读取与 URL 编码模板",
    codeBadge: "Credential Hygiene",
    code: `import os
from urllib.parse import quote
import requests

# 将控制台提取的完整用户名与密码写入环境变量，避免提交至 Git
user = quote(os.environ["PROXY_USER"], safe="")
password = quote(os.environ["PROXY_PASS"], safe="")
gateway = os.getenv("PROXY_GATEWAY", "residential.123proxy.cn:33000")

proxy_url = f"http://{user}:{password}@{gateway}"
resp = requests.get("https://httpbin.org/ip", proxies={"http": proxy_url, "https": proxy_url}, timeout=(10, 25))
resp.raise_for_status()
print(resp.json())`,
    codeNotes: [
      "Python `quote(..., safe='')` 会安全转义用户名中的 `+` 与密码中的所有保留字符，彻底杜绝拼接错误",
      "Playwright / Puppeteer 请将 server、username、password 分开字段传入，不要把账密硬塞进 server URL",
      "如果依然返回 407 或超时，请直接切换到 /tools/proxy-error-diagnoser/ 逐项排查"
    ],
    codeCtaHref: "/tools/proxy-error-diagnoser/",
    codeCtaLabel: "联调遇到报错？打开交互式错误码排查器",
    faqIntro: "回答代理用户名格式、白名单切换与 SESSION 刷新相关的常见问题。",
    faqs: [
      ["为什么我选了“长效静态代理”后，协议下拉框自动锁定为 HTTP？", "123Proxy 长效静态代理与长效静态住宅仅支持 HTTP 协议和分配的代理账密认证，不支持 SOCKS5 或 123Proxy 套餐 IP 白名单；工具会自动帮你规避不兼容配置。"],
      ["隧道住宅的 12 位 SESSION ID 什么时候需要更换？", "当你希望换一个新的出口 IP 时，只需把 12 位字母数字 SESSION ID 换成新的随机串即可；如果在同一任务分页流程中希望保持同一出口，则复用同一个 SESSION ID（最长保持 1–120 分钟）。"],
      ["使用套餐 IP 白名单认证时还需要传用户名和密码吗？", "隧道代理、隧道住宅与不限量动态住宅在绑定来源服务器公网 IP 白名单后，程序只需直连 HOST:PORT；其中隧道代理纯住宅池的 SESSION 仅支持账密认证（白名单不支持 SESSION），而隧道住宅白名单模式下的国家与 SESSION 由控制台保存为套餐路由。"],
      ["为什么我直接把静态代理的“分配链接”填进 proxies 参数会报错？", "分配链接是一个 HTTP API，调用后会返回每行一个 IP:PORT:USER:PASS 的文本列表，且每次调用都会消耗套餐可提数量。你需要先解析返回的 IP:PORT:USER:PASS，再填入代理参数直连。"]
    ],
    relatedTitle: "继续使用其他免费在线工程工具",
    relatedIntro: "生成代码后若遇到联调报错或需核对并发容量，可直接使用配套工具。",
    ctaTitle: "还没有代理账号？立即注册申请免费测试体验完整接入",
    ctaText: "隧道代理、隧道住宅与不限量动态住宅均提供免费测试额度，配合本工具 3 分钟跑通首个请求。"
  },

  toolProxyErrorDiagnoser: {
    key: "tool-proxy-error-diagnoser",
    kind: "tool",
    output: "tools/proxy-error-diagnoser/index.html",
    route: "/tools/proxy-error-diagnoser/",
    breadcrumbParent: { name: "在线工具箱", href: "/tools/" },
    name: "代理错误码交互式排查器",
    serviceType: "HTTP 407、403、429、502 与代理超时交互式排查诊断工具",
    title: "代理错误码（407 / 403 / 429 / 502 / 超时）交互式排查器 | 123Proxy",
    keywords: "代理407错误怎么解决,爬虫429重试排查,代理403拦截排查,SOCKS5连接超时排查,代理IP故障诊断工具",
    description: "免费在线代理错误排查器：覆盖 HTTP 407 鉴权失败、429 频控超并发、403 目标拦截、502/503 上游异常、TCP/TLS 超时、出口未轮换与静态白名单误区，即时输出根因清单与 cURL 隔离命令。",
    h1: "代理错误码（407 / 403 / 429 / 超时）交互式排查器",
    lead: "爬虫代理报错时，最忌盲目把整个框架重写一遍。选择你遇到的 HTTP 状态码或传输异常、当前 123Proxy 产品和部署网络环境，立即定位是“本地网络层 / 代理鉴权层 / 并发配额层 / 目标站点层”哪一层出了问题。",
    primaryCta: { label: "立即开始诊断", href: "#tool", external: false, icon: "wrench" },
    secondaryCta: { label: "查看实时服务状态页", href: "/status/", external: false, icon: "activity" },
    points: [
      "覆盖 7 类最高频代理报错与异常",
      "结合 4 类产品边界给出精准根因",
      "自动检测境内直连部署合规前提",
      "输出最小化 cURL 隔离复现命令"
    ],
    panelTitle: "四层隔离排查法",
    panelBadge: "交互排障工具",
    heroFacts: [
      ["第一层：网络环境", "先确认爬虫部署在海外环境与 /status/ 正常"],
      ["第二层：鉴权协议", "排查 407 编码、大小写国家码、静态仅 HTTP"],
      ["第三层：配额并发", "排查 429 并发线程打满、端口速率或套餐到期"],
      ["第四层：目标站点", "排查 403 请求头指纹、单 IP 频控或住宅池切换"]
    ],
    metrics: [
      ["7 大症状", "407 / 429 / 403 / 502 / 超时 / 轮换 / 静态"],
      ["30 秒隔离", "先用 httpbin.org/ip 区分网关与目标站"],
      ["99.99%", "可随时在 /status/ 核对网关运行状态"],
      ["7×24 支持", "复杂问题可带日志直联微信技术专家"]
    ],
    navLinks: [
      ["#tool", "交互式诊断器"],
      ["#comparison", "高频状态码速查矩阵"],
      ["#scenarios", "工程级重试纪律"],
      ["#code", "分类重试参考代码"],
      ["#faq", "常见问题"]
    ],
    toolWidget: "error-diagnoser",
    extraScript: "/assets/proxy-tools.js",
    tableTitle: "爬虫代理七大高频异常速查矩阵",
    tableIntro: "在联系技术支持前，先对照下表判断问题是否可重试以及最可能所在的故障层：",
    tableHeaders: ["异常现象 / 状态码", "主要故障层", "是否建议自动重试", "首要核查动作", "深入阅读"],
    tableRows: [
      ["HTTP 407 Proxy Authentication Required", "代理鉴权层", "否（先修凭据）", "核对账密 URL 编码、白名单生效（3–15m）或套餐状态", { label: "鉴权生成器", href: "/tools/proxy-auth-builder/" }],
      ["HTTP 429 Too Many Requests", "配额或源站频控层", "是（遵守 Retry-After）", "核对隧道并发线程是否打满或目标单 IP 限流", { label: "并发换算器", href: "/tools/concurrency-port-calculator/" }],
      ["HTTP 403 Forbidden", "目标站点风控层", "否（需换策略）", "检查目标是否拒机房 ASN（切住宅）或校验请求头/TLS 指纹", { label: "错误排查手册", href: "/developers/guides/proxy-errors-retries/" }],
      ["HTTP 502 / 503 / 504", "上游节点或目标源站层", "是（有界指数退避）", "重试 2–3 次自动切换新出口；查看 /status/ 确认网关健康", { label: "实时服务状态", href: "/status/" }],
      ["Connect / TLS / Read Timeout", "传输网络层", "是（设明确超时后重试）", "确认程序在海外环境运行、拆分 connect/read 超时", { label: "快速开始指南", href: "/developers/getting-started/" }],
      ["出口 IP 未轮换或 SESSION 提前变", "连接池 / 参数层", "无需重试", "关闭 HTTP Keep-Alive 复用或核对 12 位 SESSION ID 写法", { label: "SESSION 指南", href: "/developers/guides/session-geo-rotation/" }],
      ["长效静态白名单无效 / 分配链接报错", "产品边界误用", "否（改接入方式）", "静态仅支持 HTTP 账密直连返回的 IP，不可直接当网关或设白名单", { label: "静态接入手册", href: "/developers/products/static-datacenter-proxy/" }]
    ],
    tableNote: "如果 httpbin.org/ip 返回正常而仅某个特定海外目标站返回 403/429，说明代理链路健康，应聚焦目标站点访问频率、出口类型（机房 vs 住宅）与客户端指纹优化。",
    workloadsTitle: "生产级爬虫必须遵守的三条重试与熔断纪律",
    workloadsIntro: "盲目无限 while True 重试不仅修不好 407/403，还会迅速耗尽按流量套餐或触发更高强度风控：",
    workloads: [
      { index: "01", title: "只重试瞬时可恢复错误，立即终止 401/403/404/407", text: "对 429、500、502、503、504 与单次网络超时执行最多 3–5 次带抖动的指数退避；对 407 鉴权失败与 404 不存在立即失败告警。", meta: "合规参考：合规使用与工程准则", href: "/compliance/", linkLabel: "查看合规限速指南" },
      { index: "02", title: "先用最小 cURL 测 httpbin.org/ip 做二分隔离", text: "二分法 30 秒即可定性：若 httpbin.org/ip 报错，查网络环境、网关与凭据；若 httpbin 正常而目标站异常，查出口池类型与请求构造。", meta: "在线调试：鉴权 URL 生成器", href: "/tools/proxy-auth-builder/", linkLabel: "生成标准 cURL 命令" },
      { index: "03", title: "为重试请求记录结构化日志便于快速定位", text: "记录时间戳（UTC）、状态码、耗时、所用网关及脱敏后的用户名后缀（国家码/SESSION），联系技术专家时附带日志可大幅缩短定位时间。", meta: "人工支持：联系技术专家", href: "/contact.html#solutions", linkLabel: "联系微信技术专家" }
    ],
    codeTitle: "生产级分类重试模板：区分 407 / 403 / 429 / 5xx 与超时",
    codeIntro: "将以下最小重试器封装进你的 HTTP 客户端，避免无效流量放大：",
    codeLabel: "Python requests · 分层错误识别与指数退避",
    codeBadge: "Resilient Retry Pattern",
    code: `import random
import time
import requests

def smart_get(url: str, proxy_url: str, max_retries: int = 3) -> requests.Response:
    proxies = {"http": proxy_url, "https": proxy_url}
    for attempt in range(max_retries):
        try:
            r = requests.get(url, proxies=proxies, timeout=(10, 25))
            if r.status_code == 407:
                raise RuntimeError("407 代理鉴权失败：请立即检查账密编码、白名单或套餐有效期，勿盲目重试")
            if r.status_code in (401, 403, 404):
                r.raise_for_status()
            if r.status_code == 429:
                wait = min(int(r.headers.get("Retry-After", 2 ** (attempt + 1))), 30)
                time.sleep(wait + random.uniform(0.2, 0.8))
                continue
            if r.status_code >= 500:
                time.sleep((2 ** attempt) + random.uniform(0.2, 0.8))
                continue
            return r
        except (requests.ConnectTimeout, requests.ReadTimeout, requests.ProxyError):
            if attempt == max_retries - 1:
                raise
            time.sleep((2 ** attempt) + random.uniform(0.2, 0.8))
    raise RuntimeError(f"重试 {max_retries} 次后仍失败: {url}")`,
    codeNotes: [
      "如需彻底规避本地 Keep-Alive 连接复用导致“看似没换 IP”，可在单次验证请求加上 headers={'Connection': 'close'}",
      "批量排查大面积超时前，请先访问 /status/ 核对当前网关与区域节点实时状态",
      "遇到持续性疑难站点拦截，可联系技术方案专家评估纯住宅池或定制代理池"
    ],
    codeCtaHref: "/developers/guides/proxy-errors-retries/",
    codeCtaLabel: "阅读完整 407/403/429 与超时排查指南",
    faqIntro: "汇总联调与生产排障中最高频的代理故障问答。",
    faqs: [
      ["为什么在控制台刚加了白名单 IP，马上请求还是报 407？", "隧道住宅代理等动态产品的白名单同步通常需要约 3–15 分钟生效，请等待同步完成后再测；同时核对出口公网 IP 是否与服务器真实发包 IP 一致（NAT/双网卡环境下常有差异）。"],
      ["为什么每次请求 httpbin.org/ip 返回的都是同一个 IP，没有自动轮换？", "常见原因有三个：① 客户端复用了同一个 HTTP Keep-Alive TCP 长连接（改用短连接或关闭复用即可）；② 用户名里带了固定的 SESSION ID；③ 使用的是不限量动态住宅（3–30 分钟固定轮转）或长效静态代理（整个周期固定不轮换）。"],
      ["国内本地电脑直接连 123Proxy 网关报连接超时正常吗？", "正常。123Proxy 仅提供海外代理 IP 基础设施，不支持 VPN 或翻墙，爬虫程序与测试环境须部署在海外云服务器或海外网络环境中。"],
      ["如果排查完仍然异常，联系技术支持需要准备哪些信息？", "请准备好：使用的产品类型、对应网关、脱敏后的报错状态码与发生时间（UTC）、最小 cURL 复现结果（httpbin.org/ip 与目标公开 URL 对照），通过 /contact.html#solutions 联系技术专家即可快速定位。"]
    ],
    relatedTitle: "继续使用其他免费在线工程工具",
    relatedIntro: "配合鉴权生成器与并发换算器，彻底排除配置与容量隐患。",
    ctaTitle: "复杂目标站点报错仍未解决？直接联系 123Proxy 技术方案专家",
    ctaText: "附带你的 cURL 诊断结果与目标公开场景，获取一对一代理池调优与定制方案建议。"
  }
};

export const toolOrder = [
  "toolsHub",
  "toolBandwidthCost",
  "toolConcurrencyPort",
  "toolProxyAuthBuilder",
  "toolProxyErrorDiagnoser"
];

export const toolLinks = [
  { href: "/tools/", title: "免费代理工程工具箱", desc: "5 款免登录纯本地工具：成本测算、并发换算、鉴权生成与错误排查" },
  { href: "/tools/bandwidth-cost-calculator/", title: "代理带宽与 CNY 成本计算器", desc: "输入日抓取量自动对比按流量住宅与不限流量方案月费" },
  { href: "/tools/concurrency-port-calculator/", title: "并发线程与端口换算器", desc: "基于 Little's Law 精确换算 QPS、隧道线程与不限量住宅端口" },
  { href: "/tools/proxy-auth-builder/", title: "代理鉴权 URL 与代码生成器", desc: "自动规范小写国家码、12 位 SESSION 与 6 语言可运行代码" },
  { href: "/tools/proxy-error-diagnoser/", title: "代理错误码交互式排查器", desc: "407/403/429/502/超时分层诊断清单与 cURL 隔离验证命令" }
];
