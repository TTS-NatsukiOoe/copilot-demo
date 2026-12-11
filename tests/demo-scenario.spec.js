// tests/demo-scenario.spec.js
import { test } from '@playwright/test';
import fs from 'fs';

// スクリーンショットディレクトリを確保
const screenshotDir = 'screenshots';
if (!fs.existsSync(screenshotDir)) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}

test.describe('Copilot Demo - Video Scenarios', () => {
  
  test('Scenario 1: Chat Interface Demo', async ({ page }) => {
    // ページにアクセス
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);
    
    // ホームページのスクリーンショット
    await page.screenshot({ path: 'screenshots/01-homepage.png' });
    
    // チャットタブをクリック
    await page.click('[data-testid="tab-chat"]', { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'screenshots/02-chat-tab.png' });
    
    // チャット入力に入力
    await page.fill('[data-testid="chat-input"]', 'React でカウンターを作成する方法').catch(() => {});
    await page.screenshot({ path: 'screenshots/03-chat-input.png' });
    
    // 送信ボタンをクリック
    await page.click('[data-testid="send-btn"]', { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(1500);
    await page.screenshot({ path: 'screenshots/04-chat-response.png' });
  });

  test('Scenario 2: Code Completion Demo', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);
    
    // コード補完タブをクリック
    await page.click('[data-testid="tab-completion"]', { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'screenshots/05-completion-tab.png' });
    
    // 承認ボタンをクリック
    await page.click('[data-testid="accept-btn"]', { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'screenshots/06-accepted.png' });
  });

  test('Scenario 3: Refactoring Demo', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);
    
    // リファクタリングタブをクリック
    await page.click('[data-testid="tab-refactoring"]', { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'screenshots/07-refactoring-tab.png' });
    
    // After タブをクリック
    await page.click('[data-testid="after-tab"]', { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'screenshots/08-after-tab.png' });
  });

  test('Scenario 4: Full User Flow', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: 'screenshots/09-flow-1-chat.png' });
    
    // コンポーネント完全化を待つ
    await page.waitForTimeout(1000);
    
    // 完了
    await page.screenshot({ path: 'screenshots/10-flow-complete.png' });
  });
});
