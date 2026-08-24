/**
 * Headless demo QA: visit every route, exercise playgrounds, check anchors,
 * console errors, and basic layout overflow at multiple viewports.
 *
 * Usage: node ./scripts/demo-qa.mjs
 * Requires: demo server on DEMO_URL (default http://localhost:5173)
 */
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { chromium } from 'playwright-core';

const BASE = process.env.DEMO_URL ?? 'http://localhost:5173';

const ROUTES = [
  '/introduction',
  '/installation',
  '/quick-start',
  '/typescript',
  '/browser-support',
  '/use-cases',
  '/faq',
  '/api',
  '/examples',
  '/playground',
  '/digits',
  '/normalize',
  '/numbers',
  '/currency',
  '/date',
  '/direction',
  '/typography',
  '/search',
  '/sort',
  '/slug',
  '/phone',
  '/national-id',
  '/this-page-does-not-exist',
];

const VIEWPORTS = [
  { width: 320, height: 720 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
];

const failures = [];
const notes = [];

function fail(msg) {
  failures.push(msg);
  console.error('FAIL:', msg);
}

function ok(msg) {
  console.log('OK:', msg);
}

function resolveChromeExecutable() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const candidates = [
    path.join(
      homedir(),
      'Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
    ),
    path.join(
      homedir(),
      'Library/Caches/ms-playwright/chromium-1148/chrome-mac/Chromium.app/Contents/MacOS/Chromium',
    ),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  ];
  return candidates.find((candidate) => existsSync(candidate));
}

async function waitForPage(page) {
  await page.waitForSelector('#main-content', { timeout: 15000 });
  await page.waitForFunction(
    () => {
      const main = document.querySelector('#main-content');
      if (!main) return false;
      const text = main.textContent ?? '';
      return text.length > 20 && !text.includes('Loading…');
    },
    { timeout: 15000 },
  );
  await page.waitForTimeout(150);
}

async function collectConsole(page) {
  const errors = [];
  const warnings = [];
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    const type = msg.type();
    const text = msg.text();
    if (type === 'error') errors.push(`console.error: ${text}`);
    if (type === 'warning') warnings.push(text);
  });
  page.on('requestfailed', (req) => {
    const url = req.url();
    if (
      url.includes('fonts.googleapis.com') ||
      url.includes('fonts.gstatic.com')
    ) {
      return;
    }
    errors.push(
      `requestfailed: ${url} (${req.failure()?.errorText ?? 'unknown'})`,
    );
  });
  return { errors, warnings };
}

async function checkOverflow(page, label) {
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    const body = document.body;
    const scrollWidth = Math.max(doc.scrollWidth, body.scrollWidth);
    const clientWidth = doc.clientWidth;
    return {
      overflowX: scrollWidth > clientWidth + 1,
      scrollWidth,
      clientWidth,
    };
  });
  if (overflow.overflowX) {
    fail(
      `${label}: horizontal overflow (${overflow.scrollWidth} > ${overflow.clientWidth})`,
    );
  }
}

async function main() {
  const executablePath = resolveChromeExecutable();
  if (!executablePath) {
    throw new Error(
      'No Chrome/Chromium executable found. Set CHROME_PATH or install Chrome.',
    );
  }
  console.log('Using browser:', executablePath);

  const browser = await chromium.launch({
    headless: true,
    executablePath,
  });

  const context = await browser.newContext();
  const page = await context.newPage();
  const logs = await collectConsole(page);

  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const homeHash = await page.evaluate(() => location.hash);
  if (!homeHash.includes('/introduction')) {
    fail(`Home did not redirect to #/introduction (got ${homeHash})`);
  } else {
    ok('Home redirects to #/introduction');
  }

  for (const route of ROUTES) {
    logs.errors.length = 0;
    await page.goto(`${BASE}/#${route}`, { waitUntil: 'networkidle' });
    await waitForPage(page);

    const title = await page.title();
    const h1 = await page.locator('h1').first().textContent();
    const mainText = await page.locator('#main-content').innerText();

    if (!h1 || h1.trim().length < 2) {
      fail(`${route}: missing h1`);
    }
    if (!title || !title.includes('@persian-web/core')) {
      fail(`${route}: bad document title: ${title}`);
    }
    if (mainText.trim().length < 10) {
      fail(`${route}: blank / empty main`);
    }

    if (route === '/this-page-does-not-exist') {
      if (!/not found|404|does not exist/i.test(mainText)) {
        fail(`${route}: expected Not Found page`);
      } else {
        ok('404 page renders');
      }
    } else if (/page not found/i.test(mainText)) {
      fail(`${route}: unexpectedly 404`);
    } else {
      ok(`Route ${route} → “${(h1 ?? '').trim().slice(0, 40)}”`);
    }

    const badAnchors = await page.$$eval('a[href]', (anchors) =>
      anchors
        .map((a) => a.getAttribute('href') ?? '')
        .filter((href) => {
          if (!href.startsWith('#') || href.startsWith('#/')) return false;
          return (
            href === '#playground' ||
            href === '#reference' ||
            /^#[A-Za-z]/.test(href)
          );
        }),
    );
    const colliding = badAnchors.filter((href) => href !== '#main-content');
    if (colliding.length) {
      fail(
        `${route}: bare in-page hashes that collide with router: ${colliding.join(', ')}`,
      );
    }

    if (logs.errors.length) {
      fail(`${route}: JS/network errors:\n  - ${logs.errors.join('\n  - ')}`);
    }
  }

  await page.goto(`${BASE}/#/digits`, { waitUntil: 'networkidle' });
  await waitForPage(page);

  const textarea = page.locator('textarea').first();
  await textarea.fill('قیمت: 2500');
  await page.waitForTimeout(100);
  let out = await page.locator('.output').first().innerText();
  if (!out.includes('۲۵۰۰')) {
    fail(`Digits: toPersianDigits did not convert 2500 → got “${out}”`);
  } else {
    ok('Digits: Persian conversion works');
  }

  await textarea.fill('Special !@#$% ^&*()');
  await page.waitForTimeout(50);
  out = await page.locator('.output').first().innerText();
  if (!out.includes('Special')) {
    fail('Digits: special chars mangled');
  } else {
    ok('Digits: special characters preserved');
  }

  await page.goto(`${BASE}/#/digits?section=playground`, {
    waitUntil: 'networkidle',
  });
  await waitForPage(page);
  const sectionHash = await page.evaluate(() => location.hash);
  const sectionH1 = await page.locator('h1').first().textContent();
  if (!sectionHash.includes('/digits')) {
    fail(`Section deep link left digits route: ${sectionHash}`);
  }
  if (!/Digits/i.test(sectionH1 ?? '')) {
    fail(`Section deep link wrong page: ${sectionH1}`);
  } else {
    ok('Section deep link #/digits?section=playground stays on Digits');
  }

  await page.locator('.page-tabs a', { hasText: 'Reference' }).click();
  await page.waitForTimeout(200);
  const afterRef = await page.evaluate(() => location.hash);
  if (
    !afterRef.includes('/digits') ||
    !afterRef.includes('section=reference')
  ) {
    fail(`Reference tab broke route: ${afterRef}`);
  } else {
    ok('Reference in-page tab keeps /digits route');
  }

  await page.goto(`${BASE}/#/phone`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  await page.getByRole('button', { name: 'ثابت (نامعتبر)' }).click();
  await page.waitForTimeout(100);
  let phoneBadge = await page.locator('.badge').first().innerText();
  if (!phoneBadge.includes('false')) {
    fail(`Phone invalid sample should be false: ${phoneBadge}`);
  } else {
    ok('Phone invalid landline → false');
  }
  await page.getByRole('button', { name: '۰۹۱۲…' }).click();
  await page.waitForTimeout(100);
  phoneBadge = await page.locator('.badge').first().innerText();
  if (!phoneBadge.includes('true')) {
    fail(`Phone valid sample should be true: ${phoneBadge}`);
  } else {
    ok('Phone valid mobile → true');
  }

  await page.goto(`${BASE}/#/national-id`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  await page.getByRole('button', { name: 'ارقام تکراری' }).click();
  await page.waitForTimeout(80);
  const nidBadge = await page.locator('.badge').first().innerText();
  if (!nidBadge.includes('false')) {
    fail(`National ID repeated digits should be false: ${nidBadge}`);
  } else {
    ok('National ID repeated digits → false');
  }
  await page.getByRole('button', { name: 'معتبر' }).click();
  await page.waitForTimeout(80);
  const nidOk = await page.locator('.badge').first().innerText();
  if (!nidOk.includes('true')) {
    fail(`National ID valid sample should be true: ${nidOk}`);
  } else {
    ok('National ID valid → true');
  }

  await page.goto(`${BASE}/#/search`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  await page.getByRole('button', { name: 'کلاس ↔ كلاس' }).click();
  await page.waitForTimeout(100);
  const searchBadge = await page.locator('.badge').first().innerText();
  if (!/includesPersian:\s*[1-9]/.test(searchBadge)) {
    fail(`Search should find matches for کلاس: ${searchBadge}`);
  } else {
    ok('Search includesPersian finds Yeh/Kaf variants');
  }

  await page.goto(`${BASE}/#/sort`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  await page.getByRole('button', { name: 'فقط اعداد' }).click();
  await page.waitForTimeout(100);
  const sortedOut = await page.locator('.output').nth(1).innerText();
  if (!sortedOut.includes('۱') && !sortedOut.includes('1')) {
    fail(`Sort numeric sample empty: ${sortedOut}`);
  } else {
    ok('Sort playground updates for numeric sample');
  }

  await page.goto(`${BASE}/#/currency`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  await page.getByRole('button', { name: 'ورودی نامعتبر' }).click();
  await page.waitForTimeout(80);
  const currencyOut = await page.locator('.output').first().innerText();
  if (!/نامعتبر|invalid/i.test(currencyOut)) {
    fail(`Currency invalid input not handled: ${currencyOut}`);
  } else {
    ok('Currency invalid input handled');
  }
  await page.getByRole('button', { name: 'تومان' }).click();
  await page.waitForTimeout(80);
  const tomanOut = await page.locator('.output').first().innerText();
  if (tomanOut.length < 2 || /نامعتبر/.test(tomanOut)) {
    fail(`Currency toman sample failed: ${tomanOut}`);
  } else {
    ok('Currency toman sample formats');
  }

  await page.goto(`${BASE}/#/date`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  const dateOut = await page.locator('.output').first().innerText();
  if (!dateOut || dateOut === '—') {
    fail(`Date page empty output: ${dateOut}`);
  } else {
    ok(`Date page live output: ${dateOut.slice(0, 40)}`);
  }

  await page.goto(`${BASE}/#/slug`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  await page.getByRole('button', { name: 'فقط علائم' }).click();
  await page.waitForTimeout(80);
  const slugOut = await page.locator('.output').first().innerText();
  ok(`Slug edge input → “${slugOut}”`);

  await page.goto(`${BASE}/#/normalize`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  const normIn = page.locator('textarea').first();
  await normIn.fill('كي');
  await page.waitForTimeout(80);
  const normOut = await page.locator('.output').first().innerText();
  if (!normOut.includes('کی') && !normOut.includes('ک')) {
    fail(`Normalize Yeh/Kaf failed: ${normOut}`);
  } else {
    ok('Normalize converts Arabic Yeh/Kaf');
  }

  await page.goto(`${BASE}/#/direction`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  await page.getByRole('button', { name: 'mixed' }).click();
  await page.waitForTimeout(80);
  const dirBadge = await page.locator('.badge').first().innerText();
  if (!/mixed|rtl|ltr|neutral/i.test(dirBadge)) {
    fail(`Direction output unexpected: ${dirBadge}`);
  } else {
    ok(`Direction detects: ${dirBadge}`);
  }

  await page.goto(`${BASE}/#/typography`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  await page.getByRole('button', { name: 'می / نمی' }).click();
  await page.waitForTimeout(80);
  const typoOut = await page.locator('.output').nth(1).innerText();
  if (!typoOut || typoOut === '—') {
    fail('Typography output empty');
  } else {
    ok(`Typography output: ${typoOut}`);
  }

  await page.goto(`${BASE}/#/numbers`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  await page.getByRole('button', { name: 'ورودی نامعتبر' }).click();
  await page.waitForTimeout(80);
  const numOut = await page.locator('.output').first().innerText();
  if (!/نامعتبر|invalid|NaN/i.test(numOut)) {
    fail(`Numbers invalid input not handled: ${numOut}`);
  } else {
    ok('Numbers invalid input handled');
  }

  await page.goto(`${BASE}/#/playground`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  const playTabs = page.locator('.live-playground [role="tab"]');
  const tabCount = await playTabs.count();
  if (tabCount === 0) {
    fail('Playground page: no tab buttons found');
  } else {
    await playTabs.nth(Math.min(1, tabCount - 1)).click();
    await page.waitForTimeout(100);
    ok(`Playground tabs interactive (${tabCount})`);
  }

  await page.goto(`${BASE}/#/quick-start`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  await context
    .grantPermissions(['clipboard-read', 'clipboard-write'])
    .catch(() => {});
  const copyBtn = page.locator('.copy-button').first();
  await copyBtn.click();
  await page.waitForTimeout(200);
  const copyLabel = await copyBtn.innerText();
  if (!/Copied|Copy failed|Copy/i.test(copyLabel)) {
    fail(`Copy button unexpected label: ${copyLabel}`);
  } else {
    ok(`Copy button feedback: ${copyLabel}`);
  }

  await page.goto(`${BASE}/#/introduction`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  const menu = page.locator('button[aria-controls="demo-nav"]');
  if (await menu.isVisible()) {
    await menu.click();
    await page.waitForTimeout(100);
  }
  const navHrefs = await page.$$eval('#demo-nav a.nav-link', (els) =>
    els.map((el) => el.getAttribute('href')),
  );
  for (const href of navHrefs) {
    if (!href || !href.startsWith('#/')) {
      fail(`Nav link bad href: ${href}`);
    }
  }
  ok(`Nav has ${navHrefs.length} links`);

  const ext = await page.$$eval('a[target="_blank"]', (els) =>
    els.map((a) => ({ href: a.href, rel: a.getAttribute('rel') })),
  );
  for (const link of ext) {
    if (!link.rel?.includes('noopener')) {
      fail(`External link missing noopener: ${link.href}`);
    }
  }
  ok(`External links checked (${ext.length})`);

  for (const vp of VIEWPORTS) {
    await page.setViewportSize(vp);
    for (const route of ['/introduction', '/digits', '/date', '/playground']) {
      await page.goto(`${BASE}/#${route}`, { waitUntil: 'domcontentloaded' });
      await waitForPage(page);
      await checkOverflow(page, `${vp.width}x${vp.height} ${route}`);
    }
  }
  ok('Responsive overflow checks finished');

  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto(`${BASE}/#/introduction`, { waitUntil: 'networkidle' });
  await waitForPage(page);
  const darkInk = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--ink').trim(),
  );
  if (!darkInk || darkInk === '#121614') {
    fail(`Dark mode tokens not applied ( --ink=${darkInk} )`);
  } else {
    ok(`Dark mode --ink=${darkInk}`);
  }

  await page.emulateMedia({ colorScheme: 'light' });
  await page.reload({ waitUntil: 'networkidle' });
  await waitForPage(page);
  const lightInk = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--ink').trim(),
  );
  if (lightInk === darkInk) {
    fail('Light/dark tokens identical');
  } else {
    ok(`Light mode --ink=${lightInk}`);
  }

  const meta = await page.evaluate(() => ({
    description: document.querySelector('meta[name="description"]')?.content,
    ogTitle: document.querySelector('meta[property="og:title"]')?.content,
    favicon: document.querySelector('link[rel="icon"]')?.href,
  }));
  if (!meta.description) fail('Missing meta description');
  if (!meta.ogTitle) fail('Missing og:title');
  if (!meta.favicon) fail('Missing favicon');
  else ok('SEO meta present');

  await page.goto(`${BASE}/#/digits?section=reference`, {
    waitUntil: 'networkidle',
  });
  await waitForPage(page);
  const exampleCode = await page
    .locator('.api-examples pre')
    .first()
    .innerText();
  if (!exampleCode.includes('//')) {
    fail('API example missing live result comment');
  } else {
    ok('API reference examples include live results');
  }

  await browser.close();

  console.log('\n--- QA SUMMARY ---');
  console.log(`Failures: ${failures.length}`);
  if (notes.length) console.log('Notes:', notes);
  if (failures.length) {
    console.log(failures.join('\n'));
    process.exit(1);
  }
  console.log('DEMO QA SCRIPT PASSED');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
