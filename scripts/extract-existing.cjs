const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1100 },
    deviceScaleFactor: 1,
  });
  await page.goto("https://nikhil-gupta-latest-portfolio.vercel.app/", {
    waitUntil: "networkidle",
    timeout: 60_000,
  });

  for (let y = 0; y < 12_000; y += 800) {
    await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ path: "existing-scrolled.png", fullPage: true });

  const content = await page.evaluate(() => ({
    text: document.body.innerText,
    links: Array.from(document.querySelectorAll("a")).map((anchor) => ({
      text: anchor.innerText.trim(),
      href: anchor.href,
      title: anchor.getAttribute("title"),
      aria: anchor.getAttribute("aria-label"),
    })),
    images: Array.from(document.querySelectorAll("img")).map((image) => ({
      alt: image.alt,
      src: image.currentSrc || image.src,
    })),
  }));
  console.log(JSON.stringify(content, null, 2));
  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
