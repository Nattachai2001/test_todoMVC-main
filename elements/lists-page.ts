import { expect, type Locator } from '@playwright/test';
import { BasePage } from './base-page';

type TodoFilter = 'All' | 'Active' | 'Completed';

export class ListsPage extends BasePage {
  readonly rows: Locator = this.page.getByTestId('todo-item');
  readonly titles: Locator = this.rows.locator('label');
  readonly remainingCount: Locator = this.page.getByTestId('todo-count');
  readonly footer: Locator = this.page.locator('.todoapp .footer');
  readonly filters: Locator = this.footer.locator('.filters');
  readonly clearCompleted: Locator = this.page.getByRole('button', { name: 'Clear completed' });
  readonly toggleAll: Locator = this.page.locator('#toggle-all');
  readonly toggleAllControl: Locator = this.page.locator('label[for="toggle-all"]');
  private readonly heading: Locator = this.page.getByRole('heading', { name: 'todos', exact: true });

  private item(title: string): Locator {
    const exactTitle = new RegExp(`^${title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`);
    return this.rows.filter({ hasText: exactTitle });
  }

  private itemAt(index: number): Locator {
    return this.rows.nth(index);
  }

  private checkboxOf(row: Locator): Locator {
    return row.getByRole('checkbox', { name: 'Toggle Todo', exact: true });
  }

  private editorOf(row: Locator): Locator {
    return row.getByRole('textbox', { name: 'Edit', exact: true });
  }

  private filterLink(name: TodoFilter): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  async openFilter(name: TodoFilter): Promise<void> {
    await this.filterLink(name).click();
    await this.expectSelectedFilter(name);
  }

  async expectSelectedFilter(name: TodoFilter): Promise<void> {
    await expect(this.filterLink(name)).toHaveClass(/selected/);
  }

  async expectItemsLeft(count: number): Promise<void> {
    const label = count === 1 ? '1 item left' : `${count} items left`;
    await expect(this.remainingCount).toHaveText(label);
  }

  async expectChecked(title: string, checked: boolean): Promise<void> {
    await expect(this.checkboxOf(this.item(title))).toBeChecked({ checked });
  }

  async expectCheckedAt(index: number, checked: boolean): Promise<void> {
    await expect(this.checkboxOf(this.itemAt(index))).toBeChecked({ checked });
  }

  async expectAbsent(title: string): Promise<void> {
    await expect(this.item(title)).toHaveCount(0);
  }

  async expectNotEditing(title: string): Promise<void> {
    await expect(this.item(title)).not.toHaveClass(/editing/);
  }

  async expectEditorValue(title: string, value: string): Promise<void> {
    const row = this.item(title);
    await this.startEditing(row);
    await expect(this.editorOf(row)).toHaveValue(value);
  }

  async toggleAllItems(): Promise<void> {
    await this.toggleAllControl.click();
  }

  async delete(title: string): Promise<void> {
    await this.deleteRow(this.item(title));
  }

  async deleteAt(index: number): Promise<void> {
    await this.deleteRow(this.itemAt(index));
  }

  async setCompleted(title: string, completed: boolean): Promise<void> {
    await this.setRowCompleted(this.item(title), completed);
  }

  async setCompletedAt(index: number, completed: boolean): Promise<void> {
    await this.setRowCompleted(this.itemAt(index), completed);
  }

  async rename(title: string, next: string, commit: 'enter' | 'blur' | 'escape'): Promise<void> {
    const row = this.item(title);
    await this.startEditing(row);
    const field = this.editorOf(row);
    await field.fill(next);
    if (commit === 'enter') {
      await field.press('Enter');
      return;
    }
    if (commit === 'escape') {
      await field.press('Escape');
      return;
    }
    await this.heading.click();
  }

  async clearCompletedItems(): Promise<void> {
    await this.clearCompleted.click();
  }

  private async startEditing(row: Locator): Promise<void> {
    await row.locator('label').dblclick();
  }

  private async deleteRow(row: Locator): Promise<void> {
    await row.hover();
    await row.getByRole('button', { name: 'Delete', exact: true }).click();
  }

  private async setRowCompleted(row: Locator, completed: boolean): Promise<void> {
    const checkbox = this.checkboxOf(row);
    if ((await checkbox.isChecked()) === completed) {
      return;
    }
    await checkbox.click();
  }
}
