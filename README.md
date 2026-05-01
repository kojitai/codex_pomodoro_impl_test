# Pomodoro Purpose Tracker

作業前の目的と作業後の結果を記録できるポモドーロタイマーです。

## 使用技術
- React + TypeScript + Vite
- React Hooks
- Vitest
- Docker Compose

## 起動方法
### npm
```bash
npm install
npm run dev
```

### Docker
```bash
docker compose up --build
```

## 主な機能
- 作業/短休憩/長休憩タイマー
- Start/Pause/Reset
- 4回ごとに長休憩へ自動遷移
- 目的入力（作業中も編集可）
- 作業終了時の結果記録（保存またはスキップ）
- 履歴保存・削除（localStorage）
- 設定保存（localStorage）

## ディレクトリ構成
仕様にある構成に準拠しています。
