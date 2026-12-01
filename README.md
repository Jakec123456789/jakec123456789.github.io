# 古一杰 · Yijie GU — 学术个人主页

介绍**研究方向**与**学术背景**的静态个人主页：无框架、无构建步骤、无外部依赖（头像除外）。

- 线上地址：<https://yimeng705.github.io/>
- 源码仓库：<https://github.com/Yimeng705/Yimeng705.github.io>

```
homepage/
├── index.html            # 页面内容（主要编辑点）
├── assets/
│   ├── style.css         # 设计系统：深浅色主题、响应式、打印样式
│   └── main.js           # 主题切换、滚动进度、导航高亮、入场动画
├── .github/workflows/pages.yml   # 推送即自动部署到 GitHub Pages
└── README.md
```

## 内容

| 项目 | 内容 |
| --- | --- |
| 姓名 | 古一杰 · Yijie GU · GitHub @Yimeng705 |
| 院校 | 中山大学 · 人工智能 · 2023 级本科（大四在读）· 珠海校区 |
| 邮箱 | guyj25@mail2.sysu.edu.cn |
| 研究方向 | 三维视觉与稠密重建（3DGS / SLAM）· 机器学习与序列推荐 · 多智能体协同与追逃博弈 · 人机交互与端侧应用 |
| 代表项目 | CV_Final、mlfinalwork、Intercepting Rogue Robots、snake（鸿蒙）、bruce-web-test-platform |

页面中的研究经历均对应公开仓库与仓库 README 的真实内容，未虚构论文、奖项或导师信息。

## 本地预览

```bash
cd ~/homepage
python3 -m http.server 8080 --bind 0.0.0.0
# 打开 http://127.0.0.1:8080
```

也可以直接用浏览器打开 `index.html`。

## 部署（GitHub Pages）

仓库 `Yimeng705/Yimeng705.github.io` 已配置：

- 推送到 `main` 分支 → GitHub Actions 自动构建并发布
- 工作流中的 `actions/configure-pages` 带 `enablement: true`，首次运行会自动开启 Pages，无需在设置里手动勾选
- 发布前会删除 `.git`，避免版本库被一起发布

手动触发：仓库 Actions → **Deploy to GitHub Pages** → Run workflow。

## 常见修改

- **换头像**：替换 `#avatar` 的 `src`（默认取 GitHub 头像，加载失败自动降级为 `古` 首字母）。
- **改邮箱**：搜索 `guyj25@mail2.sysu.edu.cn`，共 5 处（hero 卡片、联系方式按钮、联系信息、页脚、结构化说明）。
- **新增研究方向**：复制 `.card-grid` 中的 `<article class="card reveal">`，编号用 `R5`。
- **新增项目**：复制 `.proj-grid` 中的 `<a class="proj reveal">`，`--dot` 处填 GitHub 语言色。
- **主题**：默认跟随系统；右上角按钮可手动切换并记忆。配色在 `assets/style.css` 的 `:root` 与 `[data-theme="dark"]`。

## 技术要点

- 语义化 HTML（`main` / `section` / `article` / `aria-labelledby` / skip link），可键盘完整操作。
- 深浅色主题：首帧前内联脚本应用，避免闪烁；遵循 `prefers-color-scheme`。
- `IntersectionObserver` 驱动入场动画与导航高亮；`prefers-reduced-motion` 下自动关闭动画。
- 响应式断点 1024 / 760 px；打印样式可另存为 PDF（隐藏导航与按钮）。
- 无 JS 时通过 `<noscript>` 回退，内容仍完整可见。
