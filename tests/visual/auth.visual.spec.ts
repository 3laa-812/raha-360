import fs from 'node:fs';
import { expect, test } from '@playwright/test';

/**
 * Pixel comparison against the Figma frames.
 * Baselines: export each frame from Figma at 1x and save it as tests/visual/baseline/<name>.png.
 * A screen with no baseline is skipped, so this suite is safe to run before baselines exist.
 * To snapshot your own build instead (regression, not Figma), run with --update-snapshots.
 * The viewport equals the Figma frame size, so the two images are the same dimensions.
 */
const screens = [
  {
    name: 'doctor-login',
    node: '405:1551',
    path: '/ar/doctor/login',
    size: { width: 1280, height: 1024 },
  },
  {
    name: 'doctor-forgot-password',
    node: '405:1513',
    path: '/ar/doctor/forgot-password',
    size: { width: 1280, height: 1024 },
  },
  {
    name: 'doctor-otp-phone',
    node: '405:1612',
    path: '/ar/doctor/verify?method=phone',
    size: { width: 1280, height: 1024 },
  },
  {
    name: 'doctor-otp-email',
    node: '405:1638',
    path: '/ar/doctor/verify?method=email',
    size: { width: 1280, height: 1028 },
  },
  {
    name: 'admin-login',
    node: '439:51',
    path: '/ar/admin/login',
    size: { width: 1280, height: 1005 },
  },
  {
    name: 'admin-reset-password',
    node: '439:875',
    path: '/ar/admin/reset-password',
    size: { width: 1280, height: 877 },
    signIn: true,
  },
];

for (const s of screens) {
  test(`${s.name} matches Figma frame ${s.node}`, async ({ page }) => {
    const updating = ['all', 'changed'].includes(test.info().config.updateSnapshots);
    test.skip(
      !updating && !fs.existsSync(`tests/visual/baseline/${s.name}.png`),
      'no Figma baseline yet',
    );
    await page.setViewportSize(s.size);
    if (s.signIn) {
      await page.request.post('/api/auth/admin/login', {
        data: { email: 'new@raha360.com', password: 'Temp@123' },
      });
    }
    await page.clock.install({ time: new Date('2026-01-15T10:00:00Z') }); // freezes the OTP countdown at 00:30
    await page.goto(s.path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${s.name}.png`, {
      maxDiffPixelRatio: 0.02,
      animations: 'disabled',
      caret: 'hide',
    });
  });
}
