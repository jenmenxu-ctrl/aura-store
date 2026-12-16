<p align="center">
  <img src="assets/repo-banner.svg" alt="AURA 香氛与美妆官网 Banner" width="100%">
</p>

<p align="center">
  <a href="https://jenmenxu-ctrl.github.io/aura-store/"><img src="https://img.shields.io/badge/在线商城-GitHub%20Pages-111827?style=flat-square" alt="在线商城"></a>
  <img src="https://img.shields.io/badge/视觉体系-Apple.com.cn%20极简风-4B5563?style=flat-square" alt="Apple 风格">
  <img src="https://img.shields.io/badge/包含页面-前台商城%20%2B%20管理后台-0284C7?style=flat-square" alt="前台加后台">
</p>

<p align="center">
  <b>AURA 奢华香氛与美妆官方网站</b>：沿用 `#FBFBFD` 苹果雪白视觉基调，打造 44px 极简导航栏、12 项菜单三栏下拉帷幕、全系列香氛与高定美妆陈列页以及独立后台管理界面。
</p>

- **在线体验**：https://jenmenxu-ctrl.github.io/aura-store/

---

## 首屏展示

<p align="center">
  <img src="assets/heroes/perfume.webp" alt="AURA 香氛主视觉" width="88%">
</p>

---

## 核心亮点

- **1:1 极简导航与帷幕交互**：严格参照 `44px` 顶部导航密度（12 项主导航 + 搜索 + 购物袋），鼠标悬停或点击即可平滑展开三栏分类帷幕。
- **高定视觉资产库**：覆盖 `assets/perfumes/`、`assets/beauty/`、`assets/heroes/` 及规格参数图（`assets/specs/`），搭配 WebP 预加载保证切屏顺滑。
- **前台 + 后台一体**：除了面向访客的 `index.html` 旗舰商城，仓库还自带 `admin.html` 与 `data/bootstrap.json` 数据结构便于快速预览商品管理流程。

---

## 目录结构

```text
aura-store/
├── index.html             # 前台商城首页
├── admin.html             # 商品与配置管理后台页面
├── css/
│   ├── apple.css          # 苹果官网设计规范样式
│   └── apple-cn.css       # 中文站排版与导航帷幕细节优化
├── js/                    # 菜单帷幕、搜索与购物袋前端交互
├── data/bootstrap.json    # 初始化商品与类目数据
└── assets/                # 香氛 / 美妆 / 首屏主图 / 规格细节资产
```

---

## 本地运行预览

```bash
git clone https://github.com/jenmenxu-ctrl/aura-store.git
cd aura-store
python3 -m http.server 8080
```

浏览器访问 `http://127.0.0.1:8080` 查看商城首页，访问 `http://127.0.0.1:8080/admin.html` 查看管理页。
