import { useState } from 'react';
import './App.css';

// ファイルをコンポーネント内に統合（Codespaces での簡単セットアップ用）
function ChatDemo() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Copilot へようこそ！何かお手伝いできることはありますか？' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setLoading(true);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `あなたの質問「${input}」に対して、Copilot がコード提案や説明を生成しています...`
      }]);
      setLoading(false);
    }, 1500);
    setInput('');
  };

  return (
    <div className="demo-container">
      <h2>💬 Copilot チャットデモ</h2>
      <div className="chat-box">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.role}`}>
            {msg.role === 'assistant' ? '🤖' : '👤'} {msg.content}
          </div>
        ))}
        {loading && <div className="message assistant">入力中...</div>}
      </div>
      <div className="input-area">
        <input
          type="text"
          placeholder="Copilot に質問を入力..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          data-testid="chat-input"
        />
        <button onClick={handleSend} data-testid="send-btn" disabled={loading}>
          送信
        </button>
      </div>
    </div>
  );
}

function CodeCompletionDemo() {
  const [code, setCode] = useState('function greet(name) {\n  // Copilot が補完を提案...\n');
  const [suggestion, setSuggestion] = useState('  return `Hello, ${name}!`;');

  const acceptSuggestion = () => {
    setCode(prev => prev.replace('  // Copilot が補完を提案...\n', `  ${suggestion}\n`));
    setSuggestion('');
  };

  return (
    <div className="demo-container">
      <h2>⚡ コード補完デモ</h2>
      <div className="code-editor">
        <pre data-testid="code-editor">
          <code>{code}</code>
        </pre>
      </div>
      {suggestion && (
        <div className="suggestion-box" data-testid="suggestion">
          <span>💡 Copilot の提案：</span>
          <code>{suggestion}</code>
          <button onClick={acceptSuggestion} data-testid="accept-btn">
            ✓ 承認
          </button>
        </div>
      )}
    </div>
  );
}

function RefactoringDemo() {
  const [beforeCode, setBeforeCode] = useState(
    `// Before: 冗長なコード\nlet x = 0;\nfor (let i = 0; i < arr.length; i++) {\n  x = x + arr[i];\n}`
  );
  const [afterCode, setAfterCode] = useState(
    `// After: Copilot が最適化\nconst sum = arr.reduce((acc, val) => acc + val, 0);`
  );
  const [showing, setShowing] = useState('before');

  return (
    <div className="demo-container">
      <h2>🔧 リファクタリング提案デモ</h2>
      <div className="refactoring-box">
        <div className="tabs">
          <button
            onClick={() => setShowing('before')}
            className={showing === 'before' ? 'active' : ''}
            data-testid="before-tab"
          >
            Before (改善前)
          </button>
          <button
            onClick={() => setShowing('after')}
            className={showing === 'after' ? 'active' : ''}
            data-testid="after-tab"
          >
            After (改善後)
          </button>
        </div>
        <pre className="code-block">
          <code>{showing === 'before' ? beforeCode : afterCode}</code>
        </pre>
      </div>
      <div className="benefit-box">
        ✨ <strong>メリット：</strong> パフォーマンス向上、コード削減 (40% 減)
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('chat');

  return (
    <div className="app">
      <header className="header">
        <h1>🚀 Copilot デモ - できることの紹介</h1>
        <p>Copilot が開発者を支援する 3 つの方法を体験しましょう</p>
      </header>

      <nav className="nav-tabs">
        <button
          className={activeTab === 'chat' ? 'active' : ''}
          onClick={() => setActiveTab('chat')}
          data-testid="tab-chat"
        >
          💬 チャット
        </button>
        <button
          className={activeTab === 'completion' ? 'active' : ''}
          onClick={() => setActiveTab('completion')}
          data-testid="tab-completion"
        >
          ⚡ コード補完
        </button>
        <button
          className={activeTab === 'refactoring' ? 'active' : ''}
          onClick={() => setActiveTab('refactoring')}
          data-testid="tab-refactoring"
        >
          🔧 リファクタリング
        </button>
      </nav>

      <main className="main-content">
        {activeTab === 'chat' && <ChatDemo />}
        {activeTab === 'completion' && <CodeCompletionDemo />}
        {activeTab === 'refactoring' && <RefactoringDemo />}
      </main>

      <footer className="footer">
        <p>© 2024 Copilot Demo - AI-Powered Development</p>
      </footer>
    </div>
  );
}
