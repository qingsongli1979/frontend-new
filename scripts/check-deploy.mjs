import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function expect(condition, message) {
  if (!condition) throw new Error(message);
}

async function expectFile(file) {
  const fileStat = await stat(path.join(rootDir, file));
  expect(fileStat.isFile(), `${file}: expected a file`);
}

const requiredFiles = [
  "dist/www/index.html",
  "dist/www/pricing.html",
  "dist/www/agreement.html",
  "dist/www/contact.html",
  "dist/www/status/index.html",
  "dist/www/assets/contact.css",
  "dist/www/assets/contact-solutions-wechat.png",
  "dist/www/assets/contact-service-wecom.png",
  "dist/www/assets/status-page.css",
  "dist/www/assets/status-page.js",
  "dist/www/developers/index.html",
  "dist/www/developers/getting-started/index.html",
  "dist/www/developers/products/scraping-rotating-proxy/index.html",
  "dist/www/developers/products/residential-rotating-proxy/index.html",
  "dist/www/developers/products/unlimited-residential-proxy/index.html",
  "dist/www/developers/products/static-datacenter-proxy/index.html",
  "dist/www/developers/products/static-residential-proxy/index.html",
  "dist/www/developers/guides/concurrency-qps-performance/index.html",
  "dist/www/developers/guides/session-geo-rotation/index.html",
  "dist/www/developers/guides/proxy-errors-retries/index.html",
  "dist/www/developers/guides/proxy-product-selection/index.html",
  "dist/www/developers/examples/index.html",
  "dist/www/developers/examples/python-requests-proxy/index.html",
  "dist/www/developers/examples/scrapy-proxy/index.html",
  "dist/www/developers/examples/playwright-proxy/index.html",
  "dist/www/developers/examples/selenium-proxy/index.html",
  "dist/www/developers/examples/puppeteer-proxy/index.html",
  "dist/www/developers/examples/nodejs-axios-proxy/index.html",
  "dist/www/developers/examples/go-colly-proxy/index.html",
  "dist/www/developers/examples/java-jsoup-proxy/index.html",
  "dist/www/developers/examples/php-curl-proxy/index.html",
  "dist/www/developers/examples/yt-dlp-proxy/index.html",
  "dist/www/assets/developer-docs.css",
  "dist/www/assets/developer-docs.js",
  "dist/www/assets/seo-landing.css",
  "dist/www/assets/video-bandwidth-calc.js",
  "dist/www/assets/proxy-tools.js",
  "dist/www/assets/favicon.svg",
  "dist/www/locations/index.html",
  "dist/www/locations/us-proxy/index.html",
  "dist/www/locations/japan-proxy/index.html",
  "dist/www/locations/uk-proxy/index.html",
  "dist/www/locations/germany-proxy/index.html",
  "dist/www/locations/singapore-proxy/index.html",
  "dist/www/locations/europe-america-proxy/index.html",
  "dist/www/locations/hong-kong-proxy/index.html",
  "dist/www/locations/taiwan-proxy/index.html",
  "dist/www/locations/south-korea-proxy/index.html",
  "dist/www/locations/canada-proxy/index.html",
  "dist/www/locations/france-proxy/index.html",
  "dist/www/locations/australia-proxy/index.html",
  "dist/www/locations/netherlands-proxy/index.html",
  "dist/www/locations/italy-proxy/index.html",
  "dist/www/locations/spain-proxy/index.html",
  "dist/www/locations/brazil-proxy/index.html",
  "dist/www/locations/india-proxy/index.html",
  "dist/www/locations/vietnam-proxy/index.html",
  "dist/www/use-cases/index.html",
  "dist/www/use-cases/ecommerce-price-monitoring/index.html",
  "dist/www/use-cases/serp-seo-rank-tracking/index.html",
  "dist/www/use-cases/ad-verification-brand-protection/index.html",
  "dist/www/use-cases/travel-fare-aggregation/index.html",
  "dist/www/use-cases/ai-llm-training-data/index.html",
  "dist/www/use-cases/social-media-public-data/index.html",
  "dist/www/use-cases/financial-alternative-data/index.html",
  "dist/www/use-cases/cybersecurity-threat-intel/index.html",
  "dist/www/use-cases/browser-automation-qa/index.html",
  "dist/www/use-cases/academic-open-research/index.html",
  "dist/www/integrations/index.html",
  "dist/www/integrations/crawl4ai-proxy/index.html",
  "dist/www/integrations/firecrawl-proxy/index.html",
  "dist/www/integrations/langchain-llamaindex-rag/index.html",
  "dist/www/integrations/crawlee-apify-proxy/index.html",
  "dist/www/integrations/httpx-aiohttp-async/index.html",
  "dist/www/integrations/img2dataset-proxy/index.html",
  "dist/www/integrations/docker-kubernetes-crawler/index.html",
  "dist/www/integrations/curl-wget-aria2-proxy/index.html",
  "dist/www/integrations/fingerprint-browser-proxy/index.html",
  "dist/www/compare/index.html",
  "dist/www/compare/123proxy-vs-bright-data/index.html",
  "dist/www/compare/123proxy-vs-oxylabs/index.html",
  "dist/www/compare/123proxy-vs-decodo/index.html",
  "dist/www/compare/123proxy-vs-iproyal/index.html",
  "dist/www/compare/123proxy-vs-soax/index.html",
  "dist/www/compare/123proxy-vs-netnut/index.html",
  "dist/www/compare/123proxy-vs-webshare/index.html",
  "dist/www/compare/123proxy-vs-ipidea/index.html",
  "dist/www/compare/123proxy-vs-922proxy/index.html",
  "dist/www/compare/123proxy-vs-kuaidaili/index.html",
  "dist/www/compare/scraping-api-vs-proxy/index.html",
  "dist/www/compare/static-isp-vs-datacenter-vs-residential/index.html",
  "dist/www/compare/best-unlimited-proxy-2027/index.html",
  "dist/www/compare/unlimited-vs-traffic-proxy/index.html",
  "dist/www/compare/tunnel-vs-residential-vs-static/index.html",
  "dist/www/compare/video-download-proxy-cost/index.html",
  "dist/www/benchmarks/index.html",
  "dist/www/benchmarks/cost-per-tb-2027/index.html",
  "dist/www/benchmarks/playwright-vs-http-bandwidth-2027/index.html",
  "dist/www/benchmarks/scraping-api-vs-proxy-tco-2027/index.html",
  "dist/www/tools/index.html",
  "dist/www/tools/bandwidth-cost-calculator/index.html",
  "dist/www/tools/concurrency-port-calculator/index.html",
  "dist/www/tools/proxy-auth-builder/index.html",
  "dist/www/tools/proxy-error-diagnoser/index.html",
  "dist/www/about/index.html",
  "dist/www/compliance/index.html",
  "dist/www/robots.txt",
  "dist/www/sitemap.xml",
  "dist/www/llms.txt",
  "dist/www/llms-full.txt",
  "dist/www/catalog.json",
  "dist/console/login.html",
  "dist/console/register.html",
  "dist/console/forgot-password.html",
  "dist/console/aggrement.html",
  "dist/console/agency-login.html",
  "dist/console/agency-manager.html",
  "dist/console/assets/auth.css",
  "dist/console/assets/auth.js",
  "dist/console/assets/agency.css",
  "dist/console/assets/agency.js",
  "dist/console/assets/favicon.svg",
  "dist/console/assets/contact-service-wecom.png",
  "dist/console/app/index.html",
  "dist/console/app/console.css",
  "dist/console/app/console.js",
  "dist/console/app/date-time.js",
  "dist/console/app/package-classification.js",
  "dist/console/app/thread-usage.js",
  "dist/console/app/overview.js",
  "dist/console/app/products.js",
  "dist/console/app/resources.js",
  "dist/console/app/commerce.js",
  "dist/console/app/extractor.js",
  "dist/console/app/account.js",
  "dist/console/app/payment.js",
  "dist/console/app/vendor/qrcode.min.js",
  "dist/console/app/vendor/qrcode.LICENSE.txt",
  "dist/console/robots.txt",
  "dist/build-manifest.json",
  "Dockerfile",
  "Dockerfile.release",
  "build_web_cn.sh",
  "deploy/nginx/nginx.conf",
  "deploy/nginx/site.conf.template",
  "deploy/nginx/real-ip.conf.template",
  "deploy/nginx/api-cors.conf",
  "deploy/nginx/docker-entrypoint.d/15-prepare-123proxy.sh",
  "deploy/nginx/targets/cn/ip-rate-limit.conf",
  "deploy/nginx/targets/sz/ip-rate-limit.conf",
  "deploy/production/frontend-out.yml",
  "deploy/production/docker-compose.yml",
  "deploy/production/deploy.sh",
  "deploy/production/rollback.sh",
  "deploy/production/README.md",
  "deploy/certificates/validate-certificates.sh",
  "deploy/certificates/deploy-certificates.sh",
  "deploy/certificates/renew-certificates.sh",
  "deploy/certificates/certificates.env.example",
  "deploy/certificates/systemd/123proxy-certificates.service",
  "deploy/certificates/systemd/123proxy-certificates.timer",
  "deploy/certificates/README.md",
  "deploy/status-api-contract.md"
];

for (const file of requiredFiles) await expectFile(file);

for (const removedPath of ["index-lite.html", "index-refined.html", "pricing-refined.html", "en"]) {
  let removedPresent = true;
  try {
    await stat(path.join(rootDir, "dist", "www", removedPath));
  } catch {
    removedPresent = false;
  }
  expect(!removedPresent, `dist/www/${removedPath}: unpublished or retired path must not be deployed`);
}

const consoleLogin = await readFile(path.join(rootDir, "dist", "console", "login.html"), "utf8");
expect(consoleLogin.includes('assets/auth.js'), "dist/console/login.html: missing local auth script");
expect(consoleLogin.includes('data-auth-page="login"'), "dist/console/login.html: missing login marker");

const consoleScript = await readFile(path.join(rootDir, "dist", "console", "assets", "auth.js"), "utf8");
expect(
  consoleScript.includes('"/app/"'),
  "dist/console/assets/auth.js: login must redirect to the new console application"
);

const nginxTemplate = await readFile(path.join(rootDir, "deploy", "nginx", "site.conf.template"), "utf8");
const nginxConfig = await readFile(path.join(rootDir, "deploy", "nginx", "nginx.conf"), "utf8");
for (const required of [
  "server_name www.123proxy.cn",
  "server_name 123proxy.cn",
  "return 301 https://www.123proxy.cn$request_uri;",
  "location = /en/",
  "location ~ ^/en/(.+)$",
  "return 301 https://www.123proxy.cn/$1$is_args$args;",
  "location ~ ^/llms(?:-full)?\\.txt$",
  "types { }",
  'default_type "text/markdown; charset=utf-8";',
  "location = /catalog.json",
  'default_type "application/json; charset=utf-8";',
  "server_name console.123proxy.cn",
  "server_name api.flashdata.dev",
  "server_name data.flashdata.dev",
  "root /var/www/website",
  "root /var/www/console",
  "server_name _",
  "location = /healthz",
  "location ^~ /status-api/",
  "location = /ip/default/offers",
  "proxy_hide_header Access-Control-Allow-Origin",
  "STATUS_API_UPSTREAM",
  "location = /document/docs/intro/",
  "location ^~ /accsrv/",
  "location ^~ /ssosrv/",
  "location ^~ /app/",
  "location = /app/",
  "try_files /app/index.html =404",
  "/apiv1/managements/login-page",
  "/apiv1/console/orderDetail",
  "#payment-return?provider=alipay",
  "/apiv1/console/usercost",
  "#recharge-return?provider=alipay",
  "agencyconsole/agency-manager",
  "LEGACY_CONSOLE_UPSTREAM",
  "WEBSITE_LISTEN",
  "CONSOLE_LISTEN",
  "include /etc/nginx/tls/website.conf",
  "include /etc/nginx/tls/console.conf",
  "include /etc/nginx/target/ip-rate-limit.conf"
]) {
  expect(nginxTemplate.includes(required), `deploy/nginx/site.conf.template: missing ${required}`);
}
expect(
  nginxTemplate.includes("proxy_pass ${STATUS_API_UPSTREAM}/;"),
  "deploy/nginx/site.conf.template: status proxy must use a startup-expanded prefix mapping"
);
expect(
  !nginxTemplate.includes("set $status_api_upstream"),
  "deploy/nginx/site.conf.template: status proxy must not use runtime upstream indirection"
);
expect(
  (nginxTemplate.match(/include \/etc\/nginx\/api-cors\.conf;/g) || []).length === 5,
  "deploy/nginx/site.conf.template: all account, auth and IP API routes must use normalized CORS"
);
const certificateDirectives = nginxTemplate
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line.startsWith("ssl_certificate "));
const certificateKeyDirectives = nginxTemplate
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line.startsWith("ssl_certificate_key "));
expect(
  certificateDirectives.length === 2
    && certificateDirectives.every((line) => line === "ssl_certificate /etc/flashdata.dev.pem;"),
  "Nginx template must only reference the required Flashdata certificate"
);
expect(
  certificateKeyDirectives.length === 2
    && certificateKeyDirectives.every((line) => line === "ssl_certificate_key /etc/flashdata.dev.key;"),
  "Nginx template must only reference the required Flashdata certificate key"
);
expect(nginxConfig.includes("access_log /var/log/nginx/access.log main;"), "Nginx access log file is missing");
expect(nginxConfig.includes("error_log /var/log/nginx/error.log warn;"), "Nginx error log file is missing");
expect(!nginxConfig.includes("/dev/stderr"), "Nginx errors must not be written to stderr");
expect(
  nginxConfig.includes("map $http_cf_connecting_ip $real_client_ip"),
  "Nginx must define the Flashdata real-client IP mapping"
);

const corsConfig = await readFile(path.join(rootDir, "deploy", "nginx", "api-cors.conf"), "utf8");
for (const required of [
  "proxy_hide_header Access-Control-Allow-Origin",
  "add_header Access-Control-Allow-Origin $console_cors_origin always",
  "add_header Access-Control-Allow-Credentials $console_cors_credentials always",
  "Content-Disposition",
  "if ($request_method = OPTIONS)"
]) {
  expect(corsConfig.includes(required), `deploy/nginx/api-cors.conf: missing ${required}`);
}

const buildScript = await readFile(path.join(rootDir, "build_web_cn.sh"), "utf8");
expect(buildScript.includes("set -Eeuo pipefail"), "build_web_cn.sh: strict mode is required");
expect(buildScript.includes("--password-stdin"), "build_web_cn.sh: Docker login must use password-stdin");
expect(buildScript.includes("npm run build:deploy"), "build_web_cn.sh: release must run the full build and audit");
expect(buildScript.includes("Dockerfile.release"), "build_web_cn.sh: release image must use the prebuilt deploy package");
expect(buildScript.includes("123proxy/intelligroup-frontend"), "build_web_cn.sh: missing primary image repository");
expect(buildScript.includes("123proxy/intelligroup-frontend-sz"), "build_web_cn.sh: missing Shenzhen image repository");
expect(!buildScript.includes("Proxy123"), "build_web_cn.sh: hard-coded registry password detected");

const dockerfile = await readFile(path.join(rootDir, "Dockerfile"), "utf8");
expect(
  dockerfile.includes("STATUS_API_UPSTREAM=http://192.168.85.105:8080"),
  "Dockerfile: status API must default to the private monitoring endpoint"
);
expect(
  dockerfile.includes("COPY deploy/nginx/api-cors.conf /etc/nginx/api-cors.conf"),
  "Dockerfile: normalized API CORS policy must be included in the image"
);
for (const required of [
  "COPY deploy/nginx/cert/flashdata.dev.key /etc/flashdata.dev.key",
  "COPY deploy/nginx/cert/flashdata.dev.pem /etc/flashdata.dev.pem"
]) {
  expect(dockerfile.includes(required), `Dockerfile: missing required Flashdata TLS asset: ${required}`);
}
expect(dockerfile.includes("ARG INDEXNOW_KEY"), "Dockerfile: missing optional IndexNow build argument");
expect(!dockerfile.includes("COPY ./react/cert"), "Dockerfile: production certificates must not be embedded");

const packageScript = await readFile(path.join(rootDir, "scripts", "package-deploy.mjs"), "utf8");
expect(packageScript.includes("indexNowVerification"), "package-deploy.mjs: missing IndexNow verification manifest state");
expect(packageScript.includes("INDEXNOW_KEY must contain 8-128"), "package-deploy.mjs: missing IndexNow key validation");

const indexNowScript = await readFile(path.join(rootDir, "scripts", "submit-indexnow.mjs"), "utf8");
expect(indexNowScript.includes("IndexNow key verification is not live"), "submit-indexnow.mjs: must verify the deployed key before submission");
expect(indexNowScript.includes("urls.length > 10000"), "submit-indexnow.mjs: missing IndexNow batch limit");

console.log("Deploy audit passed: package layout, Dockerfile, build script and Nginx host routing");
