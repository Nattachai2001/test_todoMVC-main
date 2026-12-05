import { test as base } from '@playwright/test';

import configurationFile from './configuration';
import { InputListPage } from './elements/input-list-page';
import { ListsPage } from './elements/lists-page';

interface PageFixtures {
  inputPage: InputListPage;
  listPage: ListsPage;
}

interface ConfigurationFixtures {
  configuration: typeof configurationFile;
}

export const test = base.extend<PageFixtures & ConfigurationFixtures>({
  inputPage: async ({ page }, use) => {
    await use(new InputListPage(page));
  },
  listPage: async ({ page }, use) => {
    await use(new ListsPage(page));
  },
  configuration: async ({}, use) => {
    await use(configurationFile);
  },
});

export { expect } from '@playwright/test';
