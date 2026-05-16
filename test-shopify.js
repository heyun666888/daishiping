const https = require('https');

const postData = JSON.stringify({query: '{ shop { name } }'});

const options = {
  hostname: 'ultione-2.myshopify.com',
  port: 443,
  path: '/api/2024-01/graphql.json',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-Shopify-Storefront-Access-Token': 'atkn_b3c9681043287c1cce32e8dd004ed1b194c77c3638db49f4a901be9643c689f1',
    'Content-Length': Buffer.byteLength(postData)
  }
};

console.log('Testing Shopify API...');

const req = https.request(options, (res) => {
  console.log('Status:', res.statusCode);
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log('Response:', body);
  });
});

req.on('error', (e) => {
  console.error('Error:', e.message);
});

req.write(postData);
req.end();