# 個人作品集網站 — 林睿哲

一個使用 **Next.js + TypeScript + Tailwind CSS** 打造的現代化、極簡風格個人作品集網站。

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-15.2-black)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4)

## ✨ 特色功能

- 極簡現代設計（深色為主 + 優雅動畫）
- 完整響應式（手機 / 平板 / 桌面完美呈現）
- 平滑捲動導航 + 行動版漢堡選單
- 可切換主題（深色 / 淺色）
- 6 個精選作品 + 互動式彈出視窗（Modal）
- 作品集分類篩選（全部 / Web App / Mobile App / Design System）
- 漂亮的聯絡表單（使用 Sonner 提示）
- Framer Motion 流暢動畫
- 完全使用 TypeScript 開發

## 快速開始

```bash
# 安裝依賴（已完成）
npm install

# 啟動開發伺服器
npm run dev

# 建置正式版
npm run build
npm start
```

開啟 [http://localhost:3000](http://localhost:3000) 查看網站。

## 如何自訂成你的作品集

所有內容都集中在一個檔案，修改非常容易：

### 1. 個人資訊
檔案：`app/page.tsx` → `PERSONAL` 物件

```ts
const PERSONAL = {
  name: "你的名字",
  title: "你的職稱",
  location: "城市，國家",
  email: "you@email.com",
  ...
};
```

### 2. 技能
修改 `SKILLS` 陣列（名稱、百分比、分類）

### 3. 作品集
最重要！修改 `PROJECTS` 陣列：

- `title`、`description`、`longDescription`
- `category`（對應篩選按鈕）
- `tech` 技術標籤
- `image`：可以換成真實圖片路徑（放在 public/images）
- `liveUrl`、`githubUrl`

### 4. 工作經歷
修改 `EXPERIENCES` 陣列

### 5. 顏色與風格
- 主色調在 `app/globals.css` 的 `:root` 變數 `--accent`
- 整體色系使用 Tailwind zinc + indigo

### 6. 圖片
目前使用優雅的 CSS gradient 作為專案視覺占位。
你可以：
- 在 `public/images` 放真實截圖
- 在專案物件中改 `image` 為 `/images/project1.jpg`

## 技術棧

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS 3**
- **Framer Motion**（動畫）
- **Lucide React**（圖示）
- **Sonner**（美觀提示訊息）

## 部署建議

推薦部署平台：
- **Vercel**（最簡單，一鍵部署）
- Netlify
- Cloudflare Pages

```bash
# Vercel 部署
npm i -g vercel
vercel
```

## 授權

MIT

---

> 此作品集由 Grok 4.3 為你量身打造。如需調整任何設計、增加語言切換、加入真實照片或串接真實表單 API，隨時告訴我！
