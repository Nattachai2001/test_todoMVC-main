import { expect, test } from '../test-fixture';

test.describe('แก้ชื่อ', () => {
  test('E2E-03 ผู้ใช้บันทึกชื่อด้วย Enter แล้วเห็นชื่อใหม่ @smoke @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const item = 'A';
    const renamed = 'A updated';

    await inputPage.goto(url);
    await inputPage.add(item);
    await listPage.rename(item, renamed, 'enter');

    await expect(listPage.titles).toHaveText([renamed]);
    await expect(listPage.rows).toHaveCount(1);
    await listPage.expectNotEditing(renamed);
  });

  test('E2E-12a ผู้ใช้ล้างชื่อแล้วกด Enter แล้วเห็นว่าเฉพาะงานที่แก้ถูกลบ @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const itemA = 'A';
    const itemB = 'B';
    const blank = '';

    await inputPage.goto(url);
    await inputPage.addMany([itemA, itemB]);
    await listPage.rename(itemA, blank, 'enter');

    await expect(listPage.titles).toHaveText([itemB]);
    await listPage.expectItemsLeft(1);
  });

  test('E2E-12b ผู้ใช้ล้างชื่อแล้วคลิกนอกช่องแล้วเห็นว่าเฉพาะงานที่แก้ถูกลบ @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const itemA = 'A';
    const itemB = 'B';
    const blank = '';

    await inputPage.goto(url);
    await inputPage.addMany([itemA, itemB]);
    await listPage.rename(itemA, blank, 'blur');

    await expect(listPage.titles).toHaveText([itemB]);
    await listPage.expectItemsLeft(1);
  });

  test('E2E-13 ผู้ใช้กด Escape ขณะแก้ชื่องานแล้วเห็นชื่อเดิม @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const item = 'A';
    const renamed = 'A updated';

    await inputPage.goto(url);
    await inputPage.add(item);
    await listPage.rename(item, renamed, 'escape');

    await listPage.expectNotEditing(item);
    await expect(listPage.titles).toHaveText([item]);
    await expect(listPage.rows).toHaveCount(1);
  });

  test('E2E-15 ผู้ใช้คลิกออกจากช่องแก้ชื่อแล้วเห็นชื่อใหม่ @regression', async ({
    inputPage,
    listPage,
    configuration

  }) => {
    const url = configuration.base.baseUrl;
    const item = 'A';
    const renamed = 'A updated';

    await inputPage.goto(url);
    await inputPage.add(item);
    await listPage.rename(item, renamed, 'blur');

    await expect(listPage.titles).toHaveText([renamed]);
    await listPage.expectNotEditing(renamed);
    await expect(listPage.rows).toHaveCount(1);
  });

  test('E2E-17 ผู้ใช้แก้ชื่อให้มีช่องว่างหัวท้ายแล้วเห็นชื่อที่ตัดช่องว่างออก @regression', async ({
    inputPage,
    listPage,
    configuration
    
  }) => {
    const url = configuration.base.baseUrl;
    const item = 'A';
    const renamed = 'A updated';
    const renamedTyped = '  A updated  ';

    await inputPage.goto(url);
    await inputPage.add(item);
    await listPage.rename(item, renamedTyped, 'enter');
    await listPage.expectEditorValue(renamed, renamed);
    await expect(listPage.rows).toHaveCount(1);
  });
});
