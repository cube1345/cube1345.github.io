---
title: 热敏电阻采样模拟前端（AFE）
date: 2026-09-02 00:00:00
hide: true
description: 高精度模拟信号调理 / 传感器接口板：恒流源激励 + 仪表放大器采集 + 精密基准 + 多通道 DAC 模拟量输出。
cover: /images/posts/re-min-dian-zu-cai-yang-afe/01.png
cover_type: img
stack:
  - 恒流源
  - 仪表放大器
  - 精密基准
  - DAC
  - 嘉立创 EDA
group: 硬件
order: 9
toc: true
---

# 热敏电阻采样模拟前端（AFE）

![热敏电阻采样模拟前端](/images/posts/re-min-dian-zu-cai-yang-afe/01.png)

这是一块**高精度模拟信号调理 / 传感器接口板（模拟前端 AFE）**，核心功能是：**恒流源激励 + 仪表放大器采集 + 精密基准 + 多通道 DAC 模拟量输出**。

## 设计要点

- **恒流源激励**：为热敏电阻等传感器提供稳定的激励电流。
- **仪表放大器采集**：高共模抑制比的仪表放大器，采集微弱差分信号。
- **精密基准**：为 ADC/DAC 提供高精度参考电压。
- **多通道 DAC 输出**：提供多路模拟量输出。
