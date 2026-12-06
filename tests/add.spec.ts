import { expect, test } from '../test-fixture';

test.describe('เพิ่มงาน', () => {
  test('E2E-01 ผู้ใช้เพิ่มงานแล้วเห็นงานใหม่ในรายการ @smoke @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const buyMilk = 'Buy milk';

    await inputPage.goto(url);
    await inputPage.add(buyMilk);

    await expect(listPage.titles).toHaveText([buyMilk]);
    await expect(inputPage.field).toHaveValue('');
    await listPage.expectChecked(buyMilk, false);
    await listPage.expectItemsLeft(1);
  });

  test('E2E-02a ผู้ใช้ส่งชื่อว่างแล้วไม่มีงานเพิ่ม @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const item = 'A';
    const blank = '';

    await inputPage.goto(url);
    await inputPage.add(item);
    await inputPage.add(blank);

    await expect(listPage.titles).toHaveText([item]);
    await listPage.expectItemsLeft(1);
  });

  test('E2E-02b ผู้ใช้ส่งชื่อที่มีแต่ช่องว่างแล้วไม่มีงานเพิ่ม @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const item = 'A';
    const spacesOnly = '   ';

    await inputPage.goto(url);
    await inputPage.add(item);
    await inputPage.add(spacesOnly);

    await expect(listPage.titles).toHaveText([item]);
    await listPage.expectItemsLeft(1);
  });

  test('E2E-16 ผู้ใช้เพิ่มงานที่มีช่องว่างหัวท้ายแล้วเห็นชื่อที่ตัดช่องว่างออก @regression', async ({
    inputPage,
    listPage,
    configuration
    
  }) => {
    const url = configuration.base.baseUrl;
    const buyMilk = 'Buy milk';
    const buyMilkTyped = '  Buy milk  ';

    await inputPage.goto(url);
    await inputPage.add(buyMilkTyped);
    await expect(listPage.rows).toHaveCount(1);
    await listPage.expectEditorValue(buyMilk, buyMilk);
  });
});
