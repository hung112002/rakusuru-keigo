# Rakusuru Keigo (らくする敬語)

Easy-to-use polite Japanese message generator for foreign workers in Japan.

## Demo
Please open `dist/index.html` after building, or use `npm run dev`.

## Features
- **Multi-language UI**: Switch between English and Japanese (UI) and generate messages in JP/EN/VN.
- **Scenario Based**: Pre-defined templates for Lateness (Train/Sick), Absence, Reports, etc.
- **One-Tap Copy**: Copy the generated Japanese text instantly.
- **Offline Capable**: Helper app logic runs entirely in the browser.
- **History & Favorites**: Save frequently used messages (stored in localStorage).

## How to use
1. **Select Scenario**: Choose what you need (e.g., "Late (Train Delay)").
2. **Fill Details**: Enter recipient (Manager), time, reason.
3. **Generate**: Tap "Generate Message".
4. **Copy & Send**: Copy the Japanese text and paste it into LINE/Slack/Email.

## Tech Stack
- React (Vite)
- Vanilla CSS (Glassmorphism Design)
- LocalStorage (Persistence)

## Local Development
```bash
npm install
npm run dev
```

## Disclaimer / 免責事項
This app provides message templates for convenience using automated rules. Please verify the content yourself before sending. Do not input sensitive personal information.
本アプリはテンプレート生成ツールです。内容の正確性を法的に保証するものではありません。送信前にご自身で確認してください。
