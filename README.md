# 部落格網站

## 正式站對應

本專案 `blog` 部署於 `/home/blog.iistw.com`，Nginx 將 [blog-old.iistw.com](https://blog-old.iistw.com) 轉送至 6006。

[blog.iistw.com](https://blog.iistw.com) 使用另一個專案 `blog-v2`，部署於 `/home/blog-old.iistw.com`，使用 6004。

## 技術環境

### 前端

- Next.js

### 後端

- Node.js
- Express.js
- Mongoose

### 資料庫

- MongoDB

### 其他

- React icons
- JWT
- next-pwa
- md-editor-rt

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev