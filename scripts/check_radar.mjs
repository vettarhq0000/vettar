/**
 * Vettar Automated Pricing Telemetry Bot (Zero Dependencies · Node 20+)
 * Runs on GitHub Actions every 6 hours to verify all 34 official pricing endpoints,
 * measure latency, extract pricing fingerprints, and detect real price drift.
 */

import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';

const TARGETS = [
  {
    "id": "chatgpt",
    "url": "https://openai.com/chatgpt/pricing/"
  },
  {
    "id": "claude",
    "url": "https://www.anthropic.com/pricing"
  },
  {
    "id": "gemini",
    "url": "https://one.google.com/about/google-ai-plans/"
  },
  {
    "id": "perplexity",
    "url": "https://www.perplexity.ai/pro"
  },
  {
    "id": "grok",
    "url": "https://x.ai/grok"
  },
  {
    "id": "deepseek",
    "url": "https://api-docs.deepseek.com/quick_start/pricing"
  },
  {
    "id": "notebooklm",
    "url": "https://notebooklm.google/"
  },
  {
    "id": "cursor",
    "url": "https://www.cursor.com/pricing"
  },
  {
    "id": "copilot",
    "url": "https://github.com/features/copilot/plans"
  },
  {
    "id": "windsurf",
    "url": "https://windsurf.com/pricing"
  },
  {
    "id": "bolt",
    "url": "https://bolt.new/pricing"
  },
  {
    "id": "lovable",
    "url": "https://lovable.dev/pricing"
  },
  {
    "id": "v0",
    "url": "https://v0.dev/pricing"
  },
  {
    "id": "replit",
    "url": "https://replit.com/pricing"
  },
  {
    "id": "midjourney",
    "url": "https://docs.midjourney.com/docs/plans"
  },
  {
    "id": "ideogram",
    "url": "https://ideogram.ai/pricing"
  },
  {
    "id": "flux",
    "url": "https://docs.bfl.ml/"
  },
  {
    "id": "firefly",
    "url": "https://www.adobe.com/products/firefly/plans.html"
  },
  {
    "id": "kittl",
    "url": "https://www.kittl.com/pricing"
  },
  {
    "id": "sora",
    "url": "https://openai.com/sora/"
  },
  {
    "id": "runway",
    "url": "https://runwayml.com/pricing"
  },
  {
    "id": "kling",
    "url": "https://klingai.com/"
  },
  {
    "id": "heygen",
    "url": "https://www.heygen.com/pricing"
  },
  {
    "id": "veo",
    "url": "https://deepmind.google/technologies/veo/"
  },
  {
    "id": "elevenlabs",
    "url": "https://elevenlabs.io/pricing"
  },
  {
    "id": "suno",
    "url": "https://suno.com/pricing"
  },
  {
    "id": "udio",
    "url": "https://www.udio.com/pricing"
  },
  {
    "id": "descript",
    "url": "https://www.descript.com/pricing"
  },
  {
    "id": "notion-ai",
    "url": "https://www.notion.com/pricing"
  },
  {
    "id": "n8n",
    "url": "https://n8n.io/pricing/"
  },
  {
    "id": "make",
    "url": "https://www.make.com/en/pricing"
  },
  {
    "id": "zapier",
    "url": "https://zapier.com/pricing"
  },
  {
    "id": "writesonic",
    "url": "https://writesonic.com/pricing"
  },
  {
    "id": "grammarly",
    "url": "https://www.grammarly.com/plans"
  }
];

const STATUS_FILE = 'radar-status.json';
const CONCURRENCY = 6;
const TIMEOUT_MS = 15000;

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function extractPricingFingerprint(html) {
  // Remove scripts, styles, SVGs, and HTML comments to avoid dynamic nonce churn
  const cleaned = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');

  // Extract unique currency / price mentions (e.g. $20, $19.99, $200)
  const priceMatches = cleaned.match(/\$\s?\d{1,4}(?:\.\d{1,2})?/g) || [];
  const normalizedPrices = [...new Set(
    priceMatches
      .map((p) => p.replace(/\s+/g, ''))
      .filter((p) => {
        const n = parseFloat(p.slice(1));
        return !Number.isNaN(n) && n >= 0 && n <= 2000;
      })
  )].sort((a, b) => parseFloat(a.slice(1)) - parseFloat(b.slice(1)));

  // Create deterministic SHA-256 fingerprint from detected prices (or page title fallback)
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const titleNorm = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim().slice(0, 120) : '';
  const basis = normalizedPrices.length > 0 ? normalizedPrices.join('|') : `NO_PRICE::${titleNorm}`;
  const priceHash = createHash('sha256').update(basis).digest('hex').slice(0, 16);

  return {
    priceHash,
    detectedPrices: normalizedPrices.slice(0, 8),
  };
}

async function checkTarget(target, prevItem) {
  const nowUtc = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
  const start = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(target.url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': USER_AGENT,
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });
    const latencyMs = Date.now() - start;

    if (res.ok) {
      const html = await res.text();
      const { priceHash, detectedPrices } = extractPricingFingerprint(html);

      // Detect drift only if we previously had a real verified scan with prices
      const hadPrevVerified =
        prevItem &&
        prevItem.checkState === 'verified' &&
        prevItem.detectedPrices &&
        prevItem.detectedPrices.length > 0 &&
        prevItem.priceHash;

      const driftDetected =
        Boolean(hadPrevVerified && detectedPrices.length > 0 && prevItem.priceHash !== priceHash);

      return {
        url: target.url,
        httpStatus: res.status,
        checkState: 'verified',
        latencyMs,
        priceHash,
        detectedPrices: detectedPrices.length > 0 ? detectedPrices : (prevItem?.detectedPrices || []),
        driftDetected,
        lastCheckedUtc: nowUtc,
        lastDriftUtc: driftDetected ? nowUtc : (prevItem?.lastDriftUtc || null),
      };
    }

    // WAF / Bot-shielded endpoints (403/429/503) — keep previous good fingerprint without crashing
    const isShielded = [401, 403, 429, 503].includes(res.status);
    return {
      url: target.url,
      httpStatus: res.status,
      checkState: isShielded ? 'shielded' : 'degraded',
      latencyMs,
      priceHash: prevItem?.priceHash || null,
      detectedPrices: prevItem?.detectedPrices || [],
      driftDetected: false,
      lastCheckedUtc: nowUtc,
      lastDriftUtc: prevItem?.lastDriftUtc || null,
    };
  } catch (err) {
    const latencyMs = Date.now() - start;
    return {
      url: target.url,
      httpStatus: 0,
      checkState: 'timeout',
      latencyMs,
      priceHash: prevItem?.priceHash || null,
      detectedPrices: prevItem?.detectedPrices || [],
      driftDetected: false,
      lastCheckedUtc: nowUtc,
      lastDriftUtc: prevItem?.lastDriftUtc || null,
      error: err?.name || 'FetchError',
    };
  } finally {
    clearTimeout(timer);
  }
}

async function runPool(items, limit, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx]);
    }
  }

  const workers = Array.from({ length: Math.min(limit, items.length) }, () => next());
  await Promise.all(workers);
  return results;
}

async function main() {
  let previous = { items: {} };
  if (existsSync(STATUS_FILE)) {
    try {
      previous = JSON.parse(await readFile(STATUS_FILE, 'utf-8'));
    } catch {
      previous = { items: {} };
    }
  }

  console.log(`[Vettar Bot] Scanning ${TARGETS.length} official AI pricing endpoints...`);
  const checked = await runPool(TARGETS, CONCURRENCY, (t) => checkTarget(t, previous.items?.[t.id]));

  const itemsMap = {};
  let verifiedOk = 0;
  let shielded = 0;
  let driftCount = 0;

  TARGETS.forEach((t, i) => {
    const r = checked[i];
    itemsMap[t.id] = r;
    if (r.checkState === 'verified') verifiedOk++;
    if (r.checkState === 'shielded') shielded++;
    if (r.driftDetected) driftCount++;
    console.log(
      `  - ${t.id.padEnd(12)} | HTTP ${String(r.httpStatus).padEnd(3)} | ${r.checkState.padEnd(8)} | ${String(r.latencyMs).padStart(4)}ms | drift=${r.driftDetected}`
    );
  });

  const payload = {
    schemaVersion: '2.2',
    generator: 'Vettar Telemetry Bot (GitHub Actions)',
    lastRunUtc: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
    summary: {
      totalTracked: TARGETS.length,
      verifiedOk,
      shielded,
      driftCount,
    },
    items: itemsMap,
  };

  await writeFile(STATUS_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf-8');
  console.log(`[Vettar Bot] Done. Verified=${verifiedOk}, Shielded=${shielded}, Drift=${driftCount}`);
}

main().catch((err) => {
  console.error('[Vettar Bot] Fatal error:', err);
  process.exit(1);
});
