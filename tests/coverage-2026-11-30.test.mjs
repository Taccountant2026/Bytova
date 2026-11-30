import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildSite} from '../scripts/build.mjs';
import {legacyPages} from '../scripts/legacy-pages.mjs';

const config=JSON.parse(readFileSync(new URL('../site.config.json',import.meta.url),'utf8'));
const pages=buildSite(config);
const sitemap=pages.get('sitemap.xml');
// Distinct recoverable paths from the 30 November 2026 Search Console 404 export.
// Query variants are covered by their path; obsolete cart/auth/scripts/shipping remain absent.
const recoverable=[
  "blogs/bytova-business-insights/5-signs-your-small-business-needs-it-support",
  "blogs/bytova-business-insights/do-small-businesses-really-need-it-support-heres-what-most-owners-get-wrong",
  "blogs/bytova-business-insights/how-to-audit-your-business-website",
  "blogs/bytova-business-insights/local-seo-checklist-uk-businesses",
  "blogs/bytova-home-advice/how-remote-support-works-safely",
  "blogs/bytova-home-advice/how-to-improve-wi-fi-around-your-home",
  "blogs/bytova-home-advice/how-to-keep-your-home-wi-fi-secure-in-2026",
  "blogs/bytova-home-advice/how-to-set-up-new-computer",
  "blogs/bytova-home-advice/how-to-speed-up-a-slow-windows-pc",
  "blogs/bytova-home-advice/how-to-spot-a-scam-email-in-30-seconds",
  "blogs/bytova-home-advice/new-laptop-setup-checklist",
  "blogs/bytova-home-advice/the-5-best-free-security-tools-every-pc-should-have",
  "blogs/bytova-home-advice/the-ultimate-guide-to-backing-up-your-photos-and-files",
  "blogs/bytova-home-advice/what-to-do-if-email-hacked",
  "blogs/bytova-home-advice/why-is-my-internet-slow-a-plain-english-guide",
  "blogs/bytova-home-advice/why-is-my-laptop-so-slow",
  "blogs/bytova-home-advice/windows-11-should-you-upgrade-an-honest-answer",
  "blogs/news",
  "blogs/news/5-signs-your-small-business-needs-it-support",
  "blogs/news/how-to-speed-up-a-slow-windows-pc",
  "blogs/news/what-to-do-if-you-see-a-virus-warning-on-your-screen",
  "collections/business-services",
  "collections/frontpage",
  "collections/home-technology-guides",
  "collections/small-business-toolkits",
  "pages/about-bytova",
  "pages/discuss-your-business-needs",
  "pages/how-it-works",
  "pages/mobile-tablet-help",
  "pages/online-safety",
  "pages/pc-speed-help",
  "pages/privacy-policy",
  "pages/wifi-and-printer-help",
  "policies/subscription-policy",
  "products/account-recovery-assistance",
  "products/business-automation-setup-1",
  "products/business-digital-audit",
  "products/bytova-home-support-plan",
  "products/digital-foundations-package",
  "products/home-cctv-doorbell-setup",
  "products/monthly-digital-growth-support",
  "products/one-to-one-technology-lesson",
  "products/router-installation-wifi-repair",
  "products/small-business-it-support",
  "products/virus-adware-browser-clean-up",
  "products/windows-10-to-11-upgrade-workbook",
  "products/windows-10-to-windows-11-upgrade-workbook",
  "products/windows-safety-upgrade-check"
];
test('November 30 coverage: all 48 recoverable paths have matching canonical pages',()=>{
 for(const path of recoverable){
  const alias=path+'/index.html';
  const target=legacyPages[alias];
  assert.ok(target,alias+' missing mapping');
  assert.ok(pages.has(alias),alias+' not generated');
  assert.ok(pages.has(target),target+' not generated');
  const html=pages.get(alias);
  assert.ok(html.includes('rel="canonical" href="https://bytova.co.uk/'+target+'"'),alias+' incorrect canonical');
  assert.ok(sitemap.includes('<loc>https://bytova.co.uk/'+target+'</loc>'),target+' missing from sitemap');
  assert.ok(!sitemap.includes('<loc>https://bytova.co.uk/'+path+'/'),alias+' included in sitemap');
 }
});
test('recovered tuition is discoverable and printer/email alias resolves canonically',()=>{
 assert.ok(pages.get('help.html').includes('href="./technology-tuition.html"'));
 assert.ok(sitemap.includes('<loc>https://bytova.co.uk/technology-tuition.html</loc>'));
 assert.ok(pages.get('pages/printer-email-help/index.html').includes('rel="canonical" href="https://bytova.co.uk/wifi-printers-device-setup.html"'));
});
