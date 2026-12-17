/**
 * Neiro 官网集中配置与截图映射表
 *
 * 扩展说明：
 * 1. 更新现有界面截图：只需替换对应键的 light / dark 路径。
 * 2. 扩充 Android 专属界面展示页：可在 SCREENS_CATALOG 中新增 android-* 键并新增 android.html 复用主样式与 app.js。
 */
window.NEIRO_SITE = {
  links: {
    github: "https://github.com/NeiroProjectX/Neiro",
    org: "https://github.com/NeiroProjectX",
    releases: "https://github.com/NeiroProjectX/Neiro/releases",
    issues: "https://github.com/NeiroProjectX/Neiro/issues",
    license: "https://github.com/NeiroProjectX/Neiro/blob/main/LICENSE",
    notice: "https://github.com/NeiroProjectX/Neiro/blob/main/NOTICE",
    altstoreSource: "https://github.com/NeiroProjectX/Neiro/releases/latest/download/altstore-source.json",
    telegram: "https://t.me/+kwwQcfxFvU9kZjhi",
    afdian: "https://afdian.com/a/yuunagi"
  },
  icons: {
    light: "assets/icon-light.png",
    dark: "assets/icon-dark.png"
  },
  favicons: {
    light32: "assets/favicon-light-32.png",
    light64: "assets/favicon-light-64.png",
    light192: "assets/favicon-light-192.png",
    dark32: "assets/favicon-dark-32.png",
    dark64: "assets/favicon-dark-64.png",
    dark192: "assets/favicon-dark-192.png"
  },
  screens: {
    // Hero 五屏舞台
    "hero-home-card": {
      light: "assets/screens/ios/IMG_4250.jpg",
      dark: "assets/screens/ios/IMG_4249.jpg",
      alt: "Neiro 主页卡片视图",
      skeleton: "grid"
    },
    "hero-home-list": {
      light: "assets/screens/ios/IMG_4254.jpg",
      dark: "assets/screens/ios/IMG_4253.jpg",
      alt: "Neiro 主页列表视图",
      skeleton: "list"
    },
    "hero-player": {
      light: "assets/screens/ios/player_light.jpg",
      dark: "assets/screens/ios/IMG_4244.jpg",
      alt: "Neiro 全屏播放器",
      skeleton: "player"
    },
    "hero-lyrics": {
      light: "assets/screens/ios/lyrics_light.jpg",
      dark: "assets/screens/ios/IMG_4245.jpg",
      alt: "Neiro 全屏同步字幕",
      skeleton: "lyrics"
    },
    "hero-source-pick": {
      light: "assets/screens/ios/IMG_4256.jpg",
      dark: "assets/screens/ios/IMG_4255.jpg",
      alt: "Neiro 切换来源与外源选取",
      skeleton: "sheet"
    },

    // 浏览层 · 长按快捷预览
    "browse-trigger": {
      light: "assets/screens/ios/IMG_4250.jpg",
      dark: "assets/screens/ios/IMG_4249.jpg",
      alt: "Neiro 主页作品流",
      skeleton: "grid"
    },
    "browse-longpress": {
      light: "assets/screens/ios/IMG_4251.jpg",
      dark: "assets/screens/ios/IMG_4252.jpg",
      alt: "Neiro 长按放大预览与快捷菜单",
      skeleton: "detail"
    },

    // 详情层
    "work-detail": {
      light: "assets/screens/ios/IMG_4243.jpg",
      dark: "assets/screens/ios/IMG_4242.jpg",
      alt: "Neiro 作品详情与音轨目录",
      skeleton: "detail"
    },
    "work-relations": {
      light: "assets/screens/ios/IMG_4270.jpg",
      dark: "assets/screens/ios/IMG_4269.jpg",
      alt: "Neiro 目录树、系列、社团与声优关联",
      skeleton: "list"
    },

    // 听觉档案三屏
    "listening-stats": {
      light: "assets/screens/ios/IMG_4261.jpg",
      dark: "assets/screens/ios/IMG_4262.jpg",
      alt: "Neiro 收听统计、作息与日历热力图",
      skeleton: "detail"
    },
    "taste-radar": {
      light: "assets/screens/ios/IMG_4264.jpg",
      dark: "assets/screens/ios/IMG_4263.jpg",
      alt: "Neiro 癖好雷达 玉玦罗盘",
      skeleton: "player"
    },
    "my-progress": {
      light: "assets/screens/ios/IMG_4260.jpg",
      dark: "assets/screens/ios/IMG_4259.jpg",
      alt: "Neiro 我的进度分类管理",
      skeleton: "grid"
    },

    // 设置、账号、网络与存储四屏
    "settings-main": {
      light: "assets/screens/ios/IMG_4248.jpg",
      dark: "assets/screens/ios/IMG_4246.jpg",
      alt: "Neiro 设置与继续收听",
      skeleton: "list"
    },
    "account-switch": {
      light: "assets/screens/ios/IMG_4257.jpg",
      dark: "assets/screens/ios/IMG_4258.jpg",
      alt: "Neiro 多账号隔离切换",
      skeleton: "sheet"
    },
    "network-proxy": {
      light: "assets/screens/ios/proxy_light.jpg",
      dark: "assets/screens/ios/proxy_dark.jpg",
      alt: "Neiro 网络代理、自建 Kikoeru 与镜像测速",
      skeleton: "list"
    },
    "storage-manage": {
      light: "assets/screens/ios/IMG_4266.jpg",
      dark: "assets/screens/ios/IMG_4265.jpg",
      alt: "Neiro 存储管理与备份恢复",
      skeleton: "list"
    },

    // 偏好、颜色与交互预设三屏
    "preferences-root": {
      light: "assets/screens/ios/preferences_light.jpg",
      dark: "assets/screens/ios/preferences_dark.jpg",
      alt: "Neiro 偏好设定与功能开关",
      skeleton: "list"
    },
    "preferences-theme": {
      light: "assets/screens/ios/IMG_4268.jpg",
      dark: "assets/screens/ios/IMG_4267.jpg",
      alt: "Neiro 颜色模式与悬浮歌词配色",
      skeleton: "detail"
    },
    "interaction-presets": {
      light: "assets/screens/ios/interaction_light.jpg",
      dark: "assets/screens/ios/interaction_dark.jpg",
      alt: "Neiro 交互预设与展示规则",
      skeleton: "list"
    },

    // 锁屏伪装双屏
    "disguise-settings": {
      light: "assets/screens/ios/disguise_light.jpg",
      dark: "assets/screens/ios/disguise_dark.jpg",
      alt: "Neiro 锁屏伪装配置",
      skeleton: "detail"
    },
    "disguise-lockscreen": {
      light: "assets/screens/ios/disguise_lockscreen.jpg",
      dark: "assets/screens/ios/disguise_lockscreen.jpg",
      alt: "Neiro 锁屏伪装实机效果",
      skeleton: "player"
    }
  }
};
