import assert from 'node:assert/strict';
import {setTimeout as wait} from 'node:timers/promises';
import {legacyPages} from './legacy-pages.mjs';

const origin = 'https://bytova.co.uk/';
const canonicalOf = target => '<link rel="canonical" href="'+origin+target+'">';
async function get(path, options={}) {
  return fetch(new URL(path,origin), {signal:AbortSignal.timeout(15000), ...options});
}
async function verify() {
  const sitemap = await get('sitemap.xml');
  assert.equal(sitemap.status,200);
  const xml = await sitemap.text();
  const urls = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
  const robots = await get('robots.txt');
  assert.equal(robots.status,200);
  assert.ok((await robots.text()).includes('Sitemap: '+origin+'sitemap.xml'));
  assert.equal(urls.size,[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].length,'duplicate sitemap entry');
  const targets = new Map();
  async function verifyTarget(target) {
    if (!targets.has(target)) targets.set(target,(async()=>{
      assert.ok(urls.has(origin+target),target+' absent from sitemap');
      const page=await get(target,{redirect:'manual'});
      assert.equal(page.status,200,target);
      const html=await page.text();
      assert.ok(html.includes(canonicalOf(target)),target+' incorrect canonical');
      assert.doesNotMatch(html,/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i,target+' noindex');
    })());
    return targets.get(target);
  }
  const aliases=Object.entries(legacyPages);
  for(let i=0;i<aliases.length;i+=6){
    await Promise.all(aliases.slice(i,i+6).map(async ([file,target])=>{
      const alias=file.replace(/\/index\.html$/,'');
      const response=await get(alias,{redirect:'manual'});
      assert.ok([301,308].includes(response.status),alias+' initial '+response.status);
      assert.equal(new URL(response.headers.get('location'),origin).href,origin+alias+'/');
      const page=await get(alias+'/',{redirect:'manual'});
      assert.equal(page.status,200,alias+'/');
      assert.ok((await page.text()).includes(canonicalOf(target)),alias+' incorrect canonical');
      assert.ok(!urls.has(origin+alias+'/'),alias+' must not be in sitemap');
      await verifyTarget(target);
    }));
  }
  await verifyTarget('cyber-protect-online-charity-donations.html');
  const charity=await get('charity-it-support.html');
  assert.equal(charity.status,200);
  assert.ok((await charity.text()).includes('href="./cyber-protect-online-charity-donations.html"'));
  const queryAlias=await get('products/one-to-one-technology-lesson?_pos=1&_sid=961f4648e&_ss=r');
  assert.equal(queryAlias.status,200,'historic query variant');
  assert.ok((await queryAlias.text()).includes(canonicalOf(legacyPages['products/one-to-one-technology-lesson/index.html'])));
  // 4 December Search Console: preserve legitimate query variants and real 404s.
  await verifyTarget('accessibility.html');
  const home=await get('');
  assert.equal(home.status,200);
  assert.ok((await home.text()).includes('href="./accessibility.html"'),'accessibility link missing from home');
  for(const slug of ["account-recovery-assistance","business-automation-setup-1","business-digital-audit","home-cctv-doorbell-setup","one-to-one-technology-lesson","small-business-it-support","virus-adware-browser-clean-up","windows-10-to-windows-11-upgrade-workbook","windows-safety-upgrade-check","etsy-shop-listing-seo"]){
    const path='products/'+slug;
    const response=await get(path+'?_pos=1');
    assert.equal(response.status,200,path+' query variant');
    assert.ok((await response.text()).includes(canonicalOf(legacyPages[path+'/index.html'])),path+' query canonical');
  }
  for(const [path,canonical] of [['book.html?service=remote-tech-help','book.html'],['project-enquiry.html?service=business-it','project-enquiry.html']]){
    const response=await get(path,{redirect:'manual'});
    assert.equal(response.status,200,path);
    assert.ok((await response.text()).includes(canonicalOf(canonical)),path+' query canonical');
  }
  for(const path of ["cart","search","cdn/shop/t/1/assets/product-form.js","customer_authentication/login","services/login_with_shop/authorize","policies/shipping-policy","pages/shipping-policy-old"]){
    const response=await get(path,{redirect:'manual'});
    assert.equal(response.status,404,path+' retired Shopify route should stay 404');
  }
  // December 7: test every distinct reported recoverable query URL, plus form parameters.
  const reportedQueries=[
  [
    "products/one-to-one-technology-lesson?_pos=1&_sid=961f4648e&_ss=r",
    null
  ],
  [
    "products/one-to-one-technology-lesson?_pos=1&_sid=2cc0383e5&_ss=r",
    null
  ],
  [
    "products/one-to-one-technology-lesson?variant=64253188342137",
    null
  ],
  [
    "products/virus-adware-browser-clean-up?jdgm_referral_location=widget&ref=judge.me&utm_campaign=judgeme-review-site&utm_medium=referral&utm_source=judgeme",
    null
  ],
  [
    "products/virus-adware-browser-clean-up?_pos=1&_sid=f3ec9e50c&_ss=r",
    null
  ],
  [
    "products/home-cctv-doorbell-setup?_pos=1&_sid=10539b2c4&_ss=r",
    null
  ],
  [
    "products/windows-10-to-windows-11-upgrade-workbook?_pos=1&_sid=448079388&_ss=r",
    null
  ],
  [
    "products/small-business-it-support?_pos=1&_sid=ee84fb1fc&_ss=r",
    null
  ],
  [
    "products/business-automation-setup-1?_pos=1&_sid=8eab8f782&_ss=r",
    null
  ],
  [
    "products/small-business-it-support?_pos=1&_sid=b04626386&_ss=r",
    null
  ],
  [
    "products/business-automation-setup-1?_pos=1&_sid=f280ad56b&_ss=r",
    null
  ],
  [
    "products/small-business-it-support?variant=64230426313081",
    null
  ],
  [
    "products/business-automation-setup-1?variant=64230431719801",
    null
  ],
  [
    "products/windows-safety-upgrade-check?_pos=1&_sid=24c17e5e4&_ss=r",
    null
  ],
  [
    "products/windows-safety-upgrade-check?variant=64230380503417",
    null
  ],
  [
    "products/business-digital-audit?_pos=1&_sid=65d9d0359&_ss=r",
    null
  ],
  [
    "products/business-digital-audit?variant=64230422020473",
    null
  ],
  [
    "products/business-digital-audit?_pos=1&_sid=ee2e2f057&_ss=r",
    null
  ],
  [
    "products/account-recovery-assistance?_pos=1&_sid=1243ab7ce&_ss=r",
    null
  ],
  [
    "products/account-recovery-assistance?variant=64253176152441",
    null
  ],
  [
    "products/windows-10-to-windows-11-upgrade-workbook?_pos=1&_sid=13ebab0b9&_ss=r",
    null
  ],
  [
    "book.html?service=computer-care-safety-check",
    "book.html"
  ],
  [
    "project-enquiry.html?service=website-fixes",
    "project-enquiry.html"
  ],
  [
    "book.html?service=setup-getting-started",
    "book.html"
  ],
  [
    "book.html?service=remote-tech-help",
    "book.html"
  ],
  [
    "project-enquiry.html?service=business-email&package=Business%20Email%20Setup",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=business-it&package=Business%20IT%20Health%20Check",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=websites&package=Small%20Business%20Website",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=website-fixes&package=Small%20Website%20Fix",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=marketing&package=Website%20Health%20%26%20SEO%20Audit",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=websites&package=One-page%20Business%20Website",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=storage",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=devices",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=ecommerce",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=repairs",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=marketing",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=transfer",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=repairs&funnel=repairs",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=business-it",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=websites&funnel=websites",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=ecommerce&funnel=ecommerce",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=upgrades",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=business-it&funnel=business-it",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=automation",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=marketing&funnel=marketing",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=websites",
    "project-enquiry.html"
  ],
  [
    "project-enquiry.html?service=automation&funnel=automation",
    "project-enquiry.html"
  ]
];
  for(let i=0;i<reportedQueries.length;i+=6){
    await Promise.all(reportedQueries.slice(i,i+6).map(async ([path,canonical])=>{
      const target=canonical||legacyPages[path.split('?')[0]+'/index.html'];
      assert.ok(target,path+' missing canonical mapping');
      const response=await get(path);
      assert.equal(response.status,200,path+' status');
      assert.equal(new URL(response.url).origin,new URL(origin).origin,path+' unexpected origin');
      assert.ok((await response.text()).includes(canonicalOf(target)),path+' wrong canonical');
      await verifyTarget(target);
    }));
  }
  const missing=await get('by-site-quality-check-missing-1127',{redirect:'manual'});
  assert.equal(missing.status,404);
  for(const url of urls) assert.doesNotMatch(url,/\/customer_authentication\/|\/services\/login_with_shop\/|\/cdn\/shop\/|\.atom$|\/search$|\/assets\/|[?#]/);
  console.log('Verified '+aliases.length+' historic aliases, '+targets.size+' canonical destinations, sitemap, robots and true 404.');
}
for(let attempt=1;;attempt++){
  try{await verify();break;}
  catch(error){if(attempt===5)throw error;console.warn(error.message);await wait(15000);}
}
