const { chromium } = require("playwright");

const targets = [
  {
    url: "https://tanshcreative.com/mellow-st-demo/index.html",
    output: "reference.png",
  },
  {
    url: "https://nikhil-gupta-latest-portfolio.vercel.app/",
    output: "existing.png",
  },
];

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });

  for (const target of targets) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1100 },
      deviceScaleFactor: 1,
    });
    await page.goto(target.url, { waitUntil: "networkidle", timeout: 60_000 });
    console.log(target.url, await page.title(), page.url());
    await page.screenshot({ path: target.output, fullPage: true });
    console.log(
      "sections",
      await page.locator("h1,h2,h3").allTextContents(),
    );
    await page.close();
  }

  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
