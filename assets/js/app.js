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
      [["favicon32", "32"], ["favicon64", "64"], ["favicon192", "192"]].forEach(([id, sz]) => {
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

  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const next = currentTheme() === "light" ? "dark" : "light";
    html.setAttribute("data-theme", next);
    try { sessionStorage.setItem("neiro-theme", next); } catch (e) {}
    syncAppearance();
  });

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSchemeChange = (e) => {
      try { sessionStorage.removeItem("neiro-theme"); } catch (err) {}
      html.setAttribute("data-theme", e.matches ? "dark" : "light");
      syncAppearance();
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
      const x = d * 214 - (d === 0 ? 0 : Math.sign(d) * (abs === 2 ? 26 : 0));
      const y = abs * abs * 16 - 10;
      const z = d === 0 ? 90 : abs === 1 ? 10 : -85;
      const rotY = -d * 9.5;
      const sc = d === 0 ? 1.02 : abs === 1 ? 0.87 : 0.75;
      el.style.zIndex = String(30 - abs * 10);
      el.style.opacity = d === 0 ? "1" : abs === 1 ? "0.96" : "0.86";
      el.style.transform =
        "translate3d(calc(-50% + " + x + "px), calc(-50% + " + y + "px), " + z + "px) " +
        "rotateY(" + rotY + "deg) scale(" + sc + ")";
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
  });

  /* 6. 长按与锁屏伪装动态演示 */
  function bindPairDemo(btnId, pairId, activeClass) {
    const btn = document.getElementById(btnId);
    const pair = document.getElementById(pairId);
    let timer = null;
    btn?.addEventListener("click", () => {
      if (!pair) return;
      pair.classList.toggle(activeClass);
      clearTimeout(timer);
      if (pair.classList.contains(activeClass)) {
        timer = setTimeout(() => pair.classList.remove(activeClass), 2600);
      }
    });
  }
  bindPairDemo("longpressSimBtn", "longpressPair", "longpress-active");
  bindPairDemo("disguiseSimBtn", "disguisePair", "longpress-active");

  /* 7. 滚动渐显与 60fps 阻尼视差 */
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

  const pItems = [...document.querySelectorAll("[data-parallax]")].map((el) => ({
    el,
    speed: Number(el.dataset.parallax || 0),
    cur: 0
  }));
  function tickParallax() {
    if (window.innerWidth > 980) {
      const vh = window.innerHeight;
      pItems.forEach((item) => {
        const r = item.el.getBoundingClientRect();
        const target = (((r.top + r.height / 2) - vh / 2) / vh) * item.speed;
        item.cur += (target - item.cur) * 0.14;
        item.el.style.transform = "translate3d(0, " + item.cur.toFixed(2) + "px, 0)";
      });
    } else {
      pItems.forEach((item) => {
        item.el.style.transform = "";
      });
    }
    requestAnimationFrame(tickParallax);
  }
  requestAnimationFrame(tickParallax);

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

  // 初始化（桌面展示 3D 弧形，窄屏水平居中全屏播放器但不触发纵向页面跳动）
  initScreenSlots();
  syncAppearance();
  layoutKeynote(2, window.innerWidth <= 980, false);
})();
