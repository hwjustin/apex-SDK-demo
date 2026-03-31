import { ApexSDK } from 'apex-sdk';
import type { AdPayload } from 'apex-sdk';

const API_KEY = 'YOU_API_KEY'; // <-- Replace with your actual API key

async function main() {
  console.log('=== APEX SDK Test ===\n');

  // 1. Initialize SDK in test mode (skips whitelist check, no real private key needed)
  const apex = new ApexSDK({
    apiKey: API_KEY,
    testMode: true,
  });

  console.log('SDK initialized');
  console.log('Publisher address:', apex.address);
  console.log();

  // 2. Test getAd with a short query
  console.log('--- Test: short query ---');
  const ad1 = await apex.getAd({ query: 'running shoes' });
  printAd(ad1);

  // 3. Test getAd with a natural language query
  console.log('--- Test: natural language query ---');
  const ad2 = await apex.getAd({ query: 'Can you recommend me a new training shoe?' });
  printAd(ad2);

  // 4. Test getAd with topic
  console.log('--- Test: topic filter ---');
  const ad3 = await apex.getAd({ topic: 'travel' });
  printAd(ad3);

  // 5. Test getAd with categories
  console.log('--- Test: categories filter ---');
  const ad4 = await apex.getAd({ categories: ['health', 'fitness'] });
  printAd(ad4);

  // 6. Test getAd with no context
  console.log('--- Test: no context ---');
  const ad5 = await apex.getAd();
  printAd(ad5);

  console.log('=== All tests complete ===');
}

function printAd(ad: AdPayload | null) {
  if (!ad) {
    console.log('Result: null (no match)\n');
    return;
  }
  console.log('Campaign ID:', ad.campaignId.toString());
  console.log('Title:', ad.content.title);
  console.log('Description:', ad.content.description);
  console.log('URL:', ad.content.targetUrl);
  console.log('Category:', ad.category ?? '(none)');
  console.log('Relevance:', ad.relevanceScore ?? '(none)');
  console.log();
}

main().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
