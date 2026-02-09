# X Sentiment Analysis Chrome Extension Implementation Plan

## 目標
X (旧Twitter) の投稿 (ツイート) を取得し、Chrome の Prompt API (Gemini Nano) を使用して感情分析を行う Chrome 拡張機能を作成します。ネガティブな内容と判定された投稿は表示を薄くします。

## ユーザー確認事項
- **要件**: Chrome の `window.ai` (Prompt API) が有効な環境である必要があります。
    - `chrome://flags/#optimization-guide-on-device-model` が `Enabled BypassPrefRequirement` に設定されていること。
    - `chrome://flags/#prompt-api-for-gemini-nano-multimodal-input` が `Enabled` に設定されていること。
    - コンポーネントのダウンロードが完了していること。
- **制限**: ローカルモデルの処理速度に依存するため、大量のツイートを一度に処理するとパフォーマンスに影響が出る可能性があります。

## 変更内容

### 構成
- `manifest.json`: 拡張機能の定義。
- `content.js`: X.com 上で動作するスクリプト。
- `styles.css`: ネガティブなツイートに適用するスタイル。
- `docs/`: ドキュメント保存用。

### [manifest.json]
- Manifest V3 を使用。
- `content_scripts` で `https://x.com/*` と `https://twitter.com/*` を対象に `content.js` と `styles.css` を読み込む。

#### [NEW] [manifest.json](file:///Users/nabettu/work/x-sentiment-analysis/manifest.json)
- 基本設定と権限設定。

### [content.js]
- **初期化**: `window.ai.languageModel` の利用可能性を確認。
- **セッション作成**: `window.ai.languageModel.create()` でセッションを確立。システムプロンプトとして「テキストの感情を分析し、ポジティブ、ネガティブ、中立のいずれか一単語で回答せよ」を設定。
- **DOM監視**: `MutationObserver` を使用してタイムラインの新しいツイートが出現するのを監視。
- **テキスト取得**: ツイート内のテキスト要素 (`data-testid="tweetText"`) を特定して内容を取得。
- **分析実行**: 取得したテキストをモデルに入力し、感情判定。
- **スタイル適用**: 結果が「ネガティブ」の場合、対象のツイート (`article` 要素) に `negative-tweet` クラスを付与。

#### [NEW] [content.js](file:///Users/nabettu/work/x-sentiment-analysis/content.js)
- ロジック実装。

### [styles.css]
- `.negative-tweet` クラスの定義。
- `opacity: 0.1` (または `0.2`) と `transition` を設定。
- `:hover` 時に `opacity: 1` に戻す設定。

#### [NEW] [styles.css](file:///Users/nabettu/work/x-sentiment-analysis/styles.css)
- スタイル定義。

## 検証計画

### 自動テスト
- 現時点ではブラウザ環境に依存するため、ユニットテストは作成しません。

### 手動検証手順
1. Chrome で `chrome://extensions` を開き、デベロッパーモードを有効にする。
2. 作成したディレクトリを「パッケージ化されていない拡張機能を読み込む」で読み込む。
3. `chrome://flags` の設定が正しいか確認する。
4. X.com (または Twitter.com) を開く。
5. コンソールログを確認し、モデルがロードされているか確認 (`Avaliable: ...` 等)。
6. タイムラインをスクロールし、ネガティブなツイートが薄くなっているか確認する。
7. 薄くなったツイートにマウスオーバーし、表示が元に戻るか確認する。
