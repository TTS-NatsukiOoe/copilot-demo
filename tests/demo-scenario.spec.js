// tests/demo-scenario.spec.js
import { test, expect } from '@playwright/test';
import fs from 'fs';

// スクリーンショットディレクトリを確保
const screenshotDir = 'screenshots';
if (!fs.existsSync(screenshotDir)) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}

test.describe('Copilot Demo - Video Scenarios', () => {
  
  test('Scenario 1: Chat Interface Demo', async ({ page }) => {
    try {
      // ページにアクセス
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(1000);
      
      // ページが読み込まれたか確認
      const title = await page.title();
      console.log('Page title:', title);
      
      // スクリーンショット
      await page.screenshot({ path: 'screenshots/01-homepage.png' });
      
      // チャットタブをクリック
      const chatTab = page.locator('[data-testid="tab-chat"]');
      if (await chatTab.isVisible()) {
        await chatTab.click();
        await page.waitForTimeout(500);
        await page.screenshot({ path: 'screenshots/02-chat-tab.png' });
      }
      
      // チャット入力に入力
      const chatInput = page.locator('[data-testid="chat-input"]');
      if (await chatInput.isVisible()) {
        await chatInput.fill('React でカウンターコンポーネントの作成方法を教えて');
        await page.screenshot({ path: 'screenshots/03-chat-input.png' });
        
        // 送信ボタンをクリック
        const sendBtn = page.locator('[data-testid="send-btn"]');
        if (await sendBtn.isVisible()) {
          await sendBtn.click();
          await page.waitForTimeout(2000);
          await page.screenshot({ path: 'screenshots/04-chat-response.png' });
        }
      }
    } catch (error) {
      console.error('Scenario 1 error:', error);
      throw error;
    }
  });

  test('Scenario 2: Code Completion Demo', async ({ page }) => {
    try {
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(1000);
      
      // コード補完タブをクリック
      const completionTab = page.locator('[data-testid="tab-completion"]');
      if (await completionTab.isVisible()) {
        await completionTab.click();
        await page.waitForTimeout(500);
        await page.screenshot({ path: 'screenshots/05-completion-tab.png' });
        
        // 提案を確認
        const suggestion = page.locator('[data-testid="suggestion"]');
        if (await suggestion.isVisible()) {
          await page.screenshot({ path: 'screenshots/06-suggestion.png' });
          
          // 承認ボタンをクリック
          const acceptBtn = page.locator('[data-testid="accept-btn"]');
          if (await acceptBtn.isVisible()) {
            await acceptBtn.click();
            await page.waitForTimeout(500);
            await page.screenshot({ path: 'screenshots/07-accepted.png' });
          }
        }
      }
    } catch (error) {
      console.error('Scenario 2 error:', error);
      throw error;
    }
  });

  test('Scenario 3: Refactoring Demo', async ({ page }) => {
    try {
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(1000);
      
      // リファクタリングタブをクリック
      const refactoringTab = page.locator('[data-testid="tab-refactoring"]');
      if (await refactoringTab.isVisible()) {
        await refactoringTab.click();
        await page.waitForTimeout(500);
        await page.screenshot({ path: 'screenshots/08-refactoring-tab.png' });
        
        // After タブをクリック
        const afterTab = page.locator('[data-testid="after-tab"]');
        if (await afterTab.isVisible()) {
          await afterTab.click();
          await page.waitForTimeout(500);
          await page.screenshot({ path: 'screenshots/09-after-tab.png' });
        }
      }
    } catch (error) {
      console.error('Scenario 3 error:', error);
      throw error;
    }
  });

  test('Scenario 4: Full User Flow', async ({ page }) => {
    try {
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.screenshot({ path: 'screenshots/10-homepage.png' });
      
      // すべてのタブを順番にクリック
      const tabs = [
        { id: 'tab-chat', name: '11' },
        { id: 'tab-completion', name: '12' },
        { id: 'tab-refactoring', name: '13' }
      ];
      
      for (const tab of tabs) {
        const tabButton = page.locator(`[data-testid="${tab.id}"]`);
        if (await tabButton.isVisible()) {
          await tabButton.click();
          await page.waitForTimeout(1000);
          await page.screenshot({ path: `screenshots/${tab.name}-flow.png` });
        }
      }
    } catch (error) {
      console.error('Scenario 4 error:', error);
      throw error;
    }
  });
});
