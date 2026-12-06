import { expect, test } from '../test-fixture';

test.describe('ลบงาน', () => {
  test('E2E-10a ผู้ใช้ลบงาน Active แล้วไม่เห็นงานนั้นแม้รีโหลดหน้า @smoke @regression', async ({
    page,
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const itemA = 'A';
    const itemB = 'B';

    await inputPage.goto(url);
    await inputPage.addMany([itemA, itemB]);
    await listPage.setCompleted(itemB, true);
    await listPage.openFilter('All');
    await listPage.delete(itemA);

    await expect(listPage.titles).toHaveText([itemB]);
    await listPage.expectAbsent(itemA);
    await listPage.expectItemsLeft(0);

    await page.reload();

    await expect(listPage.titles).toHaveText([itemB]);
    await listPage.expectAbsent(itemA);
    await listPage.expectItemsLeft(0);
  });

  test('E2E-11 ผู้ใช้กด Clear completed แล้วเห็นเฉพาะงานที่ยังไม่เสร็จ @smoke @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const completedA = 'A';
    const completedB = 'B';
    const active = 'C';

    await inputPage.goto(url);
    await inputPage.addMany([completedA, completedB, active]);
    await listPage.setCompleted(completedA, true);
    await listPage.setCompleted(completedB, true);

    await expect(listPage.titles).toHaveText([completedA, completedB, active]);
    await listPage.expectChecked(completedA, true);
    await listPage.expectChecked(completedB, true);

    await listPage.openFilter('Active');
    await listPage.clearCompletedItems();
    await listPage.openFilter('All');

    await expect(listPage.titles).toHaveText([active]);
    await listPage.expectAbsent(completedA);
    await listPage.expectAbsent(completedB);
    await listPage.expectItemsLeft(1);
  });

  test('E2E-09 ผู้ใช้ลบงานชื่อซ้ำหนึ่งรายการแล้วเห็นอีกงานยังอยู่ @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const item = 'A';

    await inputPage.goto(url);
    await inputPage.addMany([item, item]);
    await listPage.setCompletedAt(0, true);
    await listPage.openFilter('All');
    await listPage.deleteAt(0);

    await expect(listPage.rows).toHaveCount(1);
    await expect(listPage.titles).toHaveText([item]);
    await listPage.expectCheckedAt(0, false);
  });

  test('E2E-10b ผู้ใช้ลบงาน Completed แล้วไม่เห็นงานนั้นแม้รีโหลดหน้า @regression', async ({
    page,
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const itemA = 'A';
    const itemB = 'B';

    await inputPage.goto(url);
    await inputPage.addMany([itemA, itemB]);
    await listPage.setCompleted(itemB, true);
    await listPage.openFilter('All');
    await listPage.delete(itemB);

    await expect(listPage.titles).toHaveText([itemA]);
    await listPage.expectAbsent(itemB);
    await listPage.expectChecked(itemA, false);
    await listPage.expectItemsLeft(1);

    await page.reload();

    await expect(listPage.titles).toHaveText([itemA]);
    await listPage.expectAbsent(itemB);
    await listPage.expectItemsLeft(1);
  });

  test('E2E-19 ผู้ใช้ลบงานสุดท้ายแล้วไม่เห็นแถบตัวนับและตัวกรอง @regression', async ({
    inputPage,
    listPage,
    configuration
    
  }) => {
    const url = configuration.base.baseUrl;
    const item = 'A';

    await inputPage.goto(url);
    await inputPage.add(item);
    await listPage.openFilter('All');
    await listPage.delete(item);

    await expect(listPage.rows).toHaveCount(0);
    await expect(listPage.remainingCount).toBeHidden();
    await expect(listPage.filters).toBeHidden();
    await expect(inputPage.field).toBeVisible();
  });
});
