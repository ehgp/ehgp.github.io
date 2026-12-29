// @vitest-environment node
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../../public/theme-init.js', import.meta.url), 'utf8');

function load(cookie: string, deviceDark: boolean) {
  const attrs: Record<string, string> = {};
  const meta = { content: '' };
  const document = {
    cookie,
    documentElement: {
      setAttribute: (k: string, v: string) => void (attrs[k] = v),
      getAttribute: (k: string) => attrs[k],
    },
    querySelector: () => meta,
  };
  const window: Record<string, unknown> = {
    matchMedia: () => ({ matches: deviceDark, addEventListener() {} }),
    addEventListener() {},
  };
  runInNewContext(script, { window, document, location: { protocol: 'https:' } });
  return { attrs, document, toggle: window.toggleTheme as () => void };
}

test('a saved choice wins over the device', () => {
  expect(load('theme=light', true).attrs['data-theme']).toBe('light');
  expect(load('a=1; theme=dark', false).attrs['data-theme']).toBe('dark');
});

test('nothing saved or a junk value follows the device', () => {
  for (const cookie of ['', 'theme=blue', 'theme=darkish']) {
    expect(load(cookie, true).attrs['data-theme']).toBe('dark');
    expect(load(cookie, false).attrs['data-theme']).toBe('light');
  }
});

test('the toggle switches and saves for a year', () => {
  const page = load('', false);
  page.toggle();
  expect(page.attrs['data-theme']).toBe('dark');
  expect(page.document.cookie).toBe('theme=dark; Path=/; Max-Age=31536000; SameSite=Lax; Secure');
});
