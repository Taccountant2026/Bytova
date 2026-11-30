import test from 'node:test';
import assert from 'node:assert/strict';
import {legacyPages} from '../scripts/legacy-pages.mjs';
const groups={
  "redirects": [
    "/products/one-to-one-technology-lesson",
    "/products/motion-sensor-smart-security-setup",
    "/pages/business-it-support",
    "/pages/refund-and-cancellation-policy",
    "/pages/printer-email-help",
    "/blogs/bytova-home-advice/5-signs-your-small-business-needs-it-support-but-you-havent-realised-yet",
    "/pages/advice-centre",
    "/products/photos-files-backup-setup",
    "/pages/home-support",
    "/pages/terms-of-service",
    "/pages/cookie-policy",
    "/pages/faqs",
    "/pages/digital-growth",
    "/products/windows-safety-upgrade-check",
    "/policies/privacy-policy",
    "/pages/online-safety-help",
    "/products/family-online-safety-setup",
    "/products/same-day-remote-computer-help",
    "/pages/legal-notice",
    "/collections/home-support",
    "/products/digital-foundations-package-1",
    "/pages/business-services",
    "/products/new-phone-or-tablet-setup",
    "/blogs/bytova-home-advice/remote-it-support-what-it-is-and-how-it-works",
    "/pages/get-help",
    "/pages/support",
    "/products/business-digital-audit",
    "/pages/about",
    "/blogs/bytova-home-advice/introducing-retroreplay-uk-my-sister-store",
    "/policies/legal-notice",
    "/products/smart-device-setup",
    "/pages/new-device-setup",
    "/pages/remote-support-policy",
    "/products/new-computer-setup-transfer",
    "/collections/all",
    "/pages/contact",
    "/pages/accessibility-statement",
    "/policies/contact-information",
    "/products/computer-buying-advice",
    "/products/marketplace-starter-package",
    "/pages/business-automation",
    "/blogs/bytova-home-advice/how-to-speed-up-a-slow-windows-computer-without-spending-a-penny",
    "/blogs/bytova-business-insights/digital-checklist-new-small-business-uk",
    "/blogs/bytova-home-advice/why-is-my-laptop-so-slow-5-common-causes-and-how-to-fix-them",
    "/products/ebay-listing-optimisation",
    "/products/smart-tv-streaming-setup",
    "/blogs/bytova-home-advice/how-to-spot-a-fake-virus-pop-up-and-what-to-do",
    "/pages/wifi-internet-help",
    "/products/virus-adware-browser-clean-up",
    "/blogs/bytova-home-advice/what-is-business-automation-and-is-it-right-for-your-small-business",
    "/blogs/bytova-home-advice/how-to-keep-your-email-account-safe-and-secure",
    "/blogs/bytova-home-advice/why-your-printer-refuses-to-work-and-how-to-actually-fix-it",
    "/products/home-cctv-doorbell-setup",
    "/products/etsy-shop-listing-seo",
    "/products/windows-10-to-windows-11-upgrade-workbook",
    "/products/small-business-digital-foundations-kit",
    "/products/printer-and-email-support",
    "/products/starter-business-website",
    "/products/small-business-it-support",
    "/products/account-recovery-assistance",
    "/products/business-automation-setup-1",
    "/products/fake-virus-pop-up-scam-check",
    "/products/complete-pc-speed-up-guide",
    "/blogs/bytova-home-advice/how-to-set-up-a-professional-email-address-not-gmail",
    "/pages/computer-help",
    "/blogs/bytova-home-advice/what-to-do-if-you-see-a-virus-warning-on-your-screen",
    "/blogs/bytova-home-advice/5-signs-your-computer-is-about-to-fail-and-what-to-do",
    "/blogs/bytova-home-advice/is-windows-10-still-safe-2026",
    "/blogs/bytova-home-advice/how-to-set-up-a-new-laptop-without-losing-your-old-files",
    "/blogs/bytova-home-advice/setting-up-a-new-phone-do-these-5-things-first",
    "/pages/printer-help"
  ],
  "notfound": [
    "/cart",
    "/search",
    "/pages/how-it-works",
    "/pages/pc-speed-help",
    "/products/one-to-one-technology-lesson?_pos=1&_sid=961f4648e&_ss=r",
    "/blogs/bytova-business-insights/5-signs-your-small-business-needs-it-support",
    "/products/one-to-one-technology-lesson?_pos=1&_sid=2cc0383e5&_ss=r",
    "/pages/mobile-tablet-help",
    "/products/one-to-one-technology-lesson?variant=64253188342137",
    "/blogs/bytova-home-advice/the-ultimate-guide-to-backing-up-your-photos-and-files",
    "/products/virus-adware-browser-clean-up?jdgm_referral_location=widget&ref=judge.me&utm_campaign=judgeme-review-site&utm_medium=referral&utm_source=judgeme",
    "/policies/shipping-policy",
    "/products/virus-adware-browser-clean-up?_pos=1&_sid=f3ec9e50c&_ss=r",
    "/policies/subscription-policy",
    "/blogs/bytova-home-advice/why-is-my-internet-slow-a-plain-english-guide",
    "/pages/privacy-policy",
    "/pages/discuss-your-business-needs",
    "/products/router-installation-wifi-repair",
    "/products/bytova-home-support-plan",
    "/blogs/bytova-home-advice/the-5-best-free-security-tools-every-pc-should-have",
    "/products/home-cctv-doorbell-setup?_pos=1&_sid=10539b2c4&_ss=r",
    "/blogs/bytova-home-advice/windows-11-should-you-upgrade-an-honest-answer",
    "/blogs/bytova-home-advice/how-to-keep-your-home-wi-fi-secure-in-2026",
    "/blogs/bytova-home-advice/how-to-spot-a-scam-email-in-30-seconds",
    "/products/windows-10-to-windows-11-upgrade-workbook?_pos=1&_sid=448079388&_ss=r",
    "/collections/business-services",
    "/products/small-business-it-support?_pos=1&_sid=ee84fb1fc&_ss=r",
    "/products/business-automation-setup-1?_pos=1&_sid=8eab8f782&_ss=r",
    "/products/small-business-it-support?_pos=1&_sid=b04626386&_ss=r",
    "/blogs/bytova-business-insights/do-small-businesses-really-need-it-support-heres-what-most-owners-get-wrong",
    "/products/business-automation-setup-1?_pos=1&_sid=f280ad56b&_ss=r",
    "/products/small-business-it-support?variant=64230426313081",
    "/products/business-automation-setup-1?variant=64230431719801",
    "/products/windows-safety-upgrade-check?_pos=1&_sid=24c17e5e4&_ss=r",
    "/products/windows-safety-upgrade-check?variant=64230380503417",
    "/cdn/shop/t/1/assets/product-form.js?v=156247955454460663281786396195",
    "/products/business-digital-audit?_pos=1&_sid=65d9d0359&_ss=r",
    "/products/business-digital-audit?variant=64230422020473",
    "/products/business-digital-audit?_pos=1&_sid=ee2e2f057&_ss=r",
    "/products/account-recovery-assistance?_pos=1&_sid=1243ab7ce&_ss=r",
    "/products/account-recovery-assistance?variant=64253176152441",
    "/blogs/bytova-home-advice/why-is-my-laptop-so-slow",
    "/collections/small-business-toolkits",
    "/blogs/bytova-home-advice/how-to-speed-up-a-slow-windows-pc",
    "/blogs/news/how-to-speed-up-a-slow-windows-pc",
    "/pages/about-bytova",
    "/blogs/news/what-to-do-if-you-see-a-virus-warning-on-your-screen",
    "/blogs/news",
    "/blogs/news/5-signs-your-small-business-needs-it-support",
    "/pages/online-safety",
    "/collections/frontpage",
    "/pages/wifi-and-printer-help",
    "/collections/home-technology-guides",
    "/blogs/bytova-home-advice/new-laptop-setup-checklist",
    "/products/monthly-digital-growth-support",
    "/blogs/bytova-home-advice/how-to-set-up-new-computer",
    "/products/windows-10-to-11-upgrade-workbook",
    "/blogs/bytova-home-advice/how-to-improve-wi-fi-around-your-home",
    "/blogs/bytova-business-insights/how-to-audit-your-business-website",
    "/blogs/bytova-business-insights/local-seo-checklist-uk-businesses",
    "/blogs/bytova-home-advice/what-to-do-if-email-hacked",
    "/blogs/bytova-home-advice/how-remote-support-works-safely",
    "/products/digital-foundations-package",
    "/customer_authentication/login?return_to=/blogs/bytova-home-advice/the-simple-backup-habit-that-could-save-your-photos-forever&marketing_consent=false&acr_values=provider:shop&locale=en&region_country=GB",
    "/customer_authentication/login?return_to=/pages/get-help&marketing_consent=false&acr_values=provider:shop&locale=en&region_country=GB",
    "/customer_authentication/login?return_to=/pages/websites-shopify&marketing_consent=false&acr_values=provider:shop&locale=en&region_country=GB",
    "/customer_authentication/login?return_to=/blogs/bytova-home-advice/why-is-my-laptop-so-slow-5-common-causes-and-how-to-fix-them&marketing_consent=false&acr_values=provider:shop&locale=en&region_country=GB",
    "/services/login_with_shop/authorize?analytics_context=loginWithShopEmbed&analytics_trace_id=5bd00c59-166e-4b64-9968-5b5de6de3dcd&compact_layout=true&flow=embed&flow_version=account_menu&locale=en&preact=true&redirect_uri=https://bytova.co.uk&response_mode=web_message&response_type=id_token&scope=openid email:verified pay:session_token profile shop:account_uuid&storefront_domain=https://bytova.co.uk&target_origin=https://bytova.co.uk&ux_mode=redirect&ux_role=prompt",
    "/services/login_with_shop/authorize?analytics_context=loginWithShopEmbed&analytics_trace_id=46bc63ff-5fdc-4bf5-a491-e6bfeeda92c7&compact_layout=true&flow=embed&flow_version=account_menu&locale=en&preact=true&redirect_uri=https://bytova.co.uk&response_mode=web_message&response_type=id_token&scope=openid email:verified pay:session_token profile shop:account_uuid&storefront_domain=https://bytova.co.uk&target_origin=https://bytova.co.uk&ux_mode=redirect&ux_role=prompt",
    "/services/login_with_shop/authorize?analytics_context=loginWithShopEmbed&analytics_trace_id=e3cbe166-2e4c-4902-b7fb-3ae5b705a8b7&compact_layout=true&flow=embed&flow_version=account_menu&locale=en&preact=true&redirect_uri=https://bytova.co.uk&response_mode=web_message&response_type=id_token&scope=openid email:verified pay:session_token profile shop:account_uuid&storefront_domain=https://bytova.co.uk&target_origin=https://bytova.co.uk&ux_mode=redirect&ux_role=prompt",
    "/services/login_with_shop/authorize?analytics_context=loginWithShopEmbed&analytics_trace_id=7d61186b-6b49-4234-8979-70563bf02127&compact_layout=true&flow=embed&flow_version=account_menu&locale=en&preact=true&redirect_uri=https://bytova.co.uk&response_mode=web_message&response_type=id_token&scope=openid email:verified pay:session_token profile shop:account_uuid&storefront_domain=https://bytova.co.uk&target_origin=https://bytova.co.uk&ux_mode=redirect&ux_role=prompt"
  ],
  "canonicals": [
    "/products/one-to-one-technology-lesson/",
    "/products/motion-sensor-smart-security-setup/",
    "/pages/business-it-support/",
    "/pages/refund-and-cancellation-policy/",
    "/blogs/bytova-home-advice/5-signs-your-small-business-needs-it-support-but-you-havent-realised-yet/",
    "/pages/advice-centre/",
    "/products/photos-files-backup-setup/",
    "/pages/home-support/",
    "/pages/terms-of-service/",
    "/pages/cookie-policy/",
    "/pages/faqs/",
    "/pages/digital-growth/",
    "/products/windows-safety-upgrade-check/",
    "/policies/privacy-policy/",
    "/pages/online-safety-help/",
    "/products/family-online-safety-setup/",
    "/products/same-day-remote-computer-help/",
    "/pages/legal-notice/",
    "/collections/home-support/",
    "/products/digital-foundations-package-1/",
    "/pages/business-services/",
    "/products/new-phone-or-tablet-setup/",
    "/blogs/bytova-home-advice/remote-it-support-what-it-is-and-how-it-works/",
    "/pages/get-help/",
    "/pages/support/",
    "/products/business-digital-audit/",
    "/pages/about/",
    "/blogs/bytova-home-advice/introducing-retroreplay-uk-my-sister-store/",
    "/policies/legal-notice/",
    "/products/smart-device-setup/",
    "/pages/new-device-setup/",
    "/pages/remote-support-policy/",
    "/products/new-computer-setup-transfer/",
    "/pages/contact/",
    "/pages/accessibility-statement/",
    "/products/computer-buying-advice/",
    "/pages/business-automation/",
    "/blogs/bytova-home-advice/how-to-speed-up-a-slow-windows-computer-without-spending-a-penny/",
    "/blogs/bytova-business-insights/digital-checklist-new-small-business-uk/",
    "/blogs/bytova-home-advice/why-is-my-laptop-so-slow-5-common-causes-and-how-to-fix-them/",
    "/products/ebay-listing-optimisation/",
    "/products/smart-tv-streaming-setup/",
    "/blogs/bytova-home-advice/how-to-spot-a-fake-virus-pop-up-and-what-to-do/",
    "/blogs/bytova-home-advice/what-is-business-automation-and-is-it-right-for-your-small-business/",
    "/blogs/bytova-home-advice/how-to-keep-your-email-account-safe-and-secure/",
    "/blogs/bytova-home-advice/why-your-printer-refuses-to-work-and-how-to-actually-fix-it/",
    "/products/home-cctv-doorbell-setup/",
    "/products/etsy-shop-listing-seo/",
    "/products/windows-10-to-windows-11-upgrade-workbook/",
    "/products/small-business-digital-foundations-kit/",
    "/products/printer-and-email-support/",
    "/products/starter-business-website/",
    "/products/small-business-it-support/",
    "/products/account-recovery-assistance/",
    "/products/business-automation-setup-1/",
    "/products/fake-virus-pop-up-scam-check/",
    "/products/complete-pc-speed-up-guide/",
    "/blogs/bytova-home-advice/how-to-set-up-a-professional-email-address-not-gmail/",
    "/pages/computer-help/",
    "/blogs/bytova-home-advice/what-to-do-if-you-see-a-virus-warning-on-your-screen/",
    "/blogs/bytova-home-advice/5-signs-your-computer-is-about-to-fail-and-what-to-do/",
    "/blogs/bytova-home-advice/is-windows-10-still-safe-2026/",
    "/blogs/bytova-home-advice/how-to-set-up-a-new-laptop-without-losing-your-old-files/",
    "/blogs/bytova-home-advice/setting-up-a-new-phone-do-these-5-things-first/",
    "/pages/printer-help/",
    "/project-enquiry.html?service=business-email&package=Business Email Setup",
    "/project-enquiry.html?service=business-it&package=Business IT Health Check",
    "/project-enquiry.html?service=websites&package=Small Business Website",
    "/project-enquiry.html?service=website-fixes&package=Small Website Fix",
    "/project-enquiry.html?service=marketing&package=Website Health %26 SEO Audit",
    "/project-enquiry.html?service=websites&package=One-page Business Website",
    "/book.html?service=computer-care-safety-check",
    "/project-enquiry.html?service=storage",
    "/project-enquiry.html?service=devices",
    "/project-enquiry.html?service=ecommerce",
    "/book.html?service=remote-tech-help",
    "/book.html?service=setup-getting-started",
    "/project-enquiry.html?service=repairs",
    "/project-enquiry.html?service=marketing",
    "/project-enquiry.html?service=transfer",
    "/project-enquiry.html?service=repairs&funnel=repairs",
    "/project-enquiry.html?service=business-it",
    "/project-enquiry.html?service=websites&funnel=websites",
    "/project-enquiry.html?service=ecommerce&funnel=ecommerce",
    "/project-enquiry.html?service=upgrades",
    "/project-enquiry.html?service=business-it&funnel=business-it",
    "/project-enquiry.html?service=automation",
    "/project-enquiry.html?service=marketing&funnel=marketing",
    "/project-enquiry.html?service=websites",
    "/project-enquiry.html?service=automation&funnel=automation",
    "/products/windows-10-to-windows-11-upgrade-workbook?_pos=1&_sid=13ebab0b9&_ss=r"
  ],
  "crawled": [
    "/technology-tuition.html",
    "/pages/printer-email-help/",
    "/assets/security/downloads/incident-record-template.json",
    "/cdn/shop/t/1/assets/overflow-list.js?v=46858356770684902511786396195",
    "/agents.md",
    "/collections/business-services.atom",
    "/blogs/bytova-home-advice.atom",
    "/blogs/news.atom",
    "/collections/home-support.atom",
    "/products/etsy-shop-listing-seo?_pos=1&_sid=07775fffd&_ss=r",
    "/products/etsy-shop-listing-seo?_pos=1&_sid=e40b05e60&_ss=r",
    "/products/etsy-shop-listing-seo?variant=64273348428153",
    "/blogs/bytova-business-insights.atom"
  ]
};
const origin='https://bytova.co.uk';
const base=new URL(origin);
const retired=new Set(['/cart','/search','/policies/shipping-policy','/customer_authentication/login','/services/login_with_shop/authorize','/cdn/shop/t/1/assets/product-form.js','/cdn/shop/t/1/assets/overflow-list.js','/collections/business-services.atom','/blogs/bytova-home-advice.atom','/blogs/news.atom','/collections/home-support.atom','/blogs/bytova-business-insights.atom']);
const href=(p)=>new URL(p,origin).href;
const attr=(tag,name)=>tag.match(new RegExp('\\b'+name+'\\s*=\\s*["\']([^"\']+)["\']','i'))?.[1]||'';
async function fetchPage(input){
 let url=href(input), chain=[];
 for(let i=0;i<7;i++){
  if(new URL(url).origin!==origin)throw Error('Unexpected external redirect: '+url);
  let response;
  for(let j=0;j<2;j++){
   try{response=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(9000),headers:{'user-agent':'Bytova-Owner-SEO-Audit/1.0'}});if(response.status<500&&response.status!==429)break;}catch(e){if(j===1)throw e;}
   await new Promise(r=>setTimeout(r,350));
  }
  const status=response.status;
  chain.push(status);
  if([301,302,303,307,308].includes(status)){
   const loc=response.headers.get('location');await response.body?.cancel();if(!loc)throw Error('Redirect missing location');
   url=new URL(loc,url).href;continue;
  }
  const body=await response.text();
  const canonicalTag=[...body.matchAll(/<link\b[^>]*>/gi)].map(m=>m[0]).find(t=>attr(t,'rel').toLowerCase()==='canonical');
  const robotsTag=[...body.matchAll(/<meta\b[^>]*>/gi)].map(m=>m[0]).find(t=>attr(t,'name').toLowerCase()==='robots');
  const canonical=canonicalTag?new URL(attr(canonicalTag,'href'),url).href:null;
  const robots=(robotsTag?attr(robotsTag,'content'):'')+' '+(response.headers.get('x-robots-tag')||'');
  return {status,chain,url,canonical,robots,body,type:response.headers.get('content-type')||''};
 }
 throw Error('Redirect loop or chain too long');
}
function expected(p){const u=new URL(p,origin);const path=u.pathname; if(retired.has(path))return {kind:'retired'};if(path==='/agents.md')return {kind:'optional'};if(path.endsWith('.json'))return {kind:'asset'};const alias=path.replace(/^\//,'').replace(/\/$/,'')+'/index.html'; const target=legacyPages[alias];if(target)return {kind:'canonical',canonical:href('/'+target)};return {kind:'canonical',canonical:href(path)};}
async function audit(p,category){
 const e=expected(p);try{
  const a=await fetchPage(p);let verdict='ok',reason='';
  if(e.kind==='retired'){if(![404,410].includes(a.status)){verdict='review';reason='Retired path returned '+a.status;}}
  else if(e.kind==='optional'){if(![200,404,410].includes(a.status)){verdict='fail';reason='Unexpected status';}}
  else if(a.status!==200){verdict='fail';reason='Expected 200';}
  else if(e.kind==='asset'){try{JSON.parse(a.body)}catch{verdict='fail';reason='Invalid JSON';}}
  else if(a.canonical!==e.canonical){verdict='fail';reason='Unexpected canonical, expected '+e.canonical;}
  else if(/noindex/i.test(a.robots)){verdict='fail';reason='Unexpected noindex';}
  else if(/<title>[^<]*(?:Page Not Found|404 Not Found)/i.test(a.body)){verdict='fail';reason='Soft 404';}
  else if(category==='sitemap'&&a.chain.length!==1){verdict='fail';reason='Sitemap URL redirects';}
  return {category,p,kind:e.kind,status:a.status,chain:a.chain,canonical:a.canonical,verdict,reason};
 }catch(err){return {category,p,kind:e.kind,verdict:'fail',reason:String(err)};}
}
test('One-time live production coverage audit', {skip:process.env.GITHUB_WORKFLOW!=='Site quality checks',timeout:240000},async()=>{
 const sitemap=await fetchPage('/sitemap.xml');
 const urls=[...sitemap.body.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
 const robot=await fetchPage('/robots.txt');
 const items=[...Object.entries(groups).flatMap(([c,paths])=>paths.map(p=>[p,c])),...urls.map(p=>[p,'sitemap'])];
 const results=new Array(items.length);let next=0;
 await Promise.all(Array.from({length:8},async()=>{while(next<items.length){const i=next++;results[i]=await audit(...items[i]);}}));
 for(const r of results) console.log('LIVE_URL '+JSON.stringify(r));
 const totals={};
 for(const r of results){const t=totals[r.category]??={total:0,ok:0,fail:0,review:0,status:{}};t.total++;t[r.verdict]++;t.status[r.status??'error']=(t.status[r.status??'error']||0)+1;}
 console.log('LIVE_SUMMARY '+JSON.stringify({totals,sitemapStatus:sitemap.status,robotsStatus:robot.status,robotsSitemap:robot.body.includes(origin+'/sitemap.xml'),sitemapCount:urls.length,problems:results.filter(r=>r.verdict!=='ok')}));
 assert.equal(sitemap.status,200);
 assert.ok(urls.length>0);
 assert.equal(robot.status,200);
 assert.ok(robot.body.includes(origin+'/sitemap.xml'));
 assert.equal(results.filter(r=>r.verdict==='fail').length,0);
});
