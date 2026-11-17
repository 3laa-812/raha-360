import { expect, test, type Page } from '@playwright/test';

const DOCTOR = { identifier: 'doctor@raha360.com', password: 'Doctor@123' };
const adminLogin = async (page: Page, email: string, password = 'Admin@123') => {
  await page.goto('/ar/admin/login');
  await page.locator('input[type=email]').fill(email);
  await page.locator('input[autocomplete=current-password]').fill(password);
  await page.locator('button[type=submit]').click();
};
// Next.js renders an empty role="alert" route announcer, so scope alert checks to the form.
const formAlerts = (page: Page) => page.locator('form [role=alert]');

test.describe('doctor login', () => {
  test('redirects signed-out visitors to login with ?next=', async ({ page }) => {
    await page.goto('/ar/doctor');
    await expect(page).toHaveURL(/\/ar\/doctor\/login\?next=%2Fdoctor$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  });

  test('validates, rejects bad credentials, then signs in and out', async ({ page }) => {
    await page.goto('/ar/doctor/login');
    await page.locator('button[type=submit]').click();
    await expect(formAlerts(page)).toHaveCount(2);

    await page.locator('input[autocomplete=username]').fill(DOCTOR.identifier);
    await page.locator('input[autocomplete=current-password]').fill('wrong');
    await page.locator('button[type=submit]').click();
    await expect(page.getByText('غير صحيحة')).toBeVisible();

    await page.getByRole('button', { name: 'إظهار كلمة المرور' }).click();
    await expect(page.locator('input[autocomplete=current-password]')).toHaveAttribute(
      'type',
      'text',
    );

    await page.locator('input[autocomplete=current-password]').fill(DOCTOR.password);
    await page.locator('button[type=submit]').click();
    await expect(page).toHaveURL(/\/ar\/doctor$/);
    await expect(page.getByText('مرحبًا، د. أحمد علي')).toBeVisible();

    await page.goto('/ar/doctor/login');
    await expect(page).toHaveURL(/\/ar\/doctor$/); // signed-in visitors bounce home

    await page.getByRole('button', { name: 'تسجيل الخروج' }).click();
    await expect(page).toHaveURL(/\/doctor\/login/);
    await page.goto('/ar/doctor');
    await expect(page).toHaveURL(/\/doctor\/login/);
  });

  test('accepts the licence number as identifier', async ({ page }) => {
    await page.goto('/ar/doctor/login');
    await page.locator('input[autocomplete=username]').fill('LMD-84729');
    await page.locator('input[autocomplete=current-password]').fill(DOCTOR.password);
    await page.locator('button[type=submit]').click();
    await expect(page).toHaveURL(/\/ar\/doctor$/);
  });

  test('ignores an unsafe ?next= (open redirect)', async ({ page }) => {
    await page.goto('/ar/doctor/login?next=//evil.com');
    await page.locator('input[autocomplete=username]').fill(DOCTOR.identifier);
    await page.locator('input[autocomplete=current-password]').fill(DOCTOR.password);
    await page.locator('button[type=submit]').click();
    await expect(page).toHaveURL(/\/ar\/doctor$/);
  });

  test('a doctor session cannot open admin', async ({ page }) => {
    await page.request.post('/api/auth/doctor/login', { data: DOCTOR });
    await page.goto('/ar/admin');
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test('English is left-to-right', async ({ page }) => {
    await page.goto('/en/doctor/login');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  });
});

test.describe('forgot password', () => {
  test('blocks an invalid email, then shows the success state', async ({ page }) => {
    await page.goto('/ar/doctor/forgot-password');
    await page.locator('input[type=email]').fill('not-an-email');
    await page.locator('button[type=submit]').click();
    await expect(formAlerts(page)).toHaveCount(1);
    await page.locator('input[type=email]').fill('dr@clinic.com');
    await page.locator('button[type=submit]').click();
    await expect(page.getByText('تحقق من بريدك')).toBeVisible();
    await expect(page.locator('main')).toContainText('dr@clinic.com');
  });
});

test.describe('OTP (UI only)', () => {
  test('phone has 4 boxes, email has 5', async ({ page }) => {
    await page.goto('/ar/doctor/verify?method=phone');
    await expect(page.locator('[role=group] input')).toHaveCount(4);
    await page.goto('/ar/doctor/verify?method=email');
    await expect(page.locator('[role=group] input')).toHaveCount(5);
  });

  test('typing advances, backspace goes back, incomplete code is blocked', async ({ page }) => {
    await page.goto('/ar/doctor/verify?method=phone');
    const boxes = page.locator('[role=group] input');
    await page.locator('button[type=submit]').click();
    await expect(formAlerts(page)).toHaveCount(1);
    await boxes.nth(0).click();
    await page.keyboard.type('12');
    await expect(boxes.nth(0)).toHaveValue('1');
    await expect(boxes.nth(1)).toHaveValue('2');
    await page.keyboard.press('Backspace');
    await expect(boxes.nth(1)).toHaveValue('');
  });

  test('paste fills every box and resend is disabled during the countdown', async ({ page }) => {
    await page.goto('/ar/doctor/verify?method=email');
    await page.locator('[role=group] input').first().click();
    await page.evaluate(() => {
      const group = document.querySelector('[role=group]')!;
      const data = new DataTransfer();
      data.setData('text', '98765');
      group.dispatchEvent(
        new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }),
      );
    });
    const boxes = page.locator('[role=group] input');
    for (const [i, d] of ['9', '8', '7', '6', '5'].entries())
      await expect(boxes.nth(i)).toHaveValue(d);
    await expect(page.getByRole('button', { name: 'إعادة الإرسال' })).toBeDisabled();
  });

  test('a complete code proceeds', async ({ page }) => {
    await page.request.post('/api/auth/doctor/login', { data: DOCTOR });
    await page.goto('/ar/doctor/verify?method=email');
    await page.locator('[role=group] input').first().click();
    await page.keyboard.type('12345');
    await page.locator('button[type=submit]').click();
    await expect(page).toHaveURL(/\/ar\/doctor$/);
  });
});

test.describe('admin access (RBAC sidebar frame is the source of truth)', () => {
  const menus: Record<string, string> = {
    'super@raha360.com': 'نظرة عامة · الأطباء · المرضى · المالية · الفريق والصلاحيات',
    'ops@raha360.com': 'نظرة عامة · الأطباء',
    'support@raha360.com': 'نظرة عامة · المرضى',
    'finance@raha360.com': 'نظرة عامة · المالية',
  };
  for (const [email, menu] of Object.entries(menus)) {
    test(`menu for ${email.split('@')[0]}`, async ({ page }) => {
      await adminLogin(page, email);
      await expect(page).toHaveURL(/\/ar\/admin$/);
      await expect(page.getByTestId('nav')).toHaveText(menu);
    });
  }

  test('wrong password shows a translated error', async ({ page }) => {
    await adminLogin(page, 'ops@raha360.com', 'bad');
    await expect(page.getByText('غير صحيحة')).toBeVisible();
  });

  test('an admin session cannot open the doctor app', async ({ page }) => {
    await page.request.post('/api/auth/admin/login', {
      data: { email: 'super@raha360.com', password: 'Admin@123' },
    });
    await page.goto('/ar/doctor');
    await expect(page).toHaveURL(/\/doctor\/login/);
  });
});

test.describe('admin first-login password reset', () => {
  test('is forced, cannot be skipped, and closes after success', async ({ page }) => {
    await adminLogin(page, 'new@raha360.com', 'Temp@123');
    await expect(page).toHaveURL(/\/reset-password$/);
    await page.goto('/ar/admin');
    await expect(page).toHaveURL(/\/reset-password$/);

    const next = page.locator('input[autocomplete=new-password]');
    const current = page.locator('input[autocomplete=current-password]');
    await current.fill('Temp@123');

    await next.nth(0).fill('abc');
    await expect(page.locator('li.text-success')).toHaveCount(0);
    await next.nth(0).fill('Abcdef1!');
    await expect(page.locator('li.text-success')).toHaveCount(4);

    await next.nth(1).fill('Different1!');
    await page.locator('button[type=submit]').click();
    await expect(page.getByText('غير متطابقتين')).toBeVisible();

    await current.fill('WrongTemp@1');
    await next.nth(1).fill('Abcdef1!');
    await page.locator('button[type=submit]').click();
    await expect(page.getByText('الحالية غير صحيحة')).toBeVisible();

    await current.fill('Temp@123');
    await page.locator('button[type=submit]').click();
    await expect(page).toHaveURL(/\/ar\/admin$/);
    await page.goto('/ar/admin/reset-password');
    await expect(page).toHaveURL(/\/ar\/admin$/);
  });
});

test('protected admin routes redirect signed-out visitors', async ({ page }) => {
  await page.goto('/en/admin/finance');
  await expect(page).toHaveURL(/\/en\/admin\/login\?next=%2Fadmin%2Ffinance$/);
});
