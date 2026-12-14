---
title: Aurora 数据看板
description: 一个面向小团队的实时数据看板，支持自定义指标与告警。
date: 2026-11-20
link: https://example.com/aurora
repo: https://github.com/kaleo-photograph/aurora
tags:
  - Web
  - 数据可视化
  - TypeScript
featured: true
draft: false
---

## 项目背景

小团队往往没有专门的数据团队，但每个人都需要看数据。Aurora 的目标是让「看数据」这件事变得像打开网页一样简单。

## 我做了什么

- 设计了可拖拽的指标卡片布局
- 实现了基于 WebSocket 的实时数据更新
- 用 Canvas 重写了图表渲染层，大数据量下依然流畅

## 技术栈

TypeScript、React、D3.js、Node.js、WebSocket
