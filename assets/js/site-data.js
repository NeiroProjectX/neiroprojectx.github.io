/**
 * Neiro 官网集中配置与高清截图映射表（1206×2622 原生分辨率）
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
    light64: "assets/favicon-light-64.png?v=3",
    light192: "assets/favicon-light-192.png?v=3",
    light256: "assets/favicon-light-256.png?v=3",
    dark64: "assets/favicon-dark-64.png?v=3",
    dark192: "assets/favicon-dark-192.png?v=3",
    dark256: "assets/favicon-dark-256.png?v=3"
  },
  screens: {
    // Hero 五屏舞台
    "hero-home-card": {
      light: "assets/screens/ios/IMG_4250.webp",
      dark: "assets/screens/ios/IMG_4249.webp",
      alt: "Neiro 主页卡片视图",
      skeleton: "grid"
    },
    "hero-home-list": {
      light: "assets/screens/ios/IMG_4254.webp",
      dark: "assets/screens/ios/IMG_4253.webp",
      alt: "Neiro 主页列表视图",
      skeleton: "list"
    },
    "hero-player": {
      light: "assets/screens/ios/IMG_4341.webp",
      dark: "assets/screens/ios/IMG_4244.webp",
      alt: "Neiro 全屏播放器",
      skeleton: "player"
    },
    "hero-lyrics": {
      light: "assets/screens/ios/IMG_4342.png",
      dark: "assets/screens/ios/IMG_4245.png",
      alt: "Neiro 全屏同步字幕",
      skeleton: "lyrics"
    },
    "hero-source-pick": {
      light: "assets/screens/ios/IMG_4256.webp",
      dark: "assets/screens/ios/IMG_4255.png",
      alt: "Neiro 切换来源与外源选取",
      skeleton: "sheet"
    },

    // 浏览层 · 长按快捷预览
    "browse-trigger": {
      light: "assets/screens/ios/IMG_4250.webp",
      dark: "assets/screens/ios/IMG_4249.webp",
      alt: "Neiro 主页作品流",
      skeleton: "grid"
    },
    "browse-longpress": {
      light: "assets/screens/ios/IMG_4251.webp",
      dark: "assets/screens/ios/IMG_4252.webp",
      alt: "Neiro 长按放大预览与快捷菜单",
      skeleton: "detail"
    },

    // 详情层
    "work-detail": {
      light: "assets/screens/ios/IMG_4243.webp",
      dark: "assets/screens/ios/IMG_4242.webp",
      alt: "Neiro 作品详情与音轨目录",
      skeleton: "detail"
    },
    "work-relations": {
      light: "assets/screens/ios/IMG_4270.webp",
      dark: "assets/screens/ios/IMG_4269.webp",
      alt: "Neiro 目录树、系列、社团与声优关联",
      skeleton: "list"
    },

    // 听觉档案三屏
    "listening-stats": {
      light: "assets/screens/ios/IMG_4261.webp",
      dark: "assets/screens/ios/IMG_4262.webp",
      alt: "Neiro 收听统计、作息与日历热力图",
      skeleton: "detail"
    },
    "taste-radar": {
      light: "assets/screens/ios/IMG_4264.webp",
      dark: "assets/screens/ios/IMG_4263.webp",
      alt: "Neiro 癖好雷达 玉玦罗盘",
      skeleton: "player"
    },
    "my-progress": {
      light: "assets/screens/ios/IMG_4260.webp",
      dark: "assets/screens/ios/IMG_4259.webp",
      alt: "Neiro 我的进度分类管理",
      skeleton: "grid"
    },

    // 设置、账号、网络与存储四屏
    "settings-main": {
      light: "assets/screens/ios/IMG_4248.webp",
      dark: "assets/screens/ios/IMG_4246.png",
      alt: "Neiro 设置与继续收听",
      skeleton: "list"
    },
    "account-switch": {
      light: "assets/screens/ios/IMG_4257.webp",
      dark: "assets/screens/ios/IMG_4258.png",
      alt: "Neiro 多账号隔离切换",
      skeleton: "sheet"
    },
    "network-proxy": {
      light: "assets/screens/ios/IMG_4330.png",
      dark: "assets/screens/ios/IMG_4329.png",
      alt: "Neiro 网络代理、自建 Kikoeru 与镜像测速",
      skeleton: "list"
    },
    "storage-manage": {
      light: "assets/screens/ios/IMG_4266.png",
      dark: "assets/screens/ios/IMG_4265.png",
      alt: "Neiro 存储管理与备份恢复",
      skeleton: "list"
    },

    // 偏好、颜色与交互预设三屏
    "preferences-root": {
      light: "assets/screens/ios/preferences_light.png",
      dark: "assets/screens/ios/preferences_dark.png",
      alt: "Neiro 偏好设定与功能开关",
      skeleton: "list"
    },
    "preferences-theme": {
      light: "assets/screens/ios/IMG_4268.png",
      dark: "assets/screens/ios/IMG_4267.png",
      alt: "Neiro 颜色模式与悬浮歌词配色",
      skeleton: "detail"
    },
    "interaction-presets": {
      light: "assets/screens/ios/IMG_4334.png",
      dark: "assets/screens/ios/IMG_4333.png",
      alt: "Neiro 交互预设与展示规则",
      skeleton: "list"
    },

    // 锁屏伪装双屏
    "disguise-settings": {
      light: "assets/screens/ios/IMG_4331.png",
      dark: "assets/screens/ios/IMG_4332.png",
      alt: "Neiro 锁屏伪装配置",
      skeleton: "detail"
    },
    "disguise-lockscreen": {
      light: "assets/screens/ios/IMG_4338.webp",
      dark: "assets/screens/ios/IMG_4338.webp",
      alt: "Neiro 锁屏实机伪装效果",
      skeleton: "player"
    }
  }
};
