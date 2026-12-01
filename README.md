# Yijie GU — 学术个人主页

一个纯静态的个人学术主页：介绍**研究方向**与**学术背景**，无框架、无构建步骤、无外部依赖（头像除外）。

```
homepage/
├── index.html          # 页面内容（主要编辑点）
├── assets/
│   ├── style.css       # 设计系统：浅色 / 深色主题、响应式、打印样式
│   └── main.js         # 主题切换、滚动进度、导航高亮、入场动画
└── README.md
```

## 本地预览

```bash
cd ~/homepage
python3 -m http.server 8080 --bind 0.0.0.0
# 打开 http://127.0.0.1:8080
```

也可以直接用浏览器打开 `index.html`（双斜杠协议下头像、字体、脚本均正常）。

## 内容来源与待补充项

页面中的事实均来自公开的 GitHub 资料（个人资料页 + 6 个公开仓库 + 各仓库 README），
**没有虚构学历、导师、论文、奖项或邮箱**。以下信息尚未公开，可按需补充：

| 位置 | 说明 |
| --- | --- |
| `<h1>` 与 hero 卡片 | 当前使用 GitHub 显示名 `Yijie GU` / 账号 `@Yimeng705`，如需中文姓名请替换 |
| 「学术背景」院校卡片 | 仅有「中山大学 · 广东珠海」（来自 GitHub company / location），**学位、年级、专业、起止时间未填写** |
| 联系方式 | 邮箱未知，默认以 GitHub 为入口；`index.html` 的 contact 区留有注释掉的 `mailto:` 按钮 |
| 页脚 | 「最后更新」日期为 2026-12-01，修改内容后请同步 |

## 常见修改

- **换头像**：替换 `#avatar` 的 `src`（默认取 GitHub 头像 `avatars.githubusercontent.com/u/145120755?v=4`，加载失败会自动降级为 `YG` 首字母）。
- **加邮箱**：在 `index.html` 里取消 contact 区 `mailto:` 按钮的注释并填入地址，同时删除 `.contact-note` 那一行。
- **新增研究方向**：复制 `.card-grid` 中的 `<article class="card reveal">`，编号用 `R5`。
- **新增项目**：复制 `.proj-grid` 中的 `<a class="proj reveal">`，`--dot` 处填 GitHub 语言色。
- **主题**：默认跟随系统；右上角按钮手动切换后写入 `localStorage`。配色集中在 `assets/style.css` 的 `:root` 与 `[data-theme="dark"]`。

## 部署

**GitHub Pages（推荐）**：仓库名用 `Yimeng705.github.io`，把本目录文件放到仓库根目录，
推送后在 Settings → Pages 选择 `main` 分支根目录，地址即 `https://yimeng705.github.io/`。

**其他**：任意静态托管（Vercel / Netlify / Cloudflare Pages）直接上传目录即可，无需构建命令与输出目录设置。

## 技术要点

- 语义化 HTML（`main` / `section` / `article` / `aria-labelledby` / skip link），可键盘完整操作。
- 深浅色主题：首帧前内联脚本应用，避免闪烁；遵循 `prefers-color-scheme`。
- `IntersectionObserver` 驱动入场动画与导航高亮，`prefers-reduced-motion` 下自动关闭动画。
- 响应式断点 1024 / 760 px；打印样式可另存为 PDF（隐藏导航与按钮）。
