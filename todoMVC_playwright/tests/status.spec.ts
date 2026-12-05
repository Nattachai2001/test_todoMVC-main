import { expect, test } from '../test-fixture';

test.describe('สถานะงาน', () => {
  test('E2E-05 ผู้ใช้ติ๊กงานว่าเสร็จแล้วเห็นงานใน Completed แทน Active @smoke @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const itemA = 'A';
    const itemB = 'B';

    await inputPage.goto(url);
    await inputPage.addMany([itemA, itemB]);
    await listPage.openFilter('Active');
    await listPage.expectSelectedFilter('Active');

    await listPage.setCompleted(itemA, true);
    await expect(listPage.titles).toHaveText([itemB]);
    await listPage.expectItemsLeft(1);

    await listPage.openFilter('Completed');
    await listPage.expectSelectedFilter('Completed');
    await expect(listPage.titles).toHaveText([itemA]);
    await listPage.expectChecked(itemA, true);

    await listPage.openFilter('All');
    await listPage.expectSelectedFilter('All');
    await expect(listPage.titles).toHaveText([itemA, itemB]);
    await listPage.expectItemsLeft(1);
  });

  test('E2E-06 ผู้ใช้กด Toggle all แล้วสถานะของงานทั้งหมดเปลี่ยน @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const itemA = 'A';
    const itemB = 'B';
    const added = [itemA, itemB];

    await inputPage.goto(url);
    await inputPage.addMany(added);
    await listPage.setCompleted(itemA, true);

    await listPage.openFilter('Active');
    await listPage.toggleAllItems();
    await listPage.openFilter('All');

    await expect(listPage.titles).toHaveText(added);
    for (const title of added) {
      await listPage.expectChecked(title, true);
    }
    await listPage.expectItemsLeft(0);

    await listPage.openFilter('Completed');
    await listPage.toggleAllItems();
    await listPage.openFilter('All');

    await expect(listPage.titles).toHaveText(added);
    for (const title of added) {
      await listPage.expectChecked(title, false);
    }
    await listPage.expectItemsLeft(2);
  });

  test('E2E-14 ผู้ใช้ยกเลิกการติ๊กงานเดียวแล้วเห็นเฉพาะงานนั้นกลับไปที่ Active @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const itemA = 'A';
    const itemB = 'B';

    await inputPage.goto(url);
    await inputPage.addMany([itemA, itemB]);
    await listPage.setCompleted(itemA, true);
    await listPage.setCompleted(itemB, true);

    await listPage.openFilter('Completed');
    await listPage.setCompleted(itemA, false);
    await expect(listPage.titles).toHaveText([itemB]);

    await listPage.openFilter('Active');
    await expect(listPage.titles).toHaveText([itemA]);

    await listPage.openFilter('All');
    await expect(listPage.titles).toHaveText([itemA, itemB]);
    await listPage.expectChecked(itemA, false);
    await listPage.expectChecked(itemB, true);
    await listPage.expectItemsLeft(1);
  });

  test('E2E-18 ผู้ใช้ติ๊กงานเสร็จทีละรายการแล้วเห็นตัวนับลดลงทีละหนึ่ง @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const itemA = 'A';
    const itemB = 'B';
    const itemC = 'C';

    await inputPage.goto(url);
    await inputPage.addMany([itemA, itemB, itemC]);
    await listPage.setCompleted(itemA, true);

    await listPage.expectChecked(itemA, true);
    await listPage.expectItemsLeft(2);

    await listPage.setCompleted(itemB, true);
    await listPage.expectItemsLeft(1);
    await listPage.expectChecked(itemC, false);

    await listPage.openFilter('Completed');
    await expect(listPage.titles).toHaveText([itemA, itemB]);
  });
});
