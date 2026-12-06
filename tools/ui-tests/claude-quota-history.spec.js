const { test, expect } = require('@playwright/test');

// The Claude card lists its finished windows per limit: 🔥 hit the limit (≥95 %), ✅ used without hitting it, 💤 under 30 %.
// The running window is not part of the history.
const NOW = Date.now();
const quotas = {
  providers: [{ id: 'claude', name: 'Claude', plan: 'Max', updatedAt: NOW, limits: [{ label: '5-hour session', percent: 20, resetsAt: NOW + 3600e3 }] }],
  claudeHistory: [
    { label: '5-hour session', percent: 100, resetsAt: NOW - 20 * 3600e3 },
    { label: '5-hour session', percent: 50, resetsAt: NOW - 10 * 3600e3 },
    { label: '5-hour session', percent: 10, resetsAt: NOW - 5 * 3600e3 },
    { label: '5-hour session', percent: 20, resetsAt: NOW + 3600e3 },
    { label: 'Weekly', percent: 12, resetsAt: NOW - 86400e3 },
  ],
  claudeLogs: { totalTokens: 1_000_000, hitPercent: 91.4, missTokens: 120_000, misses: 3, subagentTokens: 250_000,
    models: [{ model: 'claude-opus-5-5', tokens: 900_000 }, { model: 'claude-haiku-5-5', tokens: 100_000 }],
    wasteByProject: [{ project: 'api-gateway', tokens: 120_000 }] },
};

test('the Claude card shows burned, saved and underused windows per limit', async ({ page }) => {
  await page.setViewportSize({ width: 780, height: 420 });
  await page.goto('/panel/style.css');
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('pb-demo-config', JSON.stringify({ night: { enabled: false }, shortcuts: [], display: { idleReturnSec: 0 },
      pages: [{ id: 'q', title: 'Quotas', widgets: [{ id: 'q1', type: 'quotas', x: 0, y: 0, w: 12, h: 6, options: { providers: ['claude'] } }] }] }));
  });
  await page.goto('/panel/');
  await expect(page.locator('.w-quotas')).toHaveCount(1);
  await page.evaluate(async (q) => {
    const { D, emit } = await import('/panel/main.js');
    D.quotas = q;
    emit('quotas');
  }, quotas);
  const rows = page.locator('.q-hist');
  await expect(rows).toHaveCount(2);
  await expect(rows.nth(0).locator('i')).toHaveCount(3);
  await expect(rows.nth(0).locator('i.q-hist-burn')).toHaveCount(1);
  await expect(rows.nth(0).locator('i.q-hist-ok')).toHaveCount(1);
  await expect(rows.nth(0).locator('i.q-hist-idle')).toHaveCount(1);
  await expect(rows.nth(1).locator('i.q-hist-idle')).toHaveCount(1);
  const card = page.locator('.q-card');
  await expect(card).toContainText('Cache hit 91%');
  await expect(card).toContainText('Context re-sent 3× · 120.0k');
  await expect(card).toContainText('api-gateway 120.0k');
  await expect(card).toContainText('Subagents 25%');
  await expect(card).toContainText('opus-5-5 90% · haiku-5-5 10%');
  // a wide card puts the rows beside the rings, not under them
  const ring = await page.locator('.q-body .q-rings').boundingBox();
  const side = await page.locator('.q-side').boundingBox();
  expect(side.x).toBeGreaterThanOrEqual(ring.x + ring.width);
  await page.screenshot({ path: 'test-results/claude-quota-card.png' });
});
