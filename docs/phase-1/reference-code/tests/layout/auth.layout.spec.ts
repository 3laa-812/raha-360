import { expect, test, type Locator, type Page } from '@playwright/test';

/**
 * Pixel-level acceptance for docs/phase-1 (01 to 05). Every number below is read from Figma.
 * Runs in Arabic at 1280px, the size of the Figma frames. These tests FAIL until the design is matched.
 */
const size = async (l: Locator) => {
  const b = (await l.first().boundingBox())!;
  return { w: Math.round(b.width * 10) / 10, h: Math.round(b.height * 10) / 10 };
};
const css = (l: Locator, prop: string) =>
  l.first().evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);
const px = async (l: Locator, prop: string) => parseFloat(await css(l, prop));

/**
 * The centred card is found from the page title: the nearest ancestor with a border and rounded corners.
 * This does not depend on markup, so it works before and after the redesign.
 */
const cardInfo = (page: Page) =>
  page.evaluate(() => {
    for (let el = document.querySelector('h1')?.parentElement ?? null; el; el = el.parentElement) {
      const cs = getComputedStyle(el);
      if (parseFloat(cs.borderTopWidth) > 0 && parseFloat(cs.borderTopLeftRadius) >= 8) {
        return {
          width: Math.round(el.getBoundingClientRect().width * 10) / 10,
          borderColor: cs.borderTopColor,
        };
      }
    }
    return null;
  });
const cardWidth = async (page: Page) => (await cardInfo(page))?.width;
const cardBorder = async (page: Page) => (await cardInfo(page))?.borderColor;

const open = async (page: Page, path: string, height = 1024) => {
  await page.setViewportSize({ width: 1280, height });
  await page.goto(path);
};
const asAdmin = (page: Page) =>
  page.request.post('/api/auth/admin/login', {
    data: { email: 'new@raha360.com', password: 'Temp@123' },
  });

test('doctor login (405:1551)', async ({ page }) => {
  await open(page, '/ar/doctor/login');
  expect.soft((await size(page.locator('main > section'))).w, 'form panel 40%').toBe(512);
  expect.soft((await size(page.locator('main > aside'))).w, 'hero panel 60%').toBe(768);
  const hero = await css(page.locator('main > aside'), 'background-image');
  expect.soft(hero, 'gradient angle').toContain('135.36deg');
  expect.soft(hero, 'gradient start #086ED7').toContain('rgb(8, 110, 215)');
  expect.soft(hero, 'gradient end #054A8F').toContain('rgb(5, 74, 143)');
  expect
    .soft((await size(page.locator('input[autocomplete=username]'))).h, 'email input height')
    .toBe(48);
  expect
    .soft(
      (await size(page.locator('input[autocomplete=current-password]'))).h,
      'password input height',
    )
    .toBe(48);
  expect
    .soft(
      await css(page.locator('input[autocomplete=username]'), 'background-color'),
      'input fill #F8F9FC',
    )
    .toBe('rgb(248, 249, 252)');
  expect.soft((await size(page.locator('button[type=submit]'))).h, 'button height').toBe(48);
  expect
    .soft(await css(page.locator('button[type=submit]'), 'background-color'), 'button fill #086ED7')
    .toBe('rgb(8, 110, 215)');
  expect.soft(await px(page.locator('h1'), 'font-size'), 'title 24px').toBe(24);
});

test('doctor forgot password (405:1513)', async ({ page }) => {
  await open(page, '/ar/doctor/forgot-password');
  expect.soft((await size(page.locator('main > section'))).w, 'form panel').toBe(640);
  expect.soft((await size(page.locator('main > aside'))).w, 'illustration panel').toBe(640);
  expect
    .soft(await css(page.locator('main > aside'), 'background-color'), 'panel fill #F2F4F6')
    .toBe('rgb(242, 244, 246)');
  expect.soft((await size(page.locator('input[type=email]'))).h, 'input height').toBe(48);
  expect
    .soft(await css(page.locator('input[type=email]'), 'background-color'), 'input fill white')
    .toBe('rgb(255, 255, 255)');
  expect.soft((await size(page.locator('button[type=submit]'))).h, 'button height').toBe(48);
});

test('doctor OTP phone (405:1612)', async ({ page }) => {
  await open(page, '/ar/doctor/verify?method=phone');
  expect
    .soft(await css(page.locator('main'), 'background-color'), 'page fill #F7F8FA')
    .toBe('rgb(247, 248, 250)');
  expect.soft(await cardWidth(page), 'card width').toBe(480);
  const boxes = page.locator('[role=group] input');
  await expect.soft(boxes).toHaveCount(4);
  expect.soft(await size(boxes.first()), 'box 56 x 56').toEqual({ w: 56, h: 56 });
  expect.soft((await size(page.locator('button[type=submit]'))).h, 'button height').toBe(48);
});

test('doctor OTP email (405:1638)', async ({ page }) => {
  await open(page, '/ar/doctor/verify?method=email', 1028);
  const boxes = page.locator('[role=group] input');
  await expect.soft(boxes).toHaveCount(5);
  expect.soft(await size(boxes.first()), 'box 56 x 56').toEqual({ w: 56, h: 56 });
  expect
    .soft(await page.locator('h1').innerText(), 'email title spelling')
    .toBe('تأكيد البريد الالكتروني');
});

test('admin login (439:51)', async ({ page }) => {
  await open(page, '/ar/admin/login', 1005);
  expect
    .soft(await css(page.locator('main'), 'background-color'), 'page fill #F2F3FC')
    .toBe('rgb(242, 243, 252)');
  expect.soft(await cardWidth(page), 'card width').toBe(611);
  expect.soft((await size(page.locator('input[type=email]'))).h, 'input height').toBe(42);
  expect.soft((await size(page.locator('button[type=submit]'))).h, 'button height').toBe(48);
  expect.soft(await px(page.locator('h1'), 'font-size'), 'title 24px').toBe(24);
  expect.soft(await css(page.locator('h1'), 'font-weight'), 'title SemiBold').toBe('600');
  expect.soft(await cardBorder(page), 'card border #C1C6D5').toBe('rgb(193, 198, 213)');
});

test('admin password reset (439:875)', async ({ page }) => {
  await asAdmin(page);
  await open(page, '/ar/admin/reset-password', 877);
  expect
    .soft(await css(page.locator('main'), 'background-color'), 'page fill #F9F9FF')
    .toBe('rgb(249, 249, 255)');
  expect.soft(await cardWidth(page), 'card width').toBe(448);
  expect
    .soft((await size(page.locator('input[autocomplete=current-password]'))).h, 'input height')
    .toBe(44);
  expect.soft((await size(page.locator('button[type=submit]'))).h, 'button height').toBe(44);
  expect.soft(await px(page.locator('h1'), 'font-size'), 'title 32px').toBe(32);
  await expect.soft(page.getByText('لضمان أمن حسابك')).toBeVisible();
});
