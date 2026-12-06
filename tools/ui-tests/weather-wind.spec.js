// Weather page: the wind & UV widget reads wind and UV from the shared forecast request, and the forecast's
// 'daily5' mode stops at five days.
const { test, expect } = require('@playwright/test');

const days = ['2026-01-01', '2026-01-02', '2026-01-03', '2026-01-04', '2026-01-05', '2026-01-06', '2026-01-07'];
const FORECAST = (current) => ({
  current: { temperature_2m: 12, apparent_temperature: 10, weather_code: 0, is_day: 1, ...current },
  hourly: { time: [], temperature_2m: [], weather_code: [], precipitation_probability: [], is_day: [] },
  daily: { time: days, weather_code: days.map(() => 0), temperature_2m_max: days.map(() => 15), temperature_2m_min: days.map(() => 5) },
});

async function open(page, widgets, { unit = 'celsius', current = { wind_speed_10m: 32.2, wind_direction_10m: 90, wind_gusts_10m: 50, uv_index: 6.4 } } = {}) {
  page.asked = [];
  await page.route('https://api.open-meteo.com/**', (route) => { page.asked.push(route.request().url()); return route.fulfill({ json: FORECAST(current) }); });
  await page.goto('/panel/style.css');
  await page.evaluate(([widgets, unit]) => {
    localStorage.clear();
    localStorage.setItem('pb-demo-config', JSON.stringify({
      night: { enabled: false }, rules: [], shortcuts: [], display: { idleReturnSec: 0 },
      weather: { city: 'Testville', lat: 1.5, lon: 2.5, unit, model: '' },
      pages: [{ id: 'one', title: 'One', widgets }],
    }));
  }, [widgets, unit]);
  await page.goto('/panel/');
}

const WIND = [{ id: 'wi', type: 'wind', x: 0, y: 0, w: 6, h: 3, options: {} }];

test('wind speed, gusts, direction and the UV band', async ({ page }) => {
  await open(page, WIND);
  await expect(page.locator('.wi-v')).toHaveText('32 km/h');
  await expect(page.locator('.wi-g')).toContainText('50 km/h');
  await expect(page.locator('.wi-uv')).toHaveText('UV 6 · High');
  expect(await page.locator('.wi-dir').evaluate((e) => e.style.transform)).toBe('rotate(90deg)');
  expect(page.asked.some((u) => u.includes('wind_gusts_10m') && u.includes('uv_index'))).toBe(true);
});

test('Fahrenheit users get mph', async ({ page }) => {
  await open(page, WIND, { unit: 'fahrenheit' });
  await expect(page.locator('.wi-v')).toHaveText('20 mph');
});

test('a forecast without wind says so instead of showing NaN', async ({ page }) => {
  await open(page, WIND, { current: {} });
  await expect(page.locator('.wi-v')).toHaveText('—');
  await expect(page.locator('.wi-dir')).toBeHidden();
  expect(await page.locator('.wi-uv').textContent()).toBe('');
});

test('the 5-day forecast stops at five days', async ({ page }) => {
  await open(page, [{ id: 'fc', type: 'forecast', x: 0, y: 0, w: 12, h: 3, options: { mode: 'daily5' } }]);
  await expect(page.locator('.fc-i')).toHaveCount(5);
  await expect(page.locator('.w-title').first()).toContainText('5-day forecast');
});
