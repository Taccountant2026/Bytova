import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildSite} from '../scripts/build.mjs';
import {legacyPages} from '../scripts/legacy-pages.mjs';

const config=JSON.parse(readFileSync(new URL('../site.config.json',import.meta.url),'utf8'));
const pages=buildSite(config);
const sitemap=pages.get('sitemap.xml');
const origin='https://bytova.co.uk/';
// 7 December: 70 reported 404 URLs collapse to 52 paths; 45 recoverable and seven retired.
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
  "pages/mobile-tablet-help",
  "pages/online-safety",
  "pages/privacy-policy",
  "pages/wifi-and-printer-help",
  "policies/subscription-policy",
  "products/account-recovery-assistance",
  "products/business-automation-setup-1",
  "products/business-digital-audit",
  "products/bytova-home-support-plan",
  "products/digital-foundations-package",
  "products/home-cctv-doorbell-setup",
  "products/home-wi-fi-health-check",
  "products/monthly-digital-growth-support",
  "products/one-to-one-technology-lesson",
  "products/router-installation-wifi-repair",
  "products/small-business-it-support",
  "products/virus-adware-browser-clean-up",
  "products/windows-10-to-11-upgrade-workbook",
  "products/windows-10-to-windows-11-upgrade-workbook",
  "products/windows-safety-upgrade-check"
];
const retired=[
  "cart",
  "cdn/shop/t/1/assets/product-form.js",
  "customer_authentication/login",
  "pages/shipping-policy-old",
  "policies/shipping-policy",
  "search",
  "services/login_with_shop/authorize"
];
test('7 December: every recoverable 404 path is generated with its current canonical',()=>{
  assert.equal(recoverable.length,45);
  for(const path of recoverable){
    const alias=path+'/index.html';
    const target=legacyPages[alias];
    assert.ok(target,alias+' missing mapping');
    assert.ok(pages.has(target),target+' missing');
    assert.ok(pages.get(alias)?.includes('rel="canonical" href="'+origin+target+'"'),alias+' wrong canonical');
    assert.ok(sitemap.includes('<loc>'+origin+target+'</loc>'),target+' missing sitemap entry');
    assert.ok(!sitemap.includes('<loc>'+origin+path+'/'),alias+' in sitemap');
  }
});
test('retired Shopify URLs remain absent and are not sent to the home page',()=>{
  for(const path of retired){
    assert.ok(!Object.hasOwn(legacyPages,path+'/index.html'));
    assert.ok(!pages.has(path)&&!pages.has(path+'/index.html'));
    assert.ok(!sitemap.includes('<loc>'+origin+path));
  }
});
test('accessibility statement is canonical, indexable and linked from the home page',()=>{
  const html=pages.get('accessibility.html');
  assert.ok(html.includes('rel="canonical" href="'+origin+'accessibility.html"'));
  assert.doesNotMatch(html,/<meta\\b[^>]*name="robots"[^>]*content="[^"]*noindex/i);
  assert.ok(sitemap.includes('<loc>'+origin+'accessibility.html</loc>'));
  assert.ok(pages.get('index.html').includes('href="./accessibility.html"'));
  assert.equal(legacyPages['products/home-wi-fi-health-check/index.html'],'wifi-printers-device-setup.html');
});
