# 古一杰 · Yijie GU — 个人主页

面向**实习求职**与学术展示的静态个人主页：无框架、无构建步骤、无外部依赖（头像除外）。

- 线上地址：<https://yimeng705.github.io/>
- 源码仓库：<https://github.com/Yimeng705/Yimeng705.github.io>

```
homepage/
├── index.html            # 主页（主要编辑点）
├── resume.html           # A4 简历页（打印 / 存 PDF，2 页内）
├── assets/
│   ├── style.css         # 主页设计系统：深浅色、响应式、打印
│   ├── resume.css        # 简历页版式：屏幕纸张预览 + A4 打印
│   └── main.js           # 主题、滚动进度、导航高亮、入场动画、点击显示联系方式
├── .github/workflows/pages.yml   # 推送即自动部署到 GitHub Pages
└── README.md
```

## 页面结构

| 区块 | 内容 |
| --- | --- |
| Hero | 姓名、中山大学人工智能 2023 级本科、**求职意向**（机器人运动控制 / 强化学习算法 / 规控算法实习生）、关键数据（URKL 8/60、4096 并行环境、5 段项目） |
| 01 研究方向 | VLA 与世界模型（毕设）· 强化学习与足式/人形运动控制 · 三维视觉与稠密重建 · 机器人规划与控制 |
| 02 教育背景 | 中山大学（2023.09–至今）、核心课程、Neurobot 实验室（导师：魏天琪）、工程闭环能力 |
| 03 项目经历 | URKL T800 sim2sim · Isaac Sim+PPO 双足行走 · 3DGS 稠密视觉 SLAM · 动态避障轨迹规划 · 占据栅格建图 + 开源仓库条 |
| 04 技能 | 强化学习 / 机器人开发 / 运动规划与控制 / 仿真平台 / 编程语言 / 深度学习框架 / 工程工具 / 语言 |
| 05 荣誉与评价 | 4 项获奖 + 3 条自我评价 |
| 06 联系 | 求职意向、点击显示邮箱与电话、GitHub、A4 简历入口 |

主页 hero 下方还有一条**关键数据带**（URKL 8/60、4096 并行环境、42× 渲染加速、ATE↓38.4%、能耗 24%），教育背景下方有**成长轨迹**（2023→2026 五站）与 **Isaac Sim → MuJoCo → T801 实机**的迁移链路图。

## A4 简历页（resume.html）

- 独立的打印版式：`@page A4`、9.4pt、两页内，白底黑字（与站点主题无关）
- 打开 `/resume.html` → 右下角「打印 / 存为 PDF」→ 目标另存为 PDF 即可投递
- 联系方式同样以 base64 存于 `data-payload`，由 JS 解码后填入，源码中无明文
- 内容顺序：教育背景 → 项目经历（5 段）→ 研究方向 → 专业技能 → 获奖 → 自我评价 → 开源仓库

## 联系方式（点击显示）

邮箱与电话**不以明文出现在 HTML 中**，而是以 base64 存在 `data-payload` 属性里，点击后由 JS 解码并生成 `mailto:` / `tel:` 链接：

```html
<button class="btn btn-primary reveal-contact" type="button"
        data-kind="email" data-payload="Z3V5ajI1QG1haWwyLnN5c3UuZWR1LmNu">
  <span class="reveal-label">点击显示邮箱</span>
</button>
```

- `data-kind`：`email` → `mailto:`，`tel` → `tel:`
- 要换号码，先编码再替换 payload：
  ```bash
  printf '新邮箱或电话' | base64
  ```
- 注意：base64 只是**防爬虫**，不是加密——能显著减少邮件/电话被批量抓取，但知道套路的人仍可解码。若需要真正保密就不要放在公开页面。
- 关掉点击显示：把 `data-payload` 属性换成直接的 `<a href="mailto:...">` 即可。

## 本地预览

```bash
cd ~/homepage
python3 -m http.server 8080 --bind 127.0.0.1
# 打开 http://127.0.0.1:8080
```

也可以直接用浏览器打开 `index.html`。**注意**：本地服务不要指向仓库根目录以外的副本，`~/homepage` 就是唯一源目录。

## 部署（GitHub Pages）

- 推送到 `main` → GitHub Actions 自动构建发布（约 20 秒）
- 工作流中的 `actions/configure-pages@v5` 带 `enablement: true`，首次运行自动开启 Pages，无需手动设置
- 发布前删除 `.git`，避免版本库被一起发布
- 手动触发：仓库 Actions → **Deploy to GitHub Pages** → Run workflow

## 常见修改

- **换头像**：替换 `#avatar` 的 `src`（默认取 GitHub 头像，失败时降级为首字「古」）。
- **改项目**：在 `#projects` 的 `.exp-list` 里复制一个 `<article class="exp">`；`exp-role` 是角色标签，`exp-time` 是时间，`exp-metric` 放量化结果。
- **改技能/获奖**：分别对应 `.skill-grid` 与 `.honor-list`，都是纯 HTML 列表。
- **主题**：默认跟随系统，右上角可切换并记忆；配色在 `assets/style.css` 的 `:root` 与 `[data-theme="dark"]`。

## 技术要点

- 语义化 HTML（`main` / `section` / `article` / `aria-labelledby` / skip link），可键盘完整操作。
- 深浅色主题：首帧前内联脚本应用，避免闪烁；遵循 `prefers-color-scheme`。
- `IntersectionObserver` 驱动入场动画与导航高亮；`prefers-reduced-motion` 下自动关闭动画。
- 响应式断点 1024 / 760 px；打印样式可直接「打印 / 存为 PDF」，新增区块均设置 `break-inside: avoid`。
- 无 JS 时通过 `<noscript>` 回退，除联系方式外的内容均完整可见。
