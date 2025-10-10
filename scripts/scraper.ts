import { chromium, type Browser, type Page } from "playwright";
import * as cheerio from "cheerio";
import { writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import { join } from "path";

interface ScrapedPage {
  url: string;
  title: string;
  metaDescription: string;
  headings: {
    h1: string[];
    h2: string[];
    h3: string[];
  };
  links: {
    internal: string[];
    external: string[];
  };
  images: Array<{
    src: string;
    alt: string;
  }>;
  content: string;
  timestamp: string;
}

interface RobotsTxtRules {
  disallowedPaths: string[];
  allowedPaths: string[];
  sitemapUrl?: string;
}

const BASE_URL = "https://www.cavemarli.eu";
const USER_AGENT = "CaveMarli-Redesign-Audit/1.0";
const RATE_LIMIT_MS = 2000; // 2 seconds between requests
const MAX_RETRIES = 2;
const TIMEOUT_MS = 30000;

// Pages to scrape based on robots.txt analysis
const ALLOWED_PAGES = [
  "/",
  "/contact",
  "/plan-dacces",
  "/services",
  "/carte-privilege-marli",
  "/animation-degustation",
  "/degustation-tour-du-monde-des-whiskies",
  "/degustation-tour-du-monde-des-rhums",
  "/calendrier-dates-degust",
];

class CaveMarliScraper {
  private browser: Browser | null = null;
  private visitedUrls: Set<string> = new Set();
  private scrapedData: ScrapedPage[] = [];

  async init() {
    this.browser = await chromium.launch({
      headless: true,
    });
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
    }
  }

  private async sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private normalizeUrl(url: string): string {
    try {
      const urlObj = new URL(url, BASE_URL);
      // Remove trailing slash and query params for consistency
      return urlObj.origin + urlObj.pathname.replace(/\/$/, "");
    } catch {
      return url;
    }
  }

  private isAllowedByRobots(path: string): boolean {
    const disallowedPatterns = [
      "/c/",
      "/protected/",
      "/animation-degustation/",
      "/cours-de-degustation/",
      "/armagnac/",
      "/whisky-torabhaig/",
    ];

    return !disallowedPatterns.some((pattern) => path.includes(pattern));
  }

  private async scrapePage(url: string): Promise<ScrapedPage | null> {
    if (!this.browser) {
      throw new Error("Browser not initialized");
    }

    const page = await this.browser.newPage();
    page.setDefaultTimeout(TIMEOUT_MS);

    try {
      console.log(`Scraping: ${url}`);

      await page.setUserAgent(USER_AGENT);
      await page.goto(url, { waitUntil: "networkidle" });

      const html = await page.content();
      const $ = cheerio.load(html);

      // Extract metadata
      const title = $("title").text().trim() || "";
      const metaDescription = $('meta[name="description"]').attr("content") || "";

      // Extract headings
      const h1 = $("h1")
        .map((_, el) => $(el).text().trim())
        .get();
      const h2 = $("h2")
        .map((_, el) => $(el).text().trim())
        .get();
      const h3 = $("h3")
        .map((_, el) => $(el).text().trim())
        .get();

      // Extract links
      const links = $("a")
        .map((_, el) => $(el).attr("href"))
        .get()
        .filter((href): href is string => Boolean(href));

      const internal: string[] = [];
      const external: string[] = [];

      links.forEach((link) => {
        try {
          const absoluteUrl = new URL(link, BASE_URL).href;
          if (absoluteUrl.startsWith(BASE_URL)) {
            internal.push(absoluteUrl);
          } else if (link.startsWith("http")) {
            external.push(absoluteUrl);
          }
        } catch {
          // Ignore invalid URLs
        }
      });

      // Extract images
      const images = $("img")
        .map((_, el) => ({
          src: $(el).attr("src") || "",
          alt: $(el).attr("alt") || "",
        }))
        .get();

      // Extract main content (remove script, style, nav, footer)
      $("script, style, nav, footer, header").remove();
      const content = $("body").text().replace(/\s+/g, " ").trim();

      const scrapedPage: ScrapedPage = {
        url,
        title,
        metaDescription,
        headings: { h1, h2, h3 },
        links: {
          internal: [...new Set(internal)],
          external: [...new Set(external)],
        },
        images,
        content: content.substring(0, 5000), // Limit content length
        timestamp: new Date().toISOString(),
      };

      this.scrapedData.push(scrapedPage);
      return scrapedPage;
    } catch (error) {
      console.error(`Error scraping ${url}:`, error);
      return null;
    } finally {
      await page.close();
    }
  }

  async scrapePages(): Promise<void> {
    for (const path of ALLOWED_PAGES) {
      const url = this.normalizeUrl(BASE_URL + path);

      if (this.visitedUrls.has(url)) {
        continue;
      }

      if (!this.isAllowedByRobots(path)) {
        console.log(`Skipping ${url} (disallowed by robots.txt)`);
        continue;
      }

      this.visitedUrls.add(url);

      let retries = 0;
      let success = false;

      while (retries < MAX_RETRIES && !success) {
        const result = await this.scrapePage(url);
        if (result) {
          success = true;
        } else {
          retries++;
          if (retries < MAX_RETRIES) {
            console.log(`Retrying ${url} (attempt ${retries + 1}/${MAX_RETRIES})`);
            await this.sleep(RATE_LIMIT_MS);
          }
        }
      }

      // Rate limiting
      if (ALLOWED_PAGES.indexOf(path) < ALLOWED_PAGES.length - 1) {
        await this.sleep(RATE_LIMIT_MS);
      }
    }
  }

  async saveResults(): Promise<void> {
    const dataDir = join(process.cwd(), "data", "scraped");

    if (!existsSync(dataDir)) {
      await mkdir(dataDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `cavemarli-scrape-${timestamp}.json`;
    const filepath = join(dataDir, filename);

    await writeFile(filepath, JSON.stringify(this.scrapedData, null, 2), "utf-8");

    console.log(`\nScraping complete!`);
    console.log(`Pages scraped: ${this.scrapedData.length}`);
    console.log(`Data saved to: ${filepath}`);
  }

  getScrapedData(): ScrapedPage[] {
    return this.scrapedData;
  }
}

async function main() {
  const scraper = new CaveMarliScraper();

  try {
    console.log("Initializing scraper...\n");
    await scraper.init();

    console.log("Starting to scrape allowed pages...\n");
    await scraper.scrapePages();

    await scraper.saveResults();
  } catch (error) {
    console.error("Fatal error during scraping:", error);
    process.exit(1);
  } finally {
    await scraper.close();
  }
}

// Run if executed directly
if (require.main === module) {
  main();
}

export { CaveMarliScraper, type ScrapedPage };
