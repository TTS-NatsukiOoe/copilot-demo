// tests/demo-scenario.spec.js
import { test, expect } from '@playwright/test';

test.describe('Copilot Demo - Video Scenarios', () => {
  
  test('Scenario 1: Chat Interface Demo', async ({ page }) => {
    // ページにアクセス
    await page.goto('/');
    
    // ヘッダーが表示されることを確認
    await expect(page.locator('h1')).toContainText('Copilot デモ');
    
    // チャットタブをクリック
    await page.click('[data-testid="tab-chat"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'screenshots/01-chat-tab.png' });
    
    // チャット入力フィールドに入力
    const chatInput = page.locator('[data-testid="chat-input"]');
    await chatInput.fill('React でカウンターコンポーネントの作成方法を教えて');
    await page.screenshot({ path: 'screenshots/02-chat-input.png' });
    
    // 送信ボタンをクリック
    await page.click('[data-testid="send-btn"]');
    await page.waitForTimeout(2000);
    await page.screenshot({ path: 'screenshots/03-chat-response.png' });
  });

  test('Scenario 2: Code Completion Demo', async ({ page }) => {
    // ページにアクセス
    await page.goto('/');
    
    // コード補完タブをクリック
    await page.click('[data-testid="tab-completion"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'screenshots/04-completion-tab.png' });
    
    // コードエディターが表示されることを確認
    await expect(page.locator('[data-testid="code-editor"]')).toBeVisible();
    await page.screenshot({ path: 'screenshots/05-code-editor.png' });
    
    // Copilot の提案が表示されることを確認
    await expect(page.locator('[data-testid="suggestion"]')).toBeVisible();
    await page.screenshot({ path: 'screenshots/06-suggestion.png' });
    
    // 承認ボタンをクリック
    await page.click('[data-testid="accept-btn"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'screenshots/07-suggestion-accepted.png' });
  });

  test('Scenario 3: Refactoring Demo', async ({ page }) => {
    // ページにアクセス
    await page.goto('/');
    
    // リファクタリングタブをクリック
    await page.click('[data-testid="tab-refactoring"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'screenshots/08-refactoring-tab.png' });
    
    // Before タブが表示されることを確認
    await expect(page.locator('[data-testid="before-tab"]')).toHaveClass(/active/);
    await page.screenshot({ path: 'screenshots/09-before-code.png' });
    
    // After タブをクリック
    await page.click('[data-testid="after-tab"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'screenshots/10-after-code.png' });
    
    // メリット表示を確認
    await expect(page.locator('.benefit-box')).toBeVisible();
    await page.screenshot({ path: 'screenshots/11-benefits.png' });
  });

  test('Scenario 4: Full User Flow', async ({ page }) => {
    // ページにアクセス
    await page.goto('/');
    await page.screenshot({ path: 'screenshots/12-homepage.png' });
    
    // すべてのタブを順番にクリック
    const tabs = ['tab-chat', 'tab-completion', 'tab-refactoring'];
    
    for (let i = 0; i < tabs.length; i++) {
      await page.click(`[data-testid="${tabs[i]}"]`);
      await page.waitForTimeout(1000);
      await page.screenshot({ path: `screenshots/13-flow-${i + 1}.png` });
    }
  });
});
