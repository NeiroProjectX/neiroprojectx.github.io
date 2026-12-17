# Neiro Official Website (`neiroprojectx.github.io`)

Neiro 原生 ASMR 播放器静态宣传与分发主页，托管于 GitHub Pages。

## 目录结构

```text
.
├─ index.html              # 主页（iOS 展示与双端分发入口）
├─ .nojekyll               # 跳过 Jekyll 构建，直接发布静态资源
└─ assets/
   ├─ icon-light.png       # 浅色应用图标 & Favicon
   ├─ icon-dark.png        # 深色应用图标
   ├─ og-cover.png         # 社交平台链接分享预览封面 (1200x630)
   ├─ styles/main.css      # 主题令牌、液态玻璃、骨架屏 Shimmer、响应式布局
   ├─ js/site-data.js      # 链接与各屏幕浅/深双色截图配置表
   ├─ js/app.js            # 骨架屏加载切换、3D 舞台交互与灯箱逻辑
   └─ screens/ios/         # iOS 实机展示截图（已优化 720px JPEG）
```

## 后续扩展指引

- **替换或新增功能截图**：在 `assets/screens/` 下放入新图，并于 `assets/js/site-data.js` 补充或更新对应条目（支持 `grid` / `list` / `player` / `lyrics` / `sheet` / `detail` 六种骨架屏样式）。
- **上线独立 Android 页面**：新建 `android/index.html`（或根目录 `android.html`）并在 `assets/screens/android/` 放入对应真机图，直接复用同一套 `assets/styles/main.css` 与 `assets/js/app.js`。
