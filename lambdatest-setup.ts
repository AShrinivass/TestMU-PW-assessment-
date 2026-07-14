import * as base from "@playwright/test";
import { chromium, firefox, webkit } from "@playwright/test";

const playwrightClientVersion = require("@playwright/test/package.json").version;

const capabilities = {
  browserName: "Chrome",
  browserVersion: "latest",
  "LT:Options": {
    platform: "Windows 10",
    build: "Playwright 101 Assessment Build",
    name: "Playwright 101 Certification Test",
    user: process.env.LT_USERNAME,
    accessKey: process.env.LT_ACCESS_KEY,
    playwrightClientVersion: playwrightClientVersion,
    network: true,
    video: true,
    console: true,
    visual: true,
    tunnel: false,
  },
};

const modifyCapabilities = (configName: string, testName: string) => {
  const config = configName.split("@lambdatest")[0];
  let [browserName, browserVersion, platform] = config.split(":");
  if (browserName === "chrome") {
    browserName = "pw-chromium";
  }
  capabilities.browserName = browserName ? browserName : capabilities.browserName;
  capabilities.browserVersion = browserVersion ? browserVersion : capabilities.browserVersion;
  capabilities["LT:Options"]["platform"] = platform ? platform : capabilities["LT:Options"]["platform"];
  capabilities["LT:Options"]["name"] = testName;
};

export const test = base.test.extend({
  page: async ({ page }, use, testInfo) => {
    if (testInfo.project.name.includes("@lambdatest")) {
      modifyCapabilities(testInfo.project.name, `${testInfo.title} - ${testInfo.project.name}`);
      let connector = chromium;
      if (capabilities.browserName.toLowerCase().includes("firefox")) {
        connector = firefox;
      } else if (capabilities.browserName.toLowerCase().includes("webkit")) {
        connector = webkit;
      }
      const browser = await connector.connect({
        wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
          JSON.stringify(capabilities)
        )}`,
      });
      const ltPage = await browser.newPage(testInfo.project.use);
      await use(ltPage);
      
      const status = testInfo.status === "passed" || testInfo.status === "expected" ? "passed" : "failed";
      await ltPage.evaluate(
        () => {},
        `lambdatest_action: ${JSON.stringify({
          action: "setTestStatus",
          arguments: { status: status, remark: testInfo.title },
        })}`
      );
      await ltPage.close();
      await browser.close();
    } else {
      await use(page);
    }
  },
});
