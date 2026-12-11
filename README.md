# 🚀 Copilot デモ - できることの紹介

Copilot が開発者をどのように支援するか、実際に体験できるインタラクティブなデモアプリケーションです。

## 🎯 デモ内容

このアプリケーションでは、以下の 3 つの Copilot 機能をデモンストレーションします：

### 1️⃣ **チャットインターフェース（💬 Copilot Chat）**
- Copilot に質問や要件を提示
- AI が自動的にコード案や解説を生成

### 2️⃣ **コード補完（⚡ Code Completion）**
- 不完全なコードを入力
- Copilot が自動補完を提案
- ワンクリックで承認・統合

### 3️⃣ **リファクタリング提案（🔧 Refactoring）**
- 冗長なコードを改善
- パフォーマンス最適化の提案
- ベストプラクティスの提示

## 🛠️ 技術スタック

- **Frontend**: React 18 + Vite
- **Testing**: Playwright（自動化テスト）
- **Video Generation**: FFmpeg（スクリーンショット → MP4）
- **Build**: Node.js + npm

## 🚀 クイックスタート

### 環境要件
- Node.js 18+
- npm 9+
- FFmpeg（動画生成用）

### インストール

```bash
# リポジトリをクローン
git clone https://github.com/YourUsername/copilot-demo.git
cd copilot-demo

# 依存パッケージをインストール
npm install

# Playwright をインストール（テスト用）
npm install -D @playwright/test

# 開発サーバーを起動
npm run dev
```

ブラウザで `http://localhost:5173` を開いてアプリを確認してください。

## 🎬 デモ動画の自動生成

### テストシナリオを実行
```bash
npx playwright test tests/demo-scenario.spec.js
```

**出力:**
- `screenshots/` フォルダに 11 枚のスクリーンショットが生成されます
- 各スクリーンショットはデモフローの各ステップを記録しています

### FFmpeg で MP4 動画に変換
```bash
ffmpeg -framerate 1 -pattern_type glob -i 'screenshots/*.png' \
  -c:v libx264 -pix_fmt yuv420p -y videos/copilot-demo.mp4
```

**出力:**
- `videos/copilot-demo.mp4`: 完成した動画（約 13 秒）

## 📊 プロジェクト構造

```
copilot-demo/
├── src/
│   ├── App.jsx           # メインアプリケーション
│   ├── App.css           # スタイルシート
│   ├── main.jsx          # エントリーポイント
│   └── index.css         # グローバルスタイル
├── tests/
│   └── demo-scenario.spec.js  # Playwright テストシナリオ
├── screenshots/              # Playwright が生成（テスト実行後）
├── videos/                   # FFmpeg が生成（動画変換後）
├── playwright.config.js      # Playwright 設定
├── vite.config.js           # Vite ビルド設定
├── package.json             # プロジェクト設定
└── README.md                # このファイル
```

## 🎥 使用可能なスクリプト

```bash
# 開発サーバーを起動（ホットリロード対応）
npm run dev

# 本番用にビルド
npm run build

# ビルド結果をプレビュー
npm run preview

# Playwright テストを実行
npm run test

# UI モード付きでテストを実行
npm run test:ui

# デバッグモードでテストを実行
npm run test:debug

# 動画を生成（Linux/macOS）
npm run generate:video
```

## 📝 カスタマイズ方法

### 新しいデモシナリオを追加

1. **`src/App.jsx`** に新しいコンポーネントを追加：

```jsx
function MyCustomDemo() {
  return (
    <div className="demo-container">
      <h2>🎯 カスタムデモ</h2>
      {/* あなたのコンテンツ */}
    </div>
  );
}
```

2. **`tests/demo-scenario.spec.js`** にテストケースを追加：

```javascript
test('Scenario: My Custom Demo', async ({ page }) => {
  await page.goto('/');
  await page.click('[data-testid="tab-custom"]');
  await page.screenshot({ path: 'screenshots/my-custom-demo.png' });
});
```

### 動画の速度を変更

```bash
# 2 倍速
ffmpeg -framerate 2 -pattern_type glob -i 'screenshots/*.png' \
  -c:v libx264 -pix_fmt yuv420p -y videos/copilot-demo-2x.mp4

# 0.5 倍速
ffmpeg -framerate 0.5 -pattern_type glob -i 'screenshots/*.png' \
  -c:v libx264 -pix_fmt yuv420p -y videos/copilot-demo-slow.mp4
```

## 🎙️ ナレーション追加

生成された MP4 に音声ナレーションを追加するには：

### 方法 1：DaVinci Resolve（無料版）
1. DaVinci Resolve をダウンロード
2. `videos/copilot-demo.mp4` をインポート
3. オーディオトラックにナレーション録音またはインポート
4. MP4 形式でエクスポート

### 方法 2：Web ツール
- **Clipchamp**: https://clipchamp.com
- **WeVideo**: https://www.wevideo.com

## 🐛 トラブルシューティング

### ❌ Playwright テストが実行されない
```bash
npx playwright install
npm run test
```

### ❌ FFmpeg が見つからない
```bash
# Windows (Chocolatey)
choco install ffmpeg

# macOS
brew install ffmpeg

# Linux (Debian/Ubuntu)
sudo apt-get install ffmpeg
```

### ❌ 開発サーバーが起動しない
```bash
rm -r node_modules
npm install
npm run dev
```

## 📚 参考リンク

- [Playwright ドキュメント](https://playwright.dev)
- [FFmpeg ドキュメント](https://ffmpeg.org/documentation.html)
- [Vite ドキュメント](https://vitejs.dev)
- [React ドキュメント](https://react.dev)
- [GitHub Copilot 公式サイト](https://github.com/features/copilot)

## 📄 ライセンス

MIT License - 自由に使用・改変・配布できます

## 🤝 貢献

改善提案やバグ報告は、Issues や Pull Requests でお願いします！

## 📞 サポート

質問や問題がある場合は、GitHub の Issues セクションで報告してください。

---

**Happy Demo Creating! 🚀**
