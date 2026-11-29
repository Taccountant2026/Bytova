import assert from 'node:assert/strict';

const site = 'https://bytova.co.uk';
const portal = 'https://bytova.taccountant.chatgpt.site';

async function read(url) {
  const response = await fetch(url, {redirect:'manual', signal:AbortSignal.timeout(20000)});
  assert.equal(response.status, 200, url + ' returned ' + response.status);
  return response;
}

async function checkPage(path) {
  const url = site + path;
  const response = await read(url);
  assert.match(response.headers.get('strict-transport-security') || '', /max-age=[1-9]/i, url + ' HTTPS policy');
  const html = await response.text();
  assert.ok(html.includes('<link rel="canonical" href="' + url + '">'), url + ' canonical');
  assert.ok(html.includes('Content-Security-Policy'), url + ' security policy');
  if (path === '/book.html') {
    const config = JSON.parse(html.match(/<script id="booking-config" type="application\/json">(.*?)<\/script>/s)[1]);
    if (config.enabled) {
      for (const key of ['remote-help','setup','care']) {
        const route = portal + '/book-service?service=' + key;
        assert.ok(html.includes('href="' + route + '"'), 'Missing booking link for ' + key);
      }
    } else {
      assert.ok(config.services.every(service => service.route.startsWith('mailto:')), 'Email fallback');
    }
  }
}

async function checkPortal() {
  const availability = await (await read(portal + '/api/availability')).json();
  assert.ok(['A','B','C'].includes(availability.mode), 'Unexpected operating mode');
  assert.equal(typeof availability.directBooking, 'boolean', 'Booking availability');
  const shop = await (await read(portal + '/api/shop/availability')).json();
  assert.equal(typeof shop.digital, 'boolean', 'Digital sales status');
  assert.equal(typeof shop.plans, 'boolean', 'Subscription status');
  await read(portal + '/portal/shop');
}

await Promise.all(['/', '/book.html', '/digital-toolkits.html', '/professional-portfolio.html'].map(checkPage).concat(checkPortal()));
console.log('Public pages, booking routes, HTTPS policy and customer shop verified.');
