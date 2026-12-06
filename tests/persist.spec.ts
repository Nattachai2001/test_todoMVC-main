import { expect, test } from '../test-fixture';

test.describe('คงข้อมูลหลังรีโหลด', () => {
  test('E2E-08 ผู้ใช้รีโหลดหน้าแล้วเห็นชื่อ ลำดับ และสถานะงานเดิม @smoke @regression', async ({
    page,
    inputPage,
    listPage,
    configuration
    
  }) => {
    const url = configuration.base.baseUrl;
    const itemA = 'A';
    const itemB = 'B';
    const editedA = 'A edited';

    await inputPage.goto(url);
    await inputPage.add(itemA);
    await inputPage.add(itemB);
    await listPage.expectSelectedFilter('All');
    await expect(listPage.titles).toHaveText([itemA, itemB]);

    await listPage.rename(itemA, editedA, 'enter');
    await listPage.setCompleted(itemB, true);

    const expectEditedList = async () => {
      await listPage.expectSelectedFilter('All');
      await expect(listPage.titles).toHaveText([editedA, itemB]);
      await listPage.expectChecked(editedA, false);
      await listPage.expectChecked(itemB, true);
      await listPage.expectItemsLeft(1);
    };

    await expectEditedList();
    await page.reload();
    await expectEditedList();
  });
});
