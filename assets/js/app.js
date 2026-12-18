(function () {
  const site = window.NEIRO_SITE;
  if (!site) return;

  const html = document.documentElement;
  function currentTheme() {
    return html.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  /* 1. 根据页面布局类型生成对应的原生骨架屏模板（未加载完成前显示 Shimmer） */
  function buildSkeletonMarkup(kind) {
    switch (kind) {
      case "player":
        return (
          '<div class="skel-bar" style="width:38%;margin:0 auto"></div>' +
          '<div class="skel-card" style="height:44%;margin-top:6px"></div>' +
          '<div class="skel-bar" style="width:74%"></div>' +
          '<div class="skel-bar" style="width:46%;height:9px"></div>' +
          '<div class="skel-bar" style="width:100%;height:5px;margin-top:12px"></div>' +
          '<div class="skel-card" style="height:44px;border-radius:10px;margin-top:auto"></div>'
        );
      case "grid":
        return (
          '<div class="skel-bar" style="width:52%;height:16px"></div>' +
          '<div class="skel-bar" style="width:100%;height:32px;border-radius:10px"></div>' +
          '<div class="skel-grid">' +
            '<div class="skel-card"></div><div class="skel-card"></div>' +
            '<div class="skel-card"></div><div class="skel-card"></div>' +
          '</div>'
        );
      case "lyrics":
        return (
          '<div class="skel-bar" style="width:48%;margin:8px auto"></div>' +
          '<div class="skel-bar" style="width:82%;margin-top:24px"></div>' +
          '<div class="skel-bar" style="width:66%"></div>' +
          '<div class="skel-bar" style="width:88%;height:14px"></div>' +
          '<div class="skel-bar" style="width:74%"></div>' +
          '<div class="skel-bar" style="width:56%"></div>' +
          '<div class="skel-card" style="height:46px;margin-top:auto"></div>'
        );
      case "sheet":
        return (
          '<div style="flex:1"></div>' +
          '<div class="skel-card" style="height:68%;padding:14px;display:flex;flex-direction:column;gap:10px">' +
            '<div class="skel-bar" style="width:36%;margin:0 auto"></div>' +
            '<div class="skel-card" style="height:44px"></div>' +
            '<div class="skel-card" style="height:44px"></div>' +
            '<div class="skel-card" style="height:44px"></div>' +
          '</div>'
        );
      case "detail":
        return (
          '<div class="skel-card" style="height:34%"></div>' +
          '<div class="skel-bar" style="width:84%;height:13px"></div>' +
          '<div class="skel-bar" style="width:58%"></div>' +
          '<div class="skel-card" style="height:48px"></div>' +
          '<div class="skel-card" style="flex:1"></div>'
        );
      default: // list
        return (
          '<div class="skel-bar" style="width:44%;height:16px"></div>' +
          '<div class="skel-card" style="height:56px"></div>' +
          '<div class="skel-card" style="height:56px"></div>' +
          '<div class="skel-card" style="height:56px"></div>' +
          '<div class="skel-card" style="height:56px"></div>'
        );
    }
  }

  /* 2. 注入骨架屏并绑定图片按需加载状态 */
  function initScreenSlots() {
    document.querySelectorAll(".screen-slot").forEach((slotEl) => {
      const slotId = slotEl.dataset.slot;
      const meta = site.screens[slotId];
      if (!meta) return;

      if (!slotEl.querySelector(".shot-skeleton")) {
        const skel = document.createElement("div");
        skel.className = "shot-skeleton";
        skel.setAttribute("aria-hidden", "true");
        skel.innerHTML = buildSkeletonMarkup(meta.skeleton);
        slotEl.appendChild(skel);
      }

      if (!slotEl.querySelector(".shot-error-fallback")) {
        const err = document.createElement("div");
        err.className = "shot-error-fallback";
        err.innerHTML = "<span>图片暂未加载</span>";
        slotEl.appendChild(err);
      }

      const img = slotEl.querySelector("img.shot-img");
      if (!img) return;

      // 首屏 5 屏优先立即加载，其余楼层原生懒加载减少初始带宽压力
      const isHero = Boolean(slotEl.closest(".keynote-stage"));
      img.loading = isHero ? "eager" : "lazy";
      img.decoding = "async";

      img.addEventListener("load", () => {
        slotEl.classList.remove("has-error");
        slotEl.classList.add("is-loaded");
      });
      img.addEventListener("error", () => {
        slotEl.classList.remove("is-loaded");
        slotEl.classList.add("has-error");
      });
    });
  }

  /* 3. 浅色 / 深色主题与对应截图同步切换（保留骨架防闪烁） */
  function syncAppearance() {
    const mode = currentTheme();
    const iconSrc = site.icons[mode] || site.icons.light;
    document.querySelectorAll("img.neiro-app-icon").forEach((img) => {
      img.src = iconSrc;
    });
    if (site.favicons) {
      [["favicon256", "256"], ["favicon192", "192"], ["favicon64", "64"]].forEach(([id, sz]) => {
        const link = document.getElementById(id);
        const href = site.favicons[mode + sz];
        if (link && href) link.href = href;
      });
    }

    const toggleIcon = document.querySelector("#themeToggle svg");
    if (toggleIcon) {
      toggleIcon.innerHTML = mode === "dark"
        ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
    document.querySelectorAll(".screen-slot").forEach((slotEl) => {
      const meta = site.screens[slotEl.dataset.slot];
      const img = slotEl.querySelector("img.shot-img");
      if (!meta || !img) return;
      const nextSrc = meta[mode] || meta.light;
      img.alt = meta.alt || "";

      if (img.getAttribute("src") !== nextSrc) {
        slotEl.classList.remove("is-loaded", "has-error");
        img.src = nextSrc;
        if (img.complete && img.naturalWidth > 0) {
          slotEl.classList.add("is-loaded");
        }
      }
    });
  }

  function applyThemeWithRipple(next, originEvent) {
    const commitTheme = () => {
      html.setAttribute("data-theme", next);
      syncAppearance();
      document.querySelectorAll(".screen-slot").forEach((slot) => {
        slot.classList.remove("is-theme-switching");
        void slot.offsetWidth;
        slot.classList.add("is-theme-switching");
      });
    };

    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      commitTheme();
      return;
    }

    const toggleEl = document.getElementById("themeToggle");
    const rect = toggleEl ? toggleEl.getBoundingClientRect() : null;
    const x = originEvent && originEvent.clientX ? originEvent.clientX : (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
    const y = originEvent && originEvent.clientY ? originEvent.clientY : (rect ? rect.top + rect.height / 2 : 40);
    const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(commitTheme);
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + endRadius + "px at " + x + "px " + y + "px)"] },
        { duration: 540, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(() => {});
  }

  document.getElementById("themeToggle")?.addEventListener("click", (e) => {
    const next = currentTheme() === "light" ? "dark" : "light";
    try { sessionStorage.setItem("neiro-theme", next); } catch (err) {}
    applyThemeWithRipple(next, e);
  });

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSchemeChange = (e) => {
      try { sessionStorage.removeItem("neiro-theme"); } catch (err) {}
      applyThemeWithRipple(e.matches ? "dark" : "light");
    };
    if (mq.addEventListener) mq.addEventListener("change", onSchemeChange);
    else if (mq.addListener) mq.addListener(onSchemeChange);
  }

  /* 4. Hero 5 屏立体弧形旋转舞台 */
  const keynoteStage = document.getElementById("keynoteStage");
  const keynotePhones = keynoteStage ? [...keynoteStage.querySelectorAll(".keynote-phone")] : [];
  const keynoteTabs = [...document.querySelectorAll("#keynoteNav .keynote-tab")];
  let activeKeynote = 2;
  let lastViewportWidth = window.innerWidth;

  function scrollKeynoteHorizontal(idx, smooth) {
    if (!keynoteStage || !keynotePhones[idx]) return;
    const card = keynotePhones[idx];
    const left = Math.max(0, card.offsetLeft - (keynoteStage.clientWidth - card.offsetWidth) / 2);
    keynoteStage.scrollTo({ left, behavior: smooth ? "smooth" : "auto" });
  }

  function layoutKeynote(idx, shouldScrollHorizontal = false, smooth = true) {
    if (!keynotePhones.length) return;
    activeKeynote = idx;
    keynoteTabs.forEach((t, i) => t.classList.toggle("active", i === idx));
    keynotePhones.forEach((el, i) => el.classList.toggle("is-center", i === idx));

    if (window.innerWidth <= 980) {
      keynotePhones.forEach((el) => {
        el.style.transform = "";
        el.style.opacity = "";
        el.style.zIndex = "";
      });
      if (shouldScrollHorizontal) {
        scrollKeynoteHorizontal(idx, smooth);
      }
      return;
    }

    const n = keynotePhones.length;
    keynotePhones.forEach((el, i) => {
      const d = ((i - idx + n + 2) % n) - 2;
      const abs = Math.abs(d);
      el.style.zIndex = String(30 - abs * 10);
      el.style.opacity = d === 0 ? "1" : abs === 1 ? "0.94" : "0.84";
      if (d === 0) {
        el.style.transform = "translate3d(0px, 0px, 0px)";
      } else {
        const x = d * 218 - Math.sign(d) * (abs === 2 ? 22 : 0);
        const y = abs * abs * 18;
        const rotY = -d * 9.5;
        const sc = abs === 1 ? 0.85 : 0.72;
        el.style.transform =
          "perspective(1350px) translate3d(" + x + "px, " + y + "px, 0px) " +
          "rotateY(" + rotY + "deg) scale(" + sc + ")";
      }
    });
  }

  // 窄屏用户横向自由滑动 Hero 时同步更新底部胶囊高亮，不强行吸附回跳
  if (keynoteStage) {
    let scrollSyncQueued = false;
    keynoteStage.addEventListener(
      "scroll",
      () => {
        if (window.innerWidth > 980 || scrollSyncQueued) return;
        scrollSyncQueued = true;
        requestAnimationFrame(() => {
          scrollSyncQueued = false;
          const center = keynoteStage.scrollLeft + keynoteStage.clientWidth / 2;
          let bestIdx = activeKeynote;
          let bestDist = Infinity;
          keynotePhones.forEach((el, i) => {
            const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - center);
            if (dist < bestDist) {
              bestDist = dist;
              bestIdx = i;
            }
          });
          if (bestIdx !== activeKeynote) {
            activeKeynote = bestIdx;
            keynoteTabs.forEach((t, i) => t.classList.toggle("active", i === bestIdx));
            keynotePhones.forEach((el, i) => el.classList.toggle("is-center", i === bestIdx));
          }
        });
      },
      { passive: true }
    );
  }

  /* 5. 点击真机高亮旋转或灯箱全尺寸检视 */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCap");
  if (lightbox) {
    lightbox.addEventListener("click", () => lightbox.classList.remove("open"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lightbox.classList.remove("open");
    });
  }

  keynotePhones.forEach((el, i) => {
    el.addEventListener("click", () => {
      if (i !== activeKeynote && window.innerWidth > 980) {
        layoutKeynote(i);
        return;
      }
      const img = el.querySelector("img.shot-img");
      if (img && img.src && lightbox) {
        lightboxImg.src = img.src;
        lightboxCap.textContent = img.alt;
        lightbox.classList.add("open");
      }
    });
  });

  document.querySelectorAll(".screen-slot").forEach((slotEl) => {
    if (slotEl.closest(".keynote-phone")) return;
    slotEl.addEventListener("click", () => {
      if (window.innerWidth > 980) {
        const arcUnit = slotEl.closest(".arc-unit");
        if (arcUnit && !arcUnit.classList.contains("is-arc-center")) {
          selectArcInsight(Number(arcUnit.dataset.arcIdx), true);
          return;
        }
        const quadUnit = slotEl.closest(".cascade-quad .phone-unit");
        if (quadUnit && !quadUnit.classList.contains("is-quad-active")) {
          selectSettingsQuad(Number(quadUnit.dataset.quadIdx), true);
          return;
        }
        const c3dUnit = slotEl.closest(".c3d-phone");
        if (c3dUnit && !c3dUnit.classList.contains("is-c3d-center")) {
          layoutCustomize3D(Number(c3dUnit.dataset.custIdx), true);
          return;
        }
        const lpStack = slotEl.closest("#longpressPair");
        if (lpStack) {
          const isLit = lpStack.classList.contains("longpress-active");
          if ((!isLit && slotEl.closest(".unit-preview")) || (isLit && slotEl.closest(".unit-source"))) {
            toggleLongpress();
            return;
          }
        }
        const detailStack = slotEl.closest("#detailPair");
        if (detailStack) {
          const unit = slotEl.closest("[data-detail-idx]");
          const idx = unit ? Number(unit.dataset.detailIdx) : 0;
          const activeIdx = detailStack.classList.contains("focus-1") ? 1 : 0;
          if (idx !== activeIdx) {
            selectDetailFocus(idx);
            return;
          }
        }
        const dgStack = slotEl.closest("#disguisePair");
        if (dgStack) {
          const isLit = dgStack.classList.contains("disguise-lit");
          if ((!isLit && slotEl.closest(".unit-preview")) || (isLit && slotEl.closest(".unit-source"))) {
            toggleDisguise();
            return;
          }
        }
      }
      const img = slotEl.querySelector("img.shot-img");
      if (img && img.src && lightbox) {
        lightboxImg.src = img.src;
        lightboxCap.textContent = img.alt;
        lightbox.classList.add("open");
      }
    });
  });

  keynoteTabs.forEach((tab, i) => tab.addEventListener("click", () => layoutKeynote(i, true, true)));
  window.addEventListener("resize", () => {
    if (window.innerWidth === lastViewportWidth) return;
    lastViewportWidth = window.innerWidth;
    layoutKeynote(activeKeynote, false, false);
    layoutCustomize3D(activeCustomize, false);
  });

  /* 6. 各展区 3D 联动交互逻辑 */
  function centerInContainer(container, targetSelector) {
    if (!container || window.innerWidth > 980) return;
    const target = container.querySelector(targetSelector);
    if (!target) return;
    const left = Math.max(0, target.offsetLeft - (container.clientWidth - target.offsetWidth) / 2);
    container.scrollTo({ left, behavior: "smooth" });
  }

  // 层级一 · 重叠长按切换
  const longpressBtn = document.getElementById("longpressSimBtn");
  const longpressPair = document.getElementById("longpressPair");
  function toggleLongpress(forceState) {
    if (!longpressBtn || !longpressPair) return;
    const next = typeof forceState === "boolean" ? forceState : !longpressPair.classList.contains("longpress-active");
    longpressPair.classList.toggle("longpress-active", next);
    longpressBtn.classList.toggle("is-active", next);
    longpressBtn.setAttribute("aria-pressed", String(next));
    const lbl = longpressBtn.querySelector(".trigger-label");
    if (lbl) lbl.textContent = next ? "长按预览已聚焦 · 还原" : "模拟长按唤起预览";
    if (next) centerInContainer(longpressPair, ".unit-preview");
  }
  longpressBtn?.addEventListener("click", () => toggleLongpress());

  // 层级二 · 详情极简无框序号行 + 重叠双屏互换
  const detailPair = document.getElementById("detailPair");
  const detailRows = [...document.querySelectorAll("#detailMatrix .spec-row")];
  function selectDetailFocus(idx) {
    if (detailPair) {
      detailPair.classList.toggle("focus-0", idx === 0);
      detailPair.classList.toggle("focus-1", idx === 1);
    }
    detailRows.forEach((c) => c.classList.toggle("active", Number(c.dataset.detailTarget) === idx));
    centerInContainer(detailPair, '[data-detail-idx="' + idx + '"]');
  }
  detailRows.forEach((c) => {
    c.addEventListener("click", () => selectDetailFocus(Number(c.dataset.detailTarget)));
  });

  // 层级三 · 3D 弧形扇面三屏切换
  const insightsStage = document.getElementById("insightsStage");
  const arcUnits = [...document.querySelectorAll("#insightsStage .arc-unit")];
  const arcBtns = [...document.querySelectorAll("#insightsNav .stage-switch-btn")];
  function selectArcInsight(centerIdx, scrollMobile = false) {
    const n = arcUnits.length;
    if (!n) return;
    arcUnits.forEach((u, i) => {
      const rel = (i - centerIdx + n) % n;
      u.classList.toggle("is-arc-center", rel === 0);
      u.classList.toggle("is-arc-left", rel === n - 1);
      u.classList.toggle("is-arc-right", rel === 1);
      u.style.order = window.innerWidth > 980 ? String(rel === n - 1 ? 1 : rel === 0 ? 2 : 3) : "";
    });
    arcBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.arcTarget) === centerIdx));
    if (scrollMobile) centerInContainer(insightsStage, '[data-arc-idx="' + centerIdx + '"]');
  }
  arcBtns.forEach((b) => {
    b.addEventListener("click", () => selectArcInsight(Number(b.dataset.arcTarget), true));
  });
  selectArcInsight(1, false);

  // 层级四 · 4 屏斜向纵深瀑布焦点切换
  const settingsStage = document.getElementById("settingsStage");
  const quadUnits = [...document.querySelectorAll("#settingsStage .phone-unit")];
  const quadBtns = [...document.querySelectorAll("#settingsNav .stage-switch-btn")];
  function selectSettingsQuad(idx, scrollMobile = false) {
    quadUnits.forEach((u) => u.classList.toggle("is-quad-active", Number(u.dataset.quadIdx) === idx));
    quadBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.quadTarget) === idx));
    if (scrollMobile) centerInContainer(settingsStage, '[data-quad-idx="' + idx + '"]');
  }
  quadBtns.forEach((b) => {
    b.addEventListener("click", () => selectSettingsQuad(Number(b.dataset.quadTarget), true));
  });

  // 层级五 · 个性定制切换条 + 3D 物理旋转轨道
  const customizeStage = document.getElementById("customizeStage");
  const custBtns = [...document.querySelectorAll("#customizeSwitchboard .stage-switch-btn")];
  const custPhones = [...document.querySelectorAll("#customizeStage .c3d-phone")];
  const custCapEl = document.getElementById("customizeCaption");
  const CUST_CAPTIONS = [
    "三语界面切换、音频拾忆与播放控制",
    "12 套传统色主调与自定义悬浮歌词配色",
    "默认频道、排序规则与标签密度微调"
  ];
  let activeCustomize = 1;
  function layoutCustomize3D(idx, scrollMobile = false) {
    activeCustomize = idx;
    custBtns.forEach((c) => c.classList.toggle("active", Number(c.dataset.custTarget) === idx));
    if (custCapEl && CUST_CAPTIONS[idx]) custCapEl.textContent = CUST_CAPTIONS[idx];
    custPhones.forEach((p, i) => {
      const isCenter = i === idx;
      p.classList.toggle("is-c3d-center", isCenter);
      if (window.innerWidth <= 980) {
        p.style.transform = "";
        p.style.opacity = "";
        p.style.zIndex = "";
        return;
      }
      const d = ((i - idx + 3 + 1) % 3) - 1; // -1, 0, +1
      p.style.zIndex = d === 0 ? "20" : "10";
      p.style.opacity = d === 0 ? "1" : "0.78";
      if (d === 0) {
        p.style.transform = "translate3d(0px, 0px, 0px)";
      } else {
        const x = d * 276;
        const rotY = -d * 10;
        p.style.transform =
          "perspective(1350px) translate3d(" + x + "px, 28px, 0px) " +
          "rotateY(" + rotY + "deg) scale(0.84)";
      }
    });
    if (scrollMobile) centerInContainer(customizeStage, '[data-cust-idx="' + idx + '"]');
  }
  custBtns.forEach((c) => {
    c.addEventListener("click", () => layoutCustomize3D(Number(c.dataset.custTarget), true));
  });
  layoutCustomize3D(1, false);

  // 层级六 · 锁屏伪装叠加切换
  const disguiseBtn = document.getElementById("disguiseSimBtn");
  const disguisePair = document.getElementById("disguisePair");
  const disguiseSection = document.getElementById("disguise-layer");
  const disguiseStateText = document.getElementById("disguiseStateText");
  function toggleDisguise(forceState) {
    if (!disguiseBtn || !disguisePair) return;
    const next = typeof forceState === "boolean" ? forceState : !disguisePair.classList.contains("disguise-lit");
    disguisePair.classList.toggle("disguise-lit", next);
    disguiseSection?.classList.toggle("is-lit", next);
    disguiseBtn.classList.toggle("is-active", next);
    disguiseBtn.setAttribute("aria-pressed", String(next));
    const lbl = disguiseBtn.querySelector(".trigger-label");
    if (lbl) lbl.textContent = next ? "锁屏伪装已点亮 · 还原" : "点亮实机伪装锁屏";
    if (disguiseStateText) {
      disguiseStateText.textContent = next ? "已点亮伪装锁屏" : "配置设置";
    }
    if (next) centerInContainer(disguisePair, ".unit-preview");
  }
  disguiseBtn?.addEventListener("click", () => toggleDisguise());

  /* 7. 滚动渐显、顶栏阅读进度线与 60fps 阻尼空间联动（不覆盖 3D transform） */
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          revealObs.unobserve(en.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

  const navBarEl = document.querySelector(".nav-bar");
  const navProgressEl = document.getElementById("navProgress");
  const pItems = [...document.querySelectorAll("[data-parallax]")].map((el) => ({
    el,
    speed: Number(el.dataset.parallax || 0),
    cur: 0
  }));

  function tickScrollChoreography() {
    const sy = window.scrollY || window.pageYOffset || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (navProgressEl) {
      navProgressEl.style.transform = "scaleX(" + Math.min(1, Math.max(0, sy / maxScroll)).toFixed(4) + ")";
    }
    if (navBarEl) {
      navBarEl.classList.toggle("is-scrolled", sy > 24);
    }

    if (window.innerWidth > 980) {
      const vh = window.innerHeight;
      pItems.forEach((item) => {
        const r = item.el.getBoundingClientRect();
        const norm = Math.max(-1.2, Math.min(1.2, ((r.top + r.height / 2) - vh / 2) / vh));
        const target = norm * item.speed;
        item.cur += (target - item.cur) * 0.12;
        item.el.style.setProperty("--scroll-y", Math.round(item.cur) + "px");
      });
    } else {
      pItems.forEach((item) => {
        if (item.cur !== 0) {
          item.cur = 0;
          item.el.style.setProperty("--scroll-y", "0px");
        }
      });
    }
    requestAnimationFrame(tickScrollChoreography);
  }
  requestAnimationFrame(tickScrollChoreography);

  /* 8. 下载区与 iOS/Android 平台切换分流 */
  function activateDownloadTab(key) {
    document.querySelectorAll("#segBar .seg-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.tab === key);
    });
    ["source", "ipa", "build", "android"].forEach((k) => {
      const pane = document.getElementById("tab-" + k);
      if (pane) pane.style.display = k === key ? "block" : "none";
    });
  }

  document.querySelectorAll("#segBar .seg-tab").forEach((tab) => {
    tab.addEventListener("click", () => activateDownloadTab(tab.dataset.tab));
  });
  document.getElementById("heroAndroidJump")?.addEventListener("click", () => activateDownloadTab("android"));
  document.getElementById("footerAndroidLink")?.addEventListener("click", () => activateDownloadTab("android"));

  document.getElementById("copySourceBtn")?.addEventListener("click", async () => {
    const box = document.getElementById("sourceUrlBox");
    if (!box) return;
    try {
      await navigator.clipboard.writeText(box.textContent.trim());
    } catch (_) {}
    const ok = document.getElementById("copyOk");
    if (ok) {
      ok.classList.add("show");
      setTimeout(() => ok.classList.remove("show"), 2200);
    }
  });

  /* 9. 获取区底部实时访问量与 GitHub 数据统计（多源容错，失败时优雅静默隐藏） */
  async function fetchJsonSafe(url, options, timeoutMs = 4500) {
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const r = await fetch(url, Object.assign({}, options, { signal: ctrl.signal }));
      if (!r.ok) return null;
      return await r.json();
    } catch (_) {
      return null;
    } finally {
      clearTimeout(tid);
    }
  }

  function hasVercountUvCookie() {
    const key = "vercount_uv_" + (window.location.host || "neiroprojectx_github_io").replace(/[^a-zA-Z0-9_-]/g, "_");
    const cookieHit = document.cookie.split("; ").some((c) => c === key + "=1");
    let lsHit = false;
    try { lsHit = localStorage.getItem("neiro-vc-uv-v1") === "1"; } catch (_) {}
    if (cookieHit || lsHit) return true;
    try {
      document.cookie = key + "=1; path=/; max-age=31536000; samesite=lax";
      localStorage.setItem("neiro-vc-uv-v1", "1");
    } catch (_) {}
    return false;
  }

  function revealMetric(cellId, valId, count) {
    const num = Number(count);
    if (!Number.isFinite(num) || num <= 0) return false;
    const cell = document.getElementById(cellId);
    const valEl = document.getElementById(valId);
    const wrap = document.getElementById("installTelemetry");
    if (!cell || !valEl || !wrap) return false;
    cell.hidden = false;
    wrap.hidden = false;
    const t0 = performance.now();
    const dur = 480;
    function step(now) {
      const p = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      valEl.textContent = Math.round(num * ease).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    return true;
  }

  async function loadLiveTelemetry() {
    // 1. 网页访问计数（传入 isNewUv 触发 Vercount 独立访客计数，同会话缓存防刷新刷数）
    const vcTask = (async () => {
      try {
        let vcData = null;
        const vcCached = sessionStorage.getItem("neiro-vc-v2");
        if (vcCached) {
          vcData = JSON.parse(vcCached);
        } else {
          const isNewUv = !hasVercountUvCookie();
          const j = await fetchJsonSafe("https://events.vercount.one/api/v2/log", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: "https://neiroprojectx.github.io/", isNewUv })
          });
          if (j && j.data) {
            vcData = j.data;
            if ((vcData.site_pv || vcData.page_pv || 0) > 0) {
              try { sessionStorage.setItem("neiro-vc-v2", JSON.stringify(vcData)); } catch (_) {}
            }
          }
        }
        if (vcData) {
          revealMetric("statCellPv", "statSitePv", vcData.site_pv || vcData.page_pv);
          revealMetric("statCellUv", "statSiteUv", vcData.site_uv);
        }
      } catch (_) {}
    })();

    // 2. GitHub Releases 下载与 Stars（ungh 边缘缓存 -> Shields JSON -> 官方 API 三重容错）
    const ghTask = (async () => {
      try {
        let gh = null;
        const rawCache = localStorage.getItem("neiro-gh-stats-v2");
        if (rawCache) {
          const parsed = JSON.parse(rawCache);
          if (parsed && (parsed.stars > 0 || parsed.downloads > 0) && Date.now() - parsed.ts < 15 * 60 * 1000) {
            gh = parsed;
          }
        }
        if (!gh) {
          let stars = 0;
          let downloads = 0;

          // Tier 1: ungh.cc (免 GitHub 单 IP 限流)
          const [unghRepo, unghRel] = await Promise.all([
            fetchJsonSafe("https://ungh.cc/repos/NeiroProjectX/Neiro"),
            fetchJsonSafe("https://ungh.cc/repos/NeiroProjectX/Neiro/releases")
          ]);
          if (unghRepo && unghRepo.repo && Number(unghRepo.repo.stars) > 0) {
            stars = Number(unghRepo.repo.stars);
          }
          if (unghRel && Array.isArray(unghRel.releases)) {
            downloads = unghRel.releases.reduce(
              (acc, rel) => acc + (Array.isArray(rel.assets) ? rel.assets.reduce((s, a) => s + (Number(a.downloadCount) || 0), 0) : 0),
              0
            );
          }

          // Tier 2: Shields.io JSON
          if (stars <= 0 || downloads <= 0) {
            const [shStars, shDl] = await Promise.all([
              stars <= 0 ? fetchJsonSafe("https://img.shields.io/github/stars/NeiroProjectX/Neiro.json") : Promise.resolve(null),
              downloads <= 0 ? fetchJsonSafe("https://img.shields.io/github/downloads/NeiroProjectX/Neiro/total.json") : Promise.resolve(null)
            ]);
            if (stars <= 0 && shStars && Number(shStars.value) > 0) stars = Number(shStars.value);
            if (downloads <= 0 && shDl && Number(shDl.value) > 0) downloads = Number(shDl.value);
          }

          // Tier 3: api.github.com 直连兜底
          if (stars <= 0 || downloads <= 0) {
            const [ghRepo, ghRel] = await Promise.all([
              stars <= 0 ? fetchJsonSafe("https://api.github.com/repos/NeiroProjectX/Neiro") : Promise.resolve(null),
              downloads <= 0 ? fetchJsonSafe("https://api.github.com/repos/NeiroProjectX/Neiro/releases?per_page=100") : Promise.resolve(null)
            ]);
            if (stars <= 0 && ghRepo && Number(ghRepo.stargazers_count) > 0) stars = Number(ghRepo.stargazers_count);
            if (downloads <= 0 && Array.isArray(ghRel)) {
              downloads = ghRel.reduce(
                (acc, rel) => acc + (Array.isArray(rel.assets) ? rel.assets.reduce((s, a) => s + (Number(a.download_count) || 0), 0) : 0),
                0
              );
            }
          }

          if (stars > 0 || downloads > 0) {
            gh = { ts: Date.now(), stars, downloads };
            try { localStorage.setItem("neiro-gh-stats-v2", JSON.stringify(gh)); } catch (_) {}
          }
        }
        if (gh) {
          revealMetric("statCellDl", "statRepoDl", gh.downloads);
          revealMetric("statCellStars", "statRepoStars", gh.stars);
        }
      } catch (_) {}
    })();

    await Promise.all([vcTask, ghTask]);
  }

  // 初始化（桌面展示 3D 弧形，窄屏水平居中全屏播放器但不触发纵向页面跳动）
  initScreenSlots();
  syncAppearance();
  layoutKeynote(2, window.innerWidth <= 980, false);
  layoutCustomize3D(1, window.innerWidth <= 980);
  loadLiveTelemetry();
})();
