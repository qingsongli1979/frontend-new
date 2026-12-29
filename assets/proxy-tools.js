(function () {
  "use strict";

  const moneyFmt = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 });
  const intFmt = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 });

  const RESIDENTIAL_TIERS = [
    { cap: 1, price: 20 },
    { cap: 10, price: 150 },
    { cap: 30, price: 360 },
    { cap: 50, price: 500 },
    { cap: 100, price: 800 },
    { cap: 500, price: 3000 },
    { cap: 1000, price: 5000 },
    { cap: 3000, price: 12000 },
    { cap: 10000, price: 30000 }
  ];

  const TUNNEL_THREAD_TIERS = [
    { cap: 5, price: 270 },
    { cap: 10, price: 540 },
    { cap: 20, price: 1080 },
    { cap: 50, price: 2700 },
    { cap: 100, price: 4950 },
    { cap: 200, price: 9000 },
    { cap: 500, price: 22500 }
  ];

  const UNLIMITED_PORT_TIERS = [
    { cap: 5, price: 600 },
    { cap: 15, price: 1365 },
    { cap: 25, price: 2100 },
    { cap: 50, price: 3800 },
    { cap: 100, price: 7000 },
    { cap: 200, price: 12000 },
    { cap: 500, price: 18000 }
  ];

  function clampNumber(value, min, max, fallback) {
    if (value === null || value === undefined || String(value).trim() === "") return fallback;
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.min(max, Math.max(min, parsed));
  }

  function matchTier(tiers, needed) {
    for (const tier of tiers) {
      if (needed <= tier.cap) return tier;
    }
    return null;
  }

  function periodFactor(months) {
    if (months === 3) return 0.9;
    if (months >= 6) return 0.8;
    return 1.0;
  }

  function formatBandwidth(mbps) {
    if (mbps >= 1000) return `${(mbps / 1000).toFixed(2)} Gbps`;
    if (mbps >= 10) return `${Math.round(mbps)} Mbps`;
    return `${Math.max(0.1, mbps).toFixed(1)} Mbps`;
  }

  function copyWithFeedback(text, feedbackEl, okMsg) {
    if (!navigator.clipboard) {
      if (feedbackEl) feedbackEl.textContent = "当前环境不支持一键复制，请手动选择复制。";
      return;
    }
    navigator.clipboard.writeText(text).then(
      () => {
        if (feedbackEl) {
          feedbackEl.textContent = okMsg;
          window.setTimeout(() => { feedbackEl.textContent = ""; }, 3000);
        }
      },
      () => {
        if (feedbackEl) feedbackEl.textContent = "复制失败，请手动复制上方结果。";
      }
    );
  }

  // =========================================================================
  // 1. Bandwidth & CNY Cost Calculator
  // =========================================================================
  function initBandwidthCostTool() {
    const root = document.getElementById("bandwidthCostTool");
    if (!root) return;

    const dailyInput = document.getElementById("bwDailyRequests");
    const payloadInput = document.getElementById("bwPayloadKb");
    const engineSelect = document.getElementById("bwEngine");
    const retrySelect = document.getElementById("bwRetry");
    const periodSelect = document.getElementById("bwPeriod");
    const presets = root.querySelectorAll("[data-bw-preset]");

    const outMonthly = document.getElementById("bwOutMonthly");
    const outMbps = document.getElementById("bwOutMbps");
    const outResCost = document.getElementById("bwOutResCost");
    const outUnlimitedCost = document.getElementById("bwOutUnlimitedCost");
    const outRecTitle = document.getElementById("bwOutRecTitle");
    const outRecNote = document.getElementById("bwOutRecNote");
    const outAction = document.getElementById("bwOutAction");
    const copyBtn = document.getElementById("bwCopyBtn");
    const copyFeedback = document.getElementById("bwCopyFeedback");

    const PRESETS = {
      "light-api": { daily: 50000, kb: 35, engine: "http-geo", retry: "0.1" },
      "ecommerce-http": { daily: 500000, kb: 120, engine: "http-broad", retry: "0.2" },
      "playwright": { daily: 50000, kb: 1200, engine: "browser", retry: "0.2" },
      "ai-video": { daily: 100000, kb: 20480, engine: "media", retry: "0.2" }
    };

    let summaryText = "";

    function update() {
      const daily = clampNumber(dailyInput.value, 100, 500000000, 500000);
      const kb = clampNumber(payloadInput.value, 1, 5000000, 120);
      const engine = engineSelect.value;
      const retry = clampNumber(retrySelect.value, 0, 1, 0.2);
      const months = clampNumber(periodSelect.value, 1, 12, 1);
      const disc = periodFactor(months);

      const monthlyGb = (daily * kb * 30 * (1 + retry)) / (1024 * 1024);
      const monthlyTb = monthlyGb / 1024;
      const sustainedMbps = (monthlyGb * 8 * 1024) / (30 * 86400 * 0.7);
      const avgQps = (daily * (1 + retry)) / 86400;

      const matchedRes = matchTier(RESIDENTIAL_TIERS, monthlyGb);
      const resMonthlyCny = Math.round((matchedRes ? matchedRes.price : monthlyGb * 3) * disc);

      const estThreads = Math.max(5, Math.ceil(avgQps * 1.2 * 1.4));
      const matchedTunnel = matchTier(TUNNEL_THREAD_TIERS, estThreads);
      const estPorts = Math.max(5, Math.ceil(Math.max(sustainedMbps / 3, avgQps * 1.5)));
      const matchedPorts = matchTier(UNLIMITED_PORT_TIERS, estPorts);

      let unlimitedLabel = "项目制报价（10Gbps+ 高带宽）";
      let recTitle = "高带宽代理 IP（10Gbps+ 不限流量定制池）";
      let recNote = "预计月传输量已进入 TB 级高吞吐区间，按 GB 计费会随重传线性膨胀；建议评估 123Proxy 高带宽代理 IP 并先开展 PoC 实测。";
      let actionLabel = "联系架构师评估高带宽 PoC";
      let actionHref = "/contact.html#solutions";

      if (engine === "media" || monthlyTb >= 8 || sustainedMbps >= 80) {
        unlimitedLabel = "项目制报价（10Gbps+）";
      } else if (engine === "browser") {
        if (matchedPorts) {
          const portMonthly = Math.round(matchedPorts.price * disc);
          unlimitedLabel = `${matchedPorts.cap} 端口 · ¥${moneyFmt.format(portMonthly)}/月`;
          if (monthlyGb <= 30 && resMonthlyCny < portMonthly) {
            recTitle = `隧道住宅代理（${matchedRes.cap}GB 档 · 折合 ¥${moneyFmt.format(resMonthlyCny)}/月）`;
            recNote = "当前月浏览器页面量较小，建议在 Playwright 中拦截图片与字体后按流量起步；一旦月流量超 80GB 立即切不限量动态住宅端口。";
            actionLabel = "去价格页配置隧道住宅";
            actionHref = "/pricing.html?product=residential&tier=0#configurator";
          } else {
            recTitle = `不限量动态住宅（${matchedPorts.cap} 端口 · 折合 ¥${moneyFmt.format(portMonthly)}/月）`;
            recNote = "无头浏览器单页并行加载 10–20 个子资源，不限量动态住宅每端口不限并发、不按 GB 扣费，可显著压低长期浏览器集群成本。";
            actionLabel = "去价格页配置不限量住宅";
            actionHref = "/pricing.html?product=unlimited&tier=0#configurator";
          }
        }
      } else if (engine === "http-geo") {
        if (matchedPorts) {
          const portMonthly = Math.round(matchedPorts.price * disc);
          unlimitedLabel = `${matchedPorts.cap} 端口 · ¥${moneyFmt.format(portMonthly)}/月`;
          if (monthlyGb <= 150 || resMonthlyCny <= portMonthly) {
            const tierLabel = matchedRes ? `${matchedRes.cap}GB` : `${Math.ceil(monthlyGb)}GB`;
            recTitle = `隧道住宅代理（${tierLabel} · 折合 ¥${moneyFmt.format(resMonthlyCny)}/月）`;
            recNote = "任务要求精准指定 190+ 单一国家出口，隧道住宅代理支持 +us/+jp/+gb 等小写国家码与 1–120 分钟 SESSION，按实际流量计费最契合。";
            actionLabel = "去价格页配置隧道住宅";
            actionHref = "/pricing.html?product=residential&tier=0#configurator";
          } else {
            recTitle = `不限量动态住宅（${matchedPorts.cap} 端口 · 折合 ¥${moneyFmt.format(portMonthly)}/月）`;
            recNote = "单一目标国大流量持续爬取下，不限量动态住宅按套餐设地区且不按 GB 扣费，比按流量住宅大幅省钱（多国并跑建议混合路由）。";
            actionLabel = "去价格页配置不限量住宅";
            actionHref = "/pricing.html?product=unlimited&tier=0#configurator";
          }
        }
      } else if (matchedTunnel) {
        const tunnelMonthly = Math.round(matchedTunnel.price * disc);
        unlimitedLabel = `${matchedTunnel.cap} 并发 · ¥${moneyFmt.format(tunnelMonthly)}/月`;
        if (monthlyGb <= 25 && resMonthlyCny < tunnelMonthly) {
          recTitle = `隧道住宅代理（${matchedRes.cap}GB · 折合 ¥${moneyFmt.format(resMonthlyCny)}/月）`;
          recNote = "当前月流量仅数十 GB，按流量灵活起步成本更低；若日均请求量进一步攀升，随时切隧道按并发线程不限流量。";
          actionLabel = "去价格页配置隧道住宅";
          actionHref = "/pricing.html?product=residential&tier=0#configurator";
        } else {
          recTitle = `隧道代理（${matchedTunnel.cap} 并发线程 · 折合 ¥${moneyFmt.format(tunnelMonthly)}/月）`;
          recNote = "高频 HTTP 代码爬虫在默认全球随机或欧美/美国/日韩大区下，选隧道代理按并发线程不限累计流量，月度成本较按 GB 住宅大幅下降。";
          actionLabel = "去价格页配置隧道并发";
          actionHref = "/pricing.html?product=tunnel&billing=concurrency&tier=0#configurator";
        }
      }

      const monthlyStr = monthlyGb >= 1024
        ? `${intFmt.format(Math.round(monthlyGb))} GB（${monthlyTb.toFixed(2)} TB）`
        : `${monthlyGb.toFixed(1)} GB`;

      outMonthly.textContent = monthlyStr;
      outMbps.textContent = formatBandwidth(sustainedMbps);
      outResCost.textContent = `¥${moneyFmt.format(resMonthlyCny)} / 月`;
      outUnlimitedCost.textContent = unlimitedLabel;
      outRecTitle.textContent = recTitle;
      outRecNote.textContent = recNote;
      outAction.textContent = actionLabel;
      outAction.setAttribute("href", actionHref);

      summaryText = [
        "【123Proxy 代理带宽与 CNY 成本测算摘要】",
        `日均请求/页面：${intFmt.format(daily)} 次 | 单次体积：${kb} KB | 重试放大：+${Math.round(retry * 100)}%`,
        `预计月总传输：${monthlyStr} | 建议持续带宽（70% 利用率）：${formatBandwidth(sustainedMbps)}`,
        `按流量住宅月参考：¥${moneyFmt.format(resMonthlyCny)}/月（${months}个月周期折合）`,
        `不限流量参考：${unlimitedLabel}`,
        `推荐方案：${recTitle}`
      ].join("\n");
    }

    [dailyInput, payloadInput, engineSelect, retrySelect, periodSelect].forEach((el) => {
      const handleManual = () => {
        presets.forEach((b) => b.classList.remove("is-active"));
        update();
      };
      el.addEventListener("input", handleManual);
      el.addEventListener("change", handleManual);
    });

    presets.forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = PRESETS[btn.dataset.bwPreset];
        if (!p) return;
        dailyInput.value = p.daily;
        payloadInput.value = p.kb;
        engineSelect.value = p.engine;
        retrySelect.value = p.retry;
        presets.forEach((b) => b.classList.toggle("is-active", b === btn));
        update();
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyWithFeedback(summaryText, copyFeedback, "测算报告已复制，可直接发给技术方案专家评估。");
      });
    }

    update();
  }

  // =========================================================================
  // 2. Concurrency & Unlimited Port Calculator (Little's Law)
  // =========================================================================
  function initConcurrencyPortTool() {
    const root = document.getElementById("concurrencyPortTool");
    if (!root) return;

    const qpsInput = document.getElementById("cpTargetQps");
    const latencyInput = document.getElementById("cpLatencyMs");
    const modeSelect = document.getElementById("cpMode");
    const headroomSelect = document.getElementById("cpHeadroom");
    const presets = root.querySelectorAll("[data-cp-preset]");

    const outThreads = document.getElementById("cpOutThreads");
    const outDaily = document.getElementById("cpOutDaily");
    const outTunnelTier = document.getElementById("cpOutTunnelTier");
    const outPortTier = document.getElementById("cpOutPortTier");
    const outRecTitle = document.getElementById("cpOutRecTitle");
    const outRecNote = document.getElementById("cpOutRecNote");
    const outAction = document.getElementById("cpOutAction");
    const copyBtn = document.getElementById("cpCopyBtn");
    const copyFeedback = document.getElementById("cpCopyFeedback");

    const PRESETS = {
      "small-http": { qps: 10, ms: 900, mode: "http", headroom: "1.4" },
      "mid-scrapy": { qps: 40, ms: 1200, mode: "http", headroom: "1.4" },
      "playwright": { qps: 8, ms: 3500, mode: "browser-full", headroom: "1.4" },
      "large-crawl": { qps: 250, ms: 1100, mode: "http", headroom: "1.4" }
    };

    let summaryText = "";

    function update() {
      const qps = clampNumber(qpsInput.value, 0.1, 10000, 40);
      const latencyMs = clampNumber(latencyInput.value, 100, 60000, 1200);
      const mode = modeSelect.value;
      const headroom = clampNumber(headroomSelect.value, 1.0, 3.0, 1.4);

      const subReqMultiplier = mode === "browser-full" ? 15 : mode === "browser-opt" ? 6 : 1;
      const rawInFlight = qps * (latencyMs / 1000) * subReqMultiplier;
      const neededThreads = Math.max(1, Math.ceil(rawInFlight * headroom));
      const dailyRequests = Math.round(qps * 86400);

      const tunnelTier = matchTier(TUNNEL_THREAD_TIERS, neededThreads);
      // Estimate unlimited residential ports: ~1 port per 2-3 browser workers or ~8 HTTP QPS for safe per-IP rate
      const neededPorts = mode === "http"
        ? Math.max(5, Math.ceil((qps * headroom) / 4))
        : Math.max(5, Math.ceil((qps * (latencyMs / 1000) * headroom) / 2));
      const portTier = matchTier(UNLIMITED_PORT_TIERS, neededPorts);

      outThreads.textContent = `${intFmt.format(neededThreads)} 线程`;
      outDaily.textContent = `${intFmt.format(dailyRequests)} 次 / 天`;
      outTunnelTier.textContent = tunnelTier
        ? `${tunnelTier.cap} 并发 · ¥${moneyFmt.format(tunnelTier.price)}/月`
        : "超过 500 并发（建议评估高带宽定制）";
      outPortTier.textContent = portTier
        ? `${portTier.cap} 端口 · ¥${moneyFmt.format(portTier.price)}/月`
        : "超过 500 端口（建议企业多节点定制）";

      let recTitle = "";
      let recNote = "";
      let actionLabel = "去价格页配置推荐档位";
      let actionHref = "/pricing.html?product=tunnel&billing=concurrency&tier=0#configurator";

      if (mode !== "http") {
        if (portTier) {
          recTitle = `推荐：不限量动态住宅 ${portTier.cap} 端口（¥${moneyFmt.format(portTier.price)}/月）`;
          recNote = `浏览器模式单页并发放大约 ${subReqMultiplier}×，若走按线程计费需要 ${intFmt.format(neededThreads)} 并发；改用不限量动态住宅每端口不限并发与流量，性价比高得多。`;
          actionHref = "/pricing.html?product=unlimited&tier=0#configurator";
        } else {
          recTitle = "推荐：企业级不限量动态住宅 / 高带宽定制方案";
          recNote = "当前浏览器集群规模已超 500 端口标准档位，建议联系架构师规划多节点与定制代理池。";
          actionLabel = "联系架构师定制评估";
          actionHref = "/contact.html#solutions";
        }
      } else if (tunnelTier) {
        recTitle = `推荐：隧道代理 ${tunnelTier.cap} 并发线程（¥${moneyFmt.format(tunnelTier.price)}/月 · 不限流量）`;
        recNote = `在平均响应 ${latencyMs}ms 与 ${headroom}× 冗余下，${tunnelTier.cap} 并发线程可稳态承载约 ${qps} QPS，建议将客户端并发上限设在 ${Math.max(1, Math.floor(tunnelTier.cap * 0.9))} 左右。`;
        actionHref = "/pricing.html?product=tunnel&billing=concurrency&tier=0#configurator";
      } else {
        recTitle = "推荐：高带宽代理 IP（10Gbps+ 企业定制聚合方案）";
        recNote = `所需并发已达 ${intFmt.format(neededThreads)} 线程（超过 500 线程标准档），建议直接联系技术方案专家评估定制高带宽代理池与 PoC 测试。`;
        actionLabel = "联系架构师评估高带宽 PoC";
        actionHref = "/contact.html#solutions";
      }

      outRecTitle.textContent = recTitle;
      outRecNote.textContent = recNote;
      outAction.textContent = actionLabel;
      outAction.setAttribute("href", actionHref);

      summaryText = [
        "【123Proxy 并发线程与端口换算摘要】",
        `目标吞吐：${qps} QPS（约 ${intFmt.format(dailyRequests)} 次/天）| 平均延迟：${latencyMs}ms | 冗余：${headroom}×`,
        `估算在途并发：${intFmt.format(neededThreads)} 线程`,
        `匹配隧道并发：${outTunnelTier.textContent}`,
        `匹配不限量端口：${outPortTier.textContent}`,
        recTitle
      ].join("\n");
    }

    [qpsInput, latencyInput, modeSelect, headroomSelect].forEach((el) => {
      const handleManual = () => {
        presets.forEach((b) => b.classList.remove("is-active"));
        update();
      };
      el.addEventListener("input", handleManual);
      el.addEventListener("change", handleManual);
    });

    presets.forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = PRESETS[btn.dataset.cpPreset];
        if (!p) return;
        qpsInput.value = p.qps;
        latencyInput.value = p.ms;
        modeSelect.value = p.mode;
        headroomSelect.value = p.headroom;
        presets.forEach((b) => b.classList.toggle("is-active", b === btn));
        update();
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyWithFeedback(summaryText, copyFeedback, "换算摘要已复制，可直接用于容量评审或发送技术支持。");
      });
    }

    update();
  }

  // =========================================================================
  // 3. Proxy Auth URL, Country & SESSION Builder (100% Browser Local)
  // =========================================================================
  function initProxyAuthBuilderTool() {
    const root = document.getElementById("proxyAuthBuilderTool");
    if (!root) return;

    const productSelect = document.getElementById("authProduct");
    const protocolSelect = document.getElementById("authProtocol");
    const protocolHint = document.getElementById("authProtocolHint");
    const userInput = document.getElementById("authUser");
    const passInput = document.getElementById("authPass");
    const staticRow = document.getElementById("authStaticRow");
    const staticHostInput = document.getElementById("authStaticHost");
    const countryRow = document.getElementById("authCountryRow");
    const countrySelect = document.getElementById("authCountry");
    const sessionRow = document.getElementById("authSessionRow");
    const sessionMinInput = document.getElementById("authSessionMin");
    const sessionHint = document.getElementById("authSessionHint");
    const langSelect = document.getElementById("authLang");

    const outGateway = document.getElementById("authOutGateway");
    const outUsername = document.getElementById("authOutUsername");
    const outUrl = document.getElementById("authOutUrl");
    const outCodeLabel = document.getElementById("authOutCodeLabel");
    const outCode = document.getElementById("authOutCode");
    const copyCodeBtn = document.getElementById("authCopyCodeBtn");
    const regenSessionBtn = document.getElementById("authRegenSessionBtn");
    const copyFeedback = document.getElementById("authCopyFeedback");

    const GATEWAYS = {
      residential: "residential.123proxy.cn:33000",
      tunnel: "proxy.123proxy.cn:36923",
      unlimited: "unlimit.residential.123proxy.cn:10253"
    };

    const LANG_LABELS = {
      curl: "cURL 命令行验证",
      python: "Python requests",
      playwright: "Python Playwright",
      nodejs: "Node.js axios",
      go: "Go net/http",
      ytdlp: "yt-dlp 命令行"
    };

    let sessionId = "a8F3kP9xQ2mL";

    function generateSessionId() {
      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
      let result = "";
      for (let i = 0; i < 12; i += 1) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return result;
    }

    function buildSnippet(lang, protocol, gateway, fullUser, rawPass, proxyUrl) {
      if (lang === "curl") {
        return `curl -sS -x "${proxyUrl}" "https://httpbin.org/ip"`;
      }
      if (lang === "python") {
        return `import requests\n\nproxy_url = "${proxyUrl}"\nresp = requests.get(\n    "https://httpbin.org/ip",\n    proxies={"http": proxy_url, "https": proxy_url},\n    timeout=(10, 25),\n)\nresp.raise_for_status()\nprint(resp.json())`;
      }
      if (lang === "playwright") {
        const pwScheme = protocol === "socks5h" ? "socks5" : "http";
        const pwServer = JSON.stringify(`${pwScheme}://${gateway}`);
        const pwUser = JSON.stringify(fullUser);
        const pwPass = JSON.stringify(rawPass);
        return `from playwright.sync_api import sync_playwright\n\nwith sync_playwright() as p:\n    browser = p.chromium.launch(\n        headless=True,\n        proxy={\n            "server": ${pwServer},\n            "username": ${pwUser},\n            "password": ${pwPass},\n        },\n    )\n    page = browser.new_page()\n    page.goto("https://httpbin.org/ip", timeout=30000)\n    print(page.inner_text("body"))\n    browser.close()`;
      }
      if (lang === "nodejs") {
        if (protocol === "socks5h") {
          return `import axios from "axios";\nimport { SocksProxyAgent } from "socks-proxy-agent";\n\nconst agent = new SocksProxyAgent("${proxyUrl}");\nconst { data } = await axios.get("https://httpbin.org/ip", {\n  httpAgent: agent,\n  httpsAgent: agent,\n  timeout: 25000,\n});\nconsole.log(data);`;
        }
        return `import axios from "axios";\nimport { HttpsProxyAgent } from "https-proxy-agent";\n\nconst agent = new HttpsProxyAgent("${proxyUrl}");\nconst { data } = await axios.get("https://httpbin.org/ip", {\n  httpsAgent: agent,\n  proxy: false,\n  timeout: 25000,\n});\nconsole.log(data);`;
      }
      if (lang === "go") {
        return `package main\n\nimport (\n\t"fmt"\n\t"io"\n\t"net/http"\n\t"net/url"\n\t"time"\n)\n\nfunc main() {\n\tproxyURL, _ := url.Parse("${proxyUrl}")\n\tclient := &http.Client{\n\t\tTransport: &http.Transport{Proxy: http.ProxyURL(proxyURL)},\n\t\tTimeout:   25 * time.Second,\n\t}\n\tresp, err := client.Get("https://httpbin.org/ip")\n\tif err != nil { panic(err) }\n\tdefer resp.Body.Close()\n\tbody, _ := io.ReadAll(resp.Body)\n\tfmt.Println(string(body))\n}`;
      }
      return `yt-dlp --proxy "${proxyUrl}" --retries 8 --fragment-retries 20 --skip-download --print "%(id)s %(title)s" "https://target.example/public-video"`;
    }

    function update() {
      const product = productSelect.value;
      const isStatic = product === "static-dc" || product === "static-res";
      const isResidential = product === "residential";
      const isTunnel = product === "tunnel";

      if (isStatic) {
        protocolSelect.value = "http";
        protocolSelect.querySelector('option[value="socks5h"]').disabled = true;
        protocolHint.textContent = "长效静态代理与长效静态住宅仅支持 HTTP 协议与代理账密认证（不支持 SOCKS5）。";
      } else {
        protocolSelect.querySelector('option[value="socks5h"]').disabled = false;
        protocolHint.textContent = "动态三类产品均支持 HTTP(S) 与 SOCKS5（推荐使用 socks5h:// 走远端 DNS）。";
      }

      staticRow.style.display = isStatic ? "" : "none";
      countryRow.style.display = isResidential ? "" : "none";
      sessionRow.style.display = isResidential || isTunnel ? "" : "none";
      if (sessionHint) {
        sessionHint.textContent = isTunnel
          ? "仅隧道代理“纯住宅池”账密模式支持 1–120 分钟 SESSION（爬虫混合池与白名单模式不支持 SESSION）。"
          : "隧道住宅账密模式支持 1–120 分钟 SESSION（白名单模式下国家与 SESSION 由控制台保存为套餐路由）。";
      }

      const protocol = isStatic ? "http" : protocolSelect.value;
      const baseUser = (userInput.value || "your_proxy_user").trim();
      const rawPass = (passInput.value || "your_proxy_pass").trim();
      const gateway = isStatic
        ? (staticHostInput.value || "203.0.113.10:12345").trim()
        : GATEWAYS[product];

      let fullUser = baseUser;
      const sessMin = clampNumber(sessionMinInput.value, 0, 120, 0);
      if ((isResidential || isTunnel) && sessMin > 0) {
        fullUser += `-sess_${sessionId}_${Math.round(sessMin)}`;
      }
      if (isResidential && countrySelect.value) {
        fullUser += `+${countrySelect.value.toLowerCase()}`;
      }

      const encodedUser = encodeURIComponent(fullUser);
      const encodedPass = encodeURIComponent(rawPass);
      const proxyUrl = `${protocol}://${encodedUser}:${encodedPass}@${gateway}`;

      outGateway.textContent = gateway;
      outUsername.textContent = fullUser;
      outUrl.textContent = proxyUrl;
      outCodeLabel.textContent = LANG_LABELS[langSelect.value] || "代码示例";
      outCode.textContent = buildSnippet(langSelect.value, protocol, gateway, fullUser, rawPass, proxyUrl);
    }

    [productSelect, protocolSelect, userInput, passInput, staticHostInput, countrySelect, sessionMinInput, langSelect].forEach((el) => {
      el.addEventListener("input", update);
      el.addEventListener("change", update);
    });

    if (regenSessionBtn) {
      regenSessionBtn.addEventListener("click", () => {
        sessionId = generateSessionId();
        update();
        if (copyFeedback) {
          copyFeedback.textContent = `已生成新的 12 位 SESSION ID：${sessionId}`;
          window.setTimeout(() => { copyFeedback.textContent = ""; }, 2500);
        }
      });
    }

    if (copyCodeBtn) {
      copyCodeBtn.addEventListener("click", () => {
        copyWithFeedback(outCode.textContent, copyFeedback, "代码片段已复制，请以环境变量替换占位符后运行。");
      });
    }

    update();
  }

  // =========================================================================
  // 4. Interactive Proxy Error Diagnoser
  // =========================================================================
  function initProxyErrorDiagnoserTool() {
    const root = document.getElementById("proxyErrorDiagnoserTool");
    if (!root) return;

    const codeSelect = document.getElementById("errCode");
    const productSelect = document.getElementById("errProduct");
    const envSelect = document.getElementById("errEnv");
    const presets = root.querySelectorAll("[data-err-code]");

    const outBadge = document.getElementById("errOutBadge");
    const outTitle = document.getElementById("errOutTitle");
    const outSummary = document.getElementById("errOutSummary");
    const outChecklist = document.getElementById("errOutChecklist");
    const outCommand = document.getElementById("errOutCommand");
    const copyBtn = document.getElementById("errCopyBtn");
    const copyFeedback = document.getElementById("errCopyFeedback");

    const GATEWAY_BY_PRODUCT = {
      tunnel: "proxy.123proxy.cn:36923",
      residential: "residential.123proxy.cn:33000",
      unlimited: "unlimit.residential.123proxy.cn:10253",
      static: "YOUR_ALLOCATED_STATIC_IP:PORT"
    };

    const CASES = {
      "407": {
        badge: "鉴权与凭据层 · 勿盲目重试",
        title: "HTTP 407：代理鉴权未通过",
        summary: "网关已收到请求，但用户名、密码编码、白名单 IP 同步状态或套餐状态校验未通过。",
        checks: [
          "确认用户名中的 +us/+gb 等字符或密码中的 @ : / # 已做 URL 编码（可用在线鉴权生成器校验）",
          "若使用套餐 IP 白名单，确认同步已过 3–15 分钟且登记的是服务器真实出网公网 IP（隧道代理纯住宅池的 SESSION 仅支持账密认证；隧道住宅白名单的地区与 SESSION 由控制台保存为套餐路由）",
          "核对控制台对应套餐是否到期或剩余流量归零，并确认没有把静态产品错用成白名单模式"
        ]
      },
      "429": {
        badge: "并发配额层或目标源站限流 · 可有界退避重试",
        title: "HTTP 429：触发并发上限或目标站点频控",
        summary: "需要区分是 123Proxy 并发线程配额打满，还是目标海外网站对当前访问频率进行了限流。",
        checks: [
          "先用最小 cURL 测 httpbin.org/ip：若仍报 429 或超时，检查隧道代理在途并发线程是否超买（客户端设在购买线程的 85%–95%）",
          "若 httpbin 正常而仅目标站报 429，遵循响应头 Retry-After 并实施带抖动的指数退避",
          "若在用浏览器跑隧道并发线程，请尽快改用每端口不限并发的不限量动态住宅"
        ]
      },
      "403": {
        badge: "目标站点风控与出口身份层 · 切勿死循环重试",
        title: "HTTP 403：目标海外站点拒绝访问",
        summary: "代理链路通常本身健康，目标站点基于 IP 类型（机房 ASN）、地域限制、请求头或 TLS 指纹拒绝了此次请求。",
        checks: [
          "先用 cURL 测 httpbin.org/ip 确认代理本身返回 200 且出口国家符合目标要求",
          "若当前为机房 IP 或隧道混合池，切换至隧道纯住宅池、隧道住宅代理（指定目标国 +us/+jp/+gb）或长效静态住宅 ISP",
          "检查 User-Agent、Accept-Language 与 Cookie/Referer 完整性；强 JS 校验页面考虑 Playwright + 不限量端口"
        ]
      },
      "502": {
        badge: "上游出口节点或目标源站瞬时异常 · 可重试 2–3 次",
        title: "HTTP 502 / 503：出口节点瞬时抖动或上游不可达",
        summary: "动态住宅或跨海链路中偶发单个出口离线属于正常网络现象，客户端应做 2–3 次退避重试切换新出口。",
        checks: [
          "访问 https://www.123proxy.cn/status/ 确认对应网关及欧美亚链路当前全部运行正常",
          "在重试时更换 12 位 SESSION ID（若使用了粘性会话）或关闭 Keep-Alive 复用以分配新出口 IP",
          "检查目标网站本身是否正在限流、维护或拦截特定国家出口"
        ]
      },
      "timeout": {
        badge: "传输网络与部署环境层 · 分离连接/读取超时",
        title: "Connect / TLS / Read Timeout：链路连接或响应超时",
        summary: "可能是运行环境不在海外、网关端口被本地防火墙拦截，或目标站点大响应体导致读取超时。",
        checks: [
          "确认抓取程序部署在海外云服务器或海外网络环境（国内直连不属于受支持部署环境）",
          "核对网关域名与端口拼写：隧道 proxy.123proxy.cn:36923、住宅 residential.123proxy.cn:33000、不限量 unlimit.residential.123proxy.cn:10253",
          "拆分超时参数为 timeout=(10, 25)，并检查是否误把静态代理协议设成了 SOCKS5"
        ]
      },
      "sticky": {
        badge: "连接池复用与路由参数层 · 核对 SESSION 与轮转口径",
        title: "出口 IP 未按预期轮换，或粘性会话提前变化",
        summary: "HTTP Keep-Alive 复用和不同产品的轮转机制最容易让人误以为“代理没生效”。",
        checks: [
          "希望每次换 IP 却总看到同一 IP：检查是否复用了 requests.Session() 的 HTTP Keep-Alive 连接（加 Connection: close 验证）",
          "隧道住宅需保持同一 IP：确认在账密模式下使用了 12 位字母数字 SESSION ID（1–120m）且国家码为小写",
          "不限量动态住宅固定按 3–30 分钟轮转且不支持用户名 SESSION；长效静态整个套餐周期固定不轮换"
        ]
      },
      "static-wl": {
        badge: "长效静态产品专属边界 · 调整接入方式",
        title: "长效静态代理：分配链接误用或白名单模式误解",
        summary: "两类长效静态产品与动态网关接入逻辑不同，不支持 123Proxy 套餐 IP 白名单鉴权。",
        checks: [
          "分配链接是提取接口，不是代理地址！请先 GET 调用分配链接获取每行一个 IP:PORT:USER:PASS 后持久化保存并直连",
          "不要在循环中反复调用分配链接，每次调用会消耗套餐可提数量",
          "长效静态仅支持 HTTP 协议与分配的账密认证（不支持 SOCKS5）；可将分配到的独享固定 IP 登记到目标合作方的来源白名单"
        ]
      }
    };

    let copyText = "";

    function update() {
      const errKey = codeSelect.value;
      const product = productSelect.value;
      const env = envSelect.value;
      const info = CASES[errKey] || CASES["407"];
      const gateway = GATEWAY_BY_PRODUCT[product] || GATEWAY_BY_PRODUCT.tunnel;

      const checks = [...info.checks];
      let badge = info.badge;
      let summary = info.summary;

      if (env === "mainland") {
        badge = "优先阻断项 · 网络部署环境不合规";
        summary = "检测到你选择了“中国大陆本地网络/境内服务器”。123Proxy 仅提供海外代理 IP 基础设施，不支持 VPN 或翻墙，请先将测试与爬虫程序迁移至海外云服务器后再复测。";
        checks.unshift("首要动作：将爬虫或 cURL 测试移至美国、欧洲、日本或新加坡等海外云节点执行");
      }

      if (product === "static" && errKey !== "static-wl") {
        checks.push("长效静态特别提示：确认使用 HTTP（非 SOCKS5）及控制台分配链接返回的真实固定 IP:PORT 与账密直连");
      }

      outBadge.textContent = badge;
      outTitle.textContent = info.title;
      outSummary.textContent = summary;
      outChecklist.innerHTML = checks
        .map((item) => `<li><span>•</span><span>${item}</span></li>`)
        .join("");

      const cmd = product === "static"
        ? `# 1. 先检查直连分配到的固定静态代理（仅 HTTP 账密）\ncurl -v -m 20 -x "http://STATIC_USER:STATIC_PASS@${gateway}" "https://httpbin.org/ip"`
        : `# 1. 用最小 cURL 隔离验证网关连通性与出口 IP（关闭连接复用）\ncurl -sS -m 20 -H "Connection: close" -w "\\nHTTP=%{http_code} | total=%{time_total}s\\n" \\\n  -x "http://\${PROXY_USER}:\${PROXY_PASS}@${gateway}" \\\n  "https://httpbin.org/ip"`;

      outCommand.textContent = cmd;
      presets.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.errCode === errKey));

      copyText = [
        `【123Proxy 错误排查诊断：${info.title}】`,
        `产品：${productSelect.options[productSelect.selectedIndex].text}`,
        `结论：${summary}`,
        "排查清单：",
        ...checks.map((c, i) => `${i + 1}. ${c}`),
        "隔离验证命令：",
        cmd
      ].join("\n");
    }

    [codeSelect, productSelect, envSelect].forEach((el) => {
      el.addEventListener("change", update);
    });

    presets.forEach((btn) => {
      btn.addEventListener("click", () => {
        codeSelect.value = btn.dataset.errCode;
        update();
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyWithFeedback(copyText, copyFeedback, "诊断清单与隔离验证命令已复制。");
      });
    }

    update();
  }

  initBandwidthCostTool();
  initConcurrencyPortTool();
  initProxyAuthBuilderTool();
  initProxyErrorDiagnoserTool();
})();
