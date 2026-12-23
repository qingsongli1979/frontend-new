(function () {
  "use strict";

  const root = document.getElementById("videoBandwidthCalc");
  if (!root) return;

  const volumeInput = document.getElementById("calcVolumeTb");
  const daysInput = document.getElementById("calcDays");
  const retrySelect = document.getElementById("calcRetry");
  const utilSelect = document.getElementById("calcUtil");
  const presetButtons = root.querySelectorAll("[data-preset-tb]");

  const outEffectiveTb = document.getElementById("calcEffectiveTb");
  const outBandwidth = document.getElementById("calcBandwidth");
  const outDailyTb = document.getElementById("calcDailyTb");
  const outTrafficCost = document.getElementById("calcTrafficCost");
  const outRecommendation = document.getElementById("calcRecommendation");
  const outRecommendationNote = document.getElementById("calcRecommendationNote");
  const outPrimaryAction = document.getElementById("calcPrimaryAction");
  const copyButton = document.getElementById("calcCopySummary");
  const copyFeedback = document.getElementById("calcCopyFeedback");

  const moneyFmt = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 });

  function clampNumber(value, min, max, fallback) {
    if (value === null || value === undefined || String(value).trim() === "") return fallback;
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.min(max, Math.max(min, parsed));
  }

  function formatBandwidth(gbps) {
    if (gbps >= 1) return `${gbps.toFixed(2)} Gbps`;
    return `${Math.max(1, Math.round(gbps * 1000))} Mbps`;
  }

  function currentSummaryText(state) {
    return [
      `目标公开视频下载量：${state.volumeTb} TB`,
      `期望完成周期：${state.days} 天`,
      `预估重试放大：+${Math.round(state.retryRate * 100)}%（有效链路利用率 ${Math.round(state.utilization * 100)}%）`,
      `预计实际代理传输量：${state.effectiveTb.toFixed(1)} TB（日均 ${state.dailyTb.toFixed(2)} TB）`,
      `建议持续聚合带宽：${formatBandwidth(state.requiredGbps)}`,
      `按 ¥3/GB 流量估算参考：¥${moneyFmt.format(state.trafficCostCny)}`,
      `推荐方案：${state.planTitle}`
    ].join("\n");
  }

  let lastState = null;

  function update() {
    const volumeTb = clampNumber(volumeInput.value, 0.1, 10000, 50);
    const days = clampNumber(daysInput.value, 1, 365, 30);
    const retryRate = clampNumber(retrySelect.value, 0, 1, 0.2);
    const utilization = clampNumber(utilSelect.value, 0.3, 0.95, 0.7);

    const effectiveTb = volumeTb * (1 + retryRate);
    const effectiveGb = effectiveTb * 1024;
    const dailyTb = effectiveTb / days;
    // 1 TB = 1024 GB, 1 Byte = 8 bits -> Gbps = (effectiveGb * 8) / (days * 86400 * utilization)
    const requiredGbps = (effectiveGb * 8) / (days * 86400 * utilization);
    const trafficCostCny = effectiveGb * 3;

    let planTitle = "高带宽代理 IP（10Gbps+ 不限流量定制池）";
    let planNote = "预计传输量已进入 TB 级高吞吐区间，按 GB 计费会随重传线性放大；建议采用不限流量高带宽代理，按目标站点做 PoC 并锁定固定周期成本。";
    let actionLabel = "联系架构师评估高带宽 PoC";
    let actionHref = "/contact.html#solutions";

    if (effectiveTb < 0.5 && requiredGbps < 0.02) {
      planTitle = "隧道住宅代理（按流量 ¥3/GB 起）或隧道代理";
      planNote = "当前总传输量低于 500GB 且并发压力温和，可先申请动态代理免费测试，按实际流量或 5–20 线程隧道方案灵活启动。";
      actionLabel = "查看标准代理实时价格";
      actionHref = "/pricing.html?product=residential";
    } else if (effectiveTb < 5 && requiredGbps < 0.15) {
      planTitle = "隧道代理并发线程（不限流量）或不限量动态住宅端口";
      planNote = "中等视频与页面并发任务可优先对比不限流量并发线程（¥270/月起）或不限量住宅端口（¥600/月起）；如后续扩容到 10TB+ 可平滑升级高带宽项目。";
      actionLabel = "对比不限流量标准套餐";
      actionHref = "/pricing.html?product=tunnel";
    } else if (requiredGbps >= 10) {
      planTitle = "企业多节点高带宽集群（10Gbps+ 聚合定制）";
      planNote = "单周期持续带宽需求已超过 10Gbps，建议拆分多工作节点、独立对象存储队列，并与 123Proxy 企业项目团队联合规划专属定制代理池与多链路容量。";
      actionLabel = "预约企业高带宽架构评估";
      actionHref = "/contact.html#solutions";
    }

    outEffectiveTb.textContent = `${effectiveTb.toFixed(1)} TB（约 ${moneyFmt.format(effectiveGb)} GB）`;
    outBandwidth.textContent = formatBandwidth(requiredGbps);
    outDailyTb.textContent = `${dailyTb.toFixed(2)} TB / 天`;
    outTrafficCost.textContent = `¥${moneyFmt.format(trafficCostCny)}`;
    outRecommendation.textContent = planTitle;
    outRecommendationNote.textContent = planNote;
    outPrimaryAction.textContent = actionLabel;
    outPrimaryAction.setAttribute("href", actionHref);

    presetButtons.forEach((btn) => {
      const isActive = Number(btn.dataset.presetTb) === volumeTb;
      btn.classList.toggle("is-active", isActive);
    });

    lastState = {
      volumeTb,
      days,
      retryRate,
      utilization,
      effectiveTb,
      dailyTb,
      requiredGbps,
      trafficCostCny,
      planTitle
    };
  }

  [volumeInput, daysInput, retrySelect, utilSelect].forEach((el) => {
    el.addEventListener("input", update);
    el.addEventListener("change", update);
  });

  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      volumeInput.value = btn.dataset.presetTb;
      update();
    });
  });

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      if (!lastState) return;
      const text = currentSummaryText(lastState);
      try {
        await navigator.clipboard.writeText(text);
        copyFeedback.textContent = "测算摘要已复制，可直接粘贴发送给技术方案专家。";
      } catch {
        copyFeedback.textContent = "复制失败，请手动记录右侧带宽与传输量结果。";
      }
      window.setTimeout(() => {
        copyFeedback.textContent = "";
      }, 3000);
    });
  }

  update();
})();
