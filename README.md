# 徐若彤个人作品集

六页中文单页作品集网站，内容来自最新青雀简历文档。

## 当前阶段

- 已完成：首页、能力介绍、实习目录、实习详情、教育经历、联系页。
- 首页使用紫色星河图与轻量流动效果。
- 实习详情包含三张叠放卡片和作品图片/视频占位栏。
- 已加入 8 张公开产品图：AIGC 平台项目 5 张，直播间转化项目 3 张；生产社交实习不展示作品。
- 实习1项目2已加入 4 段 AIGC Demo 视频，支持缩略预览与控件播放。
- 先前预存的 2 段视频仍未确认归属，未展示。
- PDF 简历尚未补充。
- 尚未部署公网，待素材补齐并确认后执行。

## 技术栈

- React 19 + Vite 8
- 原生 CSS 响应式布局与动效
- 无数据库、无登录、无内网运行时依赖

## 本地命令

```bash
npm install --registry https://npm.corp.kuaishou.com/
npm run dev
npm run build
```

## 内容维护

- 结构化内容位于 `src/data/content.js`。
- 首页底图位于 `public/assets/hero-purple-stardust.png`。
- 后续作品图片、视频与 PDF 统一放在 `public/assets/portfolio/`。
