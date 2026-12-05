import type { Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class InputListPage extends BasePage {
  readonly field: Locator = this.page.getByRole('textbox', {
    name: 'What needs to be done?',
    exact: true,
  });

  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async add(title: string): Promise<void> {
    await this.field.fill(title);
    await this.field.press('Enter');
  }

  async addMany(titles: readonly string[]): Promise<void> {
    for (const title of titles) {
      await this.add(title);
    }
  }
}
