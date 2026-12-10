import { chromium } from "playwright";
import fs from "fs";

let websites = ["https://www.brhat.in", "https://hyperquest.in/"];

websites = websites.map((x) => ({
  name: x.replace(/\/$/, "").replaceAll(/[\/:]/g, "_"),
  url: x,
}));

async function main() {
  const browser = await chromium.launch({ headless: true });

  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
  });

  fs.mkdirSync("public/thumbnails", { recursive: true });

  for (const site of websites) {
    try {
      await page.goto(site.url, {
        waitUntil: "domcontentloaded",
        timeout: 30000,
      });

      await page.waitForTimeout(3000);

      await page.screenshot({
        path: `public/thumbnails/${site.name}.png`,
        fullPage: false,
      });

      console.log(`Saved: ${site.name}`);
    } catch (error) {
      console.log(`Failed: ${site.name}`, error.message);
    }
  }

  await browser.close();
}

main();
