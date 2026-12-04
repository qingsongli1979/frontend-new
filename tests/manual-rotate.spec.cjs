const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const htmlPath = path.join(__dirname, '../manual-rotate.html');
const pageUrl = pathToFileURL(htmlPath).href;
const artifacts = fs.mkdtempSync(path.join(os.tmpdir(), 'manual-marking-ui-'));

(async () => {
    assert.doesNotMatch(fs.readFileSync(htmlPath, 'utf8'), /ipv6/i);
    const options = { headless: true };
    if (process.env.PLAYWRIGHT_CHANNEL) options.channel = process.env.PLAYWRIGHT_CHANNEL;
    const browser = await chromium.launch(options);
    try {
        const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, timezoneId: 'Asia/Shanghai' });
        const errors = [];
        const requests = [];
        const markers = new Map([
            ['r-008', '2026-12-05'], ['r-003', '2026-12-05'],
            ['r-007', '2026-12-04'], ['r-099', '2026-12-07']
        ]);
        let currentDay = '2026-12-05';
        let mode = 'ok';
        let delay = null;
        page.on('pageerror', error => errors.push(error.message));
        await page.clock.install({ time: new Date('2026-12-05T02:00:00Z') });
        await page.route('**/*', async route => {
            const request = route.request();
            const url = new URL(request.url());
            if (url.protocol === 'file:') return route.continue();
            // All API calls are mocked; this test never creates production markers.
            const endpoint = '/ip/cookiesettings/noauth/manualrotate';
            if (url.origin !== 'https://console.123proxy.cn' ||
                ![endpoint, `${endpoint}/marked`].includes(url.pathname)) return route.abort();
            const headers = {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS',
                'Access-Control-Allow-Headers': 'Accept, Content-Type',
                'Content-Type': 'application/json'
            };
            if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
            assert.equal(request.headers().authorization, undefined);
            assert.equal(request.headers().cookie, undefined);
            assert.equal(url.searchParams.get('token'), null);
            const listing = url.pathname.endsWith('/marked');
            const id = url.searchParams.get('serverId');
            requests.push({ method: request.method(), serverId: id, listing });
            const responseDay = currentDay;
            if (delay) await delay.promise;
            if (mode === 'http-error') return route.fulfill({ status: 503, headers, body: '{}' });
            if (mode === 'invalid') return route.fulfill({ status: 200, headers, body: '<html>not JSON</html>' });
            if (mode === 'network-error') return route.abort('failed');
            if (request.method() === 'PUT') markers.set(id, responseDay);
            const status = serverId => ({ serverId, manualRotate: markers.get(serverId) === responseDay,
                requestedDate: markers.get(serverId) || null });
            let body = listing ? { requestedDate: responseDay,
                servers: [...markers.keys()].filter(serverId => markers.get(serverId) === responseDay).map(status) }
                : status(id);
            if (mode === 'wrong-server') body = { ...body, serverId: '<img src=x onerror=alert(1)>' };
            if (mode === 'wrong-day') body.requestedDate = '2026-12-04';
            if (mode === 'bad-list') body.servers.push({ manualRotate: true, requestedDate: responseDay });
            await route.fulfill({ status: 200, headers, body: JSON.stringify(body) });
        });
        async function feedback(kind) {
            await page.waitForFunction(expected => {
                const element = document.getElementById('feedback');
                return !element.hidden && element.dataset.kind === expected &&
                    document.getElementById('serverForm').getAttribute('aria-busy') === 'false';
            }, kind);
        }
        async function query(id) {
            await page.locator('#serverId').fill(id);
            await page.locator('#checkButton').click();
            await feedback('success');
        }
        async function refresh() {
            await page.locator('#refreshButton').click();
            await feedback('success');
        }
        async function check(name, run) {
            await run();
            console.log(`PASS: ${name}`);
        }
        const listedServers = () => page.locator('#results tr td:first-child:not(.empty)').allTextContents();
        const puts = () => requests.filter(request => request.method === 'PUT').length;

        await page.goto(pageUrl);
        await feedback('success');
        await check('loads all current UTC-day markers by default, with no login or automatic writes', async () => {
            assert.deepEqual(requests, [{ method: 'GET', serverId: null, listing: true }]);
            assert.deepEqual(await listedServers(), ['r-003', 'r-008']);
            assert.equal(await page.locator('#resultCount').innerText(), '2 台服务器');
            assert.match(await page.locator('#utcNow').innerText(), /^2026-12-05 02:/);
            assert.equal(await page.locator('#windowState').innerText(), '执行窗口内');
            assert.match(await page.locator('.schedule').innerText(), /01:00–06:00 UTC/);
            assert.equal(await page.locator('.title img').evaluate(image => image.complete && image.naturalWidth > 0), true);
            assert.equal(await page.locator('header a').count(), 0);
            assert.doesNotMatch(await page.title(), /ipv6/i);
            assert.doesNotMatch(await page.locator('body').innerText(), /ipv6/i);
            await page.screenshot({ path: path.join(artifacts, 'desktop.png'), fullPage: true });
        });
        await check('invalid server IDs make no API request', async () => {
            const before = requests.length;
            await page.locator('#serverId').fill('../bad-server');
            await page.locator('#checkButton').click();
            await feedback('error');
            assert.equal(requests.length, before);
        });
        await check('querying an unmarked or stale server does not pollute the marked-server list', async () => {
            await query('r-007');
            assert.match(await page.locator('#feedback').innerText(), /今日未标记/);
            await query(' r-009 ');
            assert.match(await page.locator('#feedback').innerText(), /r-009：今日未标记/);
            assert.deepEqual(await listedServers(), ['r-003', 'r-008']);
        });
        await check('cancel never marks; confirming adds the server to today and prevents repeat clicks', async () => {
            await page.locator('#markButton').click();
            await page.locator('#cancelMark').click();
            assert.equal(puts(), 0);
            await page.locator('#markButton').click();
            assert.equal(await page.locator('#confirmServer').innerText(), 'r-009');
            assert.match(await page.locator('#markDialog').innerText(), /01:00–06:00 UTC/);
            await page.locator('#confirmMark').click();
            await feedback('success');
            assert.equal(puts(), 1);
            assert.deepEqual(await listedServers(), ['r-003', 'r-008', 'r-009']);
            assert.equal(await page.locator('#markButton').isDisabled(), true);
            await query('r-008');
            assert.equal(await page.locator('#markButton').isDisabled(), true);
        });
        await check('refresh shows external marks and removes records no longer in the daily list', async () => {
            markers.set('r-010', currentDay);
            markers.delete('r-003');
            await refresh();
            assert.deepEqual(await listedServers(), ['r-008', 'r-009', 'r-010']);
        });
        for (const failure of ['http-error', 'invalid', 'network-error', 'wrong-server']) {
            await check(`${failure} during lookup is recoverable and preserves the daily list`, async () => {
                mode = failure;
                await page.locator('#serverId').fill('r-011');
                await page.locator('#checkButton').click();
                await feedback('error');
                assert.equal(await page.locator('#checkButton').isDisabled(), false);
                assert.equal(await page.locator('#results img').count(), 0);
                assert.deepEqual(await listedServers(), ['r-008', 'r-009', 'r-010']);
                mode = 'ok';
            });
        }
        for (const failure of ['http-error', 'bad-list', 'wrong-day']) {
            await check(`${failure} during refresh does not replace the list with invalid or stale data`, async () => {
                mode = failure;
                await page.locator('#refreshButton').click();
                await feedback('error');
                assert.match(await page.locator('#feedback').innerText(), /今日列表未刷新/);
                assert.deepEqual(await listedServers(), ['r-008', 'r-009', 'r-010']);
                mode = 'ok';
                await refresh();
            });
        }
        await check('a failed marking request is reported as unconfirmed', async () => {
            mode = 'http-error';
            await page.locator('#markButton').click();
            await page.locator('#confirmMark').click();
            await feedback('error');
            assert.match(await page.locator('#feedback').innerText(), /标记结果未确认/);
            assert.deepEqual(await listedServers(), ['r-008', 'r-009', 'r-010']);
            mode = 'ok';
        });
        await check('request timeout releases all controls', async () => {
            let release;
            delay = { promise: new Promise(resolve => { release = resolve; }) };
            const seen = requests.length;
            await page.locator('#checkButton').click();
            for (let i = 0; requests.length === seen && i < 100; i++) await new Promise(resolve => setTimeout(resolve, 10));
            assert.ok(requests.length > seen);
            assert.equal(await page.locator('#refreshButton').isDisabled(), true);
            await page.clock.fastForward(16000);
            await feedback('error');
            assert.match(await page.locator('#feedback').innerText(), /请求超时/);
            assert.equal(await page.locator('#refreshButton').isDisabled(), false);
            release();
            delay = null;
        });
        await check('05:00 and 05:59 remain open, 06:00 closes, and UTC midnight replaces the list', async () => {
            await page.clock.setSystemTime(new Date('2026-12-05T05:00:00Z'));
            await page.clock.runFor(1000);
            assert.equal(await page.locator('#windowState').innerText(), '执行窗口内');
            await page.clock.setSystemTime(new Date('2026-12-05T05:59:58Z'));
            await page.clock.runFor(1000);
            assert.equal(await page.locator('#windowState').innerText(), '执行窗口内');
            await page.clock.setSystemTime(new Date('2026-12-05T06:00:00Z'));
            await page.clock.runFor(1000);
            assert.equal(await page.locator('#windowState').innerText(), '今日窗口已结束');
            await query('r-008');
            assert.equal(await page.locator('#markButton').isDisabled(), true);
            currentDay = '2026-12-06';
            markers.set('r-012', currentDay);
            await page.clock.setSystemTime(new Date('2026-12-06T00:00:00Z'));
            await page.clock.runFor(1000);
            await feedback('success');
            assert.equal(await page.locator('#windowState').innerText(), '等待今日窗口');
            assert.deepEqual(await listedServers(), ['r-012']);
            assert.equal(await page.locator('#markButton').isDisabled(), false);
            await page.clock.setSystemTime(new Date('2026-12-06T01:00:00Z'));
            await page.clock.runFor(1000);
            assert.equal(await page.locator('#windowState').innerText(), '执行窗口内');
        });
        await check('empty day and unavailable list are distinct, with a working retry', async () => {
            markers.delete('r-012');
            await refresh();
            assert.match(await page.locator('#results').innerText(), /今日暂无标记/);
            mode = 'http-error';
            await page.locator('#refreshButton').click();
            await feedback('error');
            assert.match(await page.locator('#results').innerText(), /列表加载失败/);
            mode = 'ok';
            markers.set('r-012', currentDay);
            await refresh();
        });
        await check('mobile table and long-server confirmation stay within the viewport', async () => {
            await page.setViewportSize({ width: 375, height: 812 });
            await query('r-008');
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
            await page.screenshot({ path: path.join(artifacts, 'mobile.png'), fullPage: true });
            await page.locator('#markButton').click();
            const bounds = await page.locator('#markDialog').boundingBox();
            assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 375);
            await page.screenshot({ path: path.join(artifacts, 'mobile-confirmation.png'), fullPage: true });
            await page.locator('#cancelMark').click();
            await page.setViewportSize({ width: 320, height: 700 });
            await query('r-' + 'a'.repeat(126));
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
            await page.locator('#markButton').click();
            assert.equal(await page.locator('#markDialog').evaluate(element => element.scrollWidth <= element.clientWidth), true);
            await page.locator('#cancelMark').click();
        });
        await check('a serverId link first loads the day then queries the server without marking', async () => {
            const before = puts();
            const seen = requests.length;
            await page.goto(`${pageUrl}?serverId=r-008`);
            await page.waitForFunction(() => document.getElementById('feedback').textContent.includes('r-008：今日未标记'));
            await feedback('success');
            assert.equal(await page.locator('#serverId').inputValue(), 'r-008');
            assert.deepEqual(requests.slice(seen), [
                { method: 'GET', serverId: null, listing: true },
                { method: 'GET', serverId: 'r-008', listing: false }
            ]);
            assert.deepEqual(await listedServers(), ['r-012']);
            assert.equal(puts(), before);
        });
        await check('an unavailable initial list is visible and can be retried', async () => {
            mode = 'http-error';
            await page.goto(pageUrl);
            await feedback('error');
            assert.match(await page.locator('#results').innerText(), /列表加载失败/);
            mode = 'ok';
            await refresh();
            assert.deepEqual(await listedServers(), ['r-012']);
        });
        await check('a list request crossing UTC midnight reloads the new day after the old response arrives', async () => {
            await page.clock.setSystemTime(new Date('2026-12-06T23:59:58Z'));
            let release;
            delay = { promise: new Promise(resolve => { release = resolve; }) };
            const seen = requests.length;
            await page.locator('#refreshButton').click();
            for (let i = 0; requests.length === seen && i < 100; i++) await new Promise(resolve => setTimeout(resolve, 10));
            assert.ok(requests.length > seen);
            currentDay = '2026-12-07';
            markers.set('r-013', currentDay);
            await page.clock.setSystemTime(new Date('2026-12-07T00:00:00Z'));
            await page.clock.runFor(1000);
            assert.deepEqual(await listedServers(), []);
            delay = null;
            release();
            await feedback('success');
            assert.deepEqual(await listedServers(), ['r-013', 'r-099']);
            assert.equal(requests.length, seen + 2);
            assert.match(await page.locator('#listDate').innerText(), /2026-12-07/);
        });
        assert.deepEqual(errors, []);
        console.log(`Screenshots: ${artifacts}`);
    } finally {
        await browser.close();
    }
})().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
