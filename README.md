# X Sentiment Analysis Chrome Extension

X (旧Twitter) の投稿をChrome組み込みAI (Gemini Nano) で感情分析し、ネガティブな投稿を薄く表示するChrome拡張機能です。

## 参考記事
本拡張機能の実装およびセットアップ方法は、以下の記事を参考にしています。
- [ブラウザだけで高速かつ無限に文章・音声・画像のAIを使う事ができるGemini Nanoを試してみる](https://zenn.dev/finatext/articles/236a27fa78817d)

## セットアップ方法 (Chrome組み込みAIの有効化)

この拡張機能を使用するには、Chrome (Canary または Dev チャンネル推奨、バージョン127以降) で以下のフラグ設定を行い、ブラウザ組み込みAIを有効にする必要があります。

1. Chromeのアドレスバーに `chrome://flags` と入力して開きます。
2. 以下のフラグを検索し、設定を変更します。

    - **Prompt API for Gemini Nano**
        - `chrome://flags/#prompt-api-for-gemini-nano`
        - 設定: **Enabled**
    - **Prompt API for Gemini Nano Multimodal Input** (推奨)
        - `chrome://flags/#prompt-api-for-gemini-nano-multimodal-input`
        - 設定: **Enabled**
    - **Enables optimization guide on device**
        - `chrome://flags/#optimization-guide-on-device-model`
        - 設定: **Enabled BypassPrefRequirement**

3. 画面下の「Relaunch」ボタンを押してChromeを再起動します。
4. **コンポーネントの確認**:
    - `chrome://components` を開きます。
    - **Optimization Guide On Device Model** を探し、「Check for update」をクリックするか、バージョンが表示されていることを確認します。
    - 「Status - Component not downloaded」の場合はダウンロード完了まで待ちます。

## インストール方法

1. Chromeで `chrome://extensions` を​​開きます。
2. 右上の「デベロッパーモード」をオンにします。
3. 「パッケージ化されていない拡張機能を読み込む」をクリックします。
4. 本プロジェクトのディレクトリ (`/hogehode/x-sentiment-analysis`) を選択します。

## 使い方

1. X (https://x.com) を開きます。
2. タイムライン上の投稿が自動的に読み込まれ、感情分析が行われます。
    - 初回利用時はモデルのダウンロードが必要な場合があります。
3. コンソール (F12 > Console) に `X Sentiment Analysis: AI model available` と表示されていれば動作しています。
4. **ネガティブ (NEGATIVE)** と判定された投稿は自動的に薄く表示されます。
    - 薄くなった投稿にマウスカーソルを合わせると、元の表示に戻ります。
