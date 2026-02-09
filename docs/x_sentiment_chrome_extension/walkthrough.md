# X Sentiment Analysis Extension Walkthrough

Chrome Prompt API (Gemini Nano) を使用して、X (旧Twitter) 上のネガティブな投稿を自動的に薄く表示する拡張機能です。

## 前提条件
この拡張機能を使用するには、Chrome Canary または Dev チャンネル (バージョン127以降推奨) が必要で、以下のフラグが設定されている必要があります。

1. `chrome://flags` を開く。
2. 以下のフラグを **Enabled** に設定する:
    - **"Prompt API for Gemini Nano"** (`#prompt-api-for-gemini-nano`)
    - **"Prompt API for Gemini Nano Multimodal Input"** (`#prompt-api-for-gemini-nano-multimodal-input`) (推奨)
3. **"Enables optimization guide on device"** (`#optimization-guide-on-device-model`) を **Enabled BypassPrefRequirement** に設定。
4. Chrome を再起動。
5. コンポーネントのダウンロード完了を確認 (`chrome://components` で `Optimization Guide On Device Model` を確認)。

## インストール手順
1. Chrome で `chrome://extensions` を開く。
2. 右上の「デベロッパーモード」をオンにする。
3. 「パッケージ化されていない拡張機能を読み込む」をクリック。
4. プロジェクトのルートディレクトリ (`/Users/nabettu/work/x-sentiment-analysis`) を選択。 (以前のバージョンがインストールされている場合は、更新ボタンまたは再読み込みを行ってください)

## 動作確認
1. [X (Twitter)](https://x.com/home) にアクセスまたはリロードする。
2. デベロッパーツール (F12) を開き、「コンソール」タブを確認。
   - `X Sentiment Analysis: AI model available (status: readily/after-download)` と表示されていることを確認。
   - `X Sentiment Analysis: AI Session created.` と表示されれば準備完了。
3. タイムラインをスクロールする。
4. コンソールに `[Analysis] Sentiment: ...` というログが表示されるのを確認。
5. **ネガティブ (NEGATIVE)** と判定されたツイートが薄く (透明度低下) 表示されていることを確認。
   - ツイートにマウスオーバーすると、元の表示に戻ります。

## トラブルシューティング
- **"LanguageModel API not found" と表示される**: フラグ設定を見直してください。特に `#prompt-api-for-gemini-nano` が有効になっているか確認してください。
- **"AI model not available" と表示される**: モデルのダウンロード完了を待ってください。
- **ログが出ない**: ページをリロードしてみてください。
