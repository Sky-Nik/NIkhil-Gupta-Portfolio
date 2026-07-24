const { chromium } = require("playwright");

const baseUrl = process.env.QA_BASE_URL || "http://127.0.0.1:3000";

const cases = [
  {
    name: "home-desktop",
    route: "/",
    viewport: { width: 1440, height: 1100 },
    output: "qa-desktop.png",
  },
  {
    name: "home-mobile",
    route: "/",
    viewport: { width: 390, height: 844 },
    output: "qa-mobile.png",
  },
  {
    name: "projects-desktop",
    route: "/projects",
    viewport: { width: 1440, height: 1100 },
    output: "qa-projects-desktop.png",
  },
  {
    name: "projects-mobile",
    route: "/projects",
    viewport: { width: 390, height: 844 },
    output: "qa-projects-mobile.png",
  },
];

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });
  const results = [];

  for (const testCase of cases) {
    const page = await browser.newPage({
      viewport: testCase.viewport,
      deviceScaleFactor: 1,
    });
    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];
    const badResponses = [];

    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));
    page.on("requestfailed", (request) => {
      failedRequests.push({
        url: request.url(),
        error: request.failure()?.errorText,
      });
    });
    page.on("response", (response) => {
      if (response.status() >= 400) {
        badResponses.push({ url: response.url(), status: response.status() });
      }
    });

    await page.goto(`${baseUrl}${testCase.route}`, {
      waitUntil: "networkidle",
      timeout: 60_000,
    });
    await page.screenshot({ path: testCase.output, fullPage: true });

    const title = await page.title();
    const h1 = (await page.locator("h1").innerText()).replace(/\s+/g, " ").trim();
    const projectCards = await page.locator(".project-card").count();
    const reportLinks = await page
      .locator('a[href$=".pdf"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    const marqueeGroups = await page.locator(".marquee-group").count();
    const logoTiles = await page.locator(".skill-logo").count();
    const exploreProjects = await page
      .locator('a[href="/projects"].explore-projects')
      .count();
    const waveAnimation = await page
      .locator(".hero-wave")
      .evaluate(
        (element) => window.getComputedStyle(element).animationName,
      )
      .catch(() => null);
    const dimensions = await page.evaluate(() => ({
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      fullHeight: document.documentElement.scrollHeight,
    }));

    if (testCase.name === "home-desktop") {
      await page.getByRole("button", { name: "AI & ML" }).click();
      await page.waitForTimeout(100);
      const filteredCards = await page.locator(".project-card").count();
      results.push({ filteredCards });
      await page.getByRole("button", { name: "All" }).click();
    }

    if (testCase.name.endsWith("mobile")) {
      await page.getByRole("button", { name: "Toggle navigation" }).click();
      const mobileMenuVisible = await page.locator("nav.nav-open").isVisible();
      results.push({ mobileMenuVisible });
      await page.keyboard.press("Escape");
    }

    results.push({
      case: testCase.name,
      title,
      h1,
      projectCards,
      reportLinks,
      marqueeGroups,
      logoTiles,
      exploreProjects,
      waveAnimation,
      dimensions,
      consoleErrors,
      pageErrors,
      failedRequests,
      badResponses,
    });
    await page.close();
  }

  await browser.close();
  console.log(JSON.stringify(results, null, 2));
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
