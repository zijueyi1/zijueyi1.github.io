(() => {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Helper: Clone an SVG cleanly with prefixed unique DOM IDs so no duplicate IDs ever exist
  const cloneSvgWithPrefix = (svgEl, prefix) => {
    const clone = svgEl.cloneNode(true);
    const idMap = new Map();
    clone.querySelectorAll("[id]").forEach((node) => {
      const oldId = node.getAttribute("id");
      if (!oldId) return;
      const newId = `${prefix}-${oldId}`;
      idMap.set(oldId, newId);
      node.setAttribute("id", newId);
    });
    if (idMap.size > 0) {
      clone.querySelectorAll("*").forEach((node) => {
        Array.from(node.attributes).forEach((attr) => {
          let val = attr.value;
          let changed = false;
          idMap.forEach((newId, oldId) => {
            if (val.includes(`url(#${oldId})`)) {
              val = val.replaceAll(`url(#${oldId})`, `url(#${newId})`);
              changed = true;
            }
          });
          if (changed) node.setAttribute(attr.name, val);
        });
      });
    }
    return clone;
  };

  // Helper: Toast Notification
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2200);
  };

  // 1. One-click email copy with toast + button state feedback
  document.querySelectorAll("[data-copy-email]").forEach((button) => {
    const defaultLabel = button.textContent.trim();
    let timerId = null;

    button.addEventListener("click", async () => {
      const email = button.getAttribute("data-copy-email");
      if (!email) return;

      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        let clipTimeoutId = null;
        try {
          const writePromise = Promise.resolve(navigator.clipboard.writeText(email)).then(
            () => true,
            () => false
          );
          const timeoutPromise = new Promise((resolve) => {
            clipTimeoutId = window.setTimeout(() => resolve(false), 250);
          });
          copied = await Promise.race([writePromise, timeoutPromise]);
        } catch {
          copied = false;
        } finally {
          if (clipTimeoutId !== null) window.clearTimeout(clipTimeoutId);
        }
      }

      if (!copied) {
        const helper = document.createElement("textarea");
        helper.value = email;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        document.body.removeChild(helper);
      }

      if (timerId) window.clearTimeout(timerId);
      button.textContent = copied ? "Copied" : email;
      if (copied) {
        button.classList.add("is-copied");
        showToast(`Copied ${email}`);
      } else {
        showToast(email);
      }

      timerId = window.setTimeout(() => {
        button.textContent = defaultLabel;
        button.classList.remove("is-copied");
      }, 2000);
    });
  });

  // 2. Mobile navigation drawer
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    const setMenuOpen = (open) => {
      menuToggle.setAttribute("aria-expanded", String(open));
      mobileNav.hidden = !open;
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // 3. Hero interactive artifact stage switcher
  const stageTabs = Array.from(document.querySelectorAll(".stage-tab"));
  const stageStatus = document.getElementById("stage-status-label");
  const stageCaption = document.getElementById("stage-caption-label");

  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("aria-controls");
      stageTabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute("aria-selected", String(active));
        const panelId = t.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) panel.hidden = !active;
      });
      if (stageStatus) {
        stageStatus.textContent = tab.getAttribute("data-stage-label") || "";
      }
      if (stageCaption) {
        stageCaption.textContent = tab.getAttribute("data-stage-caption") || "";
      }
      if (targetId) {
        const activePanel = document.getElementById(targetId);
        if (activePanel) activePanel.hidden = false;
      }
    });
  });

  // 4. Domain filter segmented pills
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const filterCountEl = document.getElementById("filter-count");

  const applyFilter = (domain) => {
    let visibleCount = 0;
    projectCards.forEach((card) => {
      const cat = card.getAttribute("data-category");
      const matches = domain === "all" || cat === domain;
      card.hidden = !matches;
      if (matches) {
        visibleCount += 1;
        card.classList.add("is-visible");
      }
    });

    filterButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-filter") === domain));
    });

    if (filterCountEl) {
      filterCountEl.textContent = `Showing ${visibleCount} of ${projectCards.length} verified repositories`;
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyFilter(btn.getAttribute("data-filter") || "all");
    });
  });

  // 5. Scroll reveal via IntersectionObserver (respects prefers-reduced-motion)
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.04 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // 6. Active navigation link highlight
  const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
  const navSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && navSections.length > 0) {
    const clearNavActive = () => {
      navLinks.forEach((link) => link.classList.remove("is-active"));
    };

    const navObserver = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 240) {
          clearNavActive();
          return;
        }
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-28% 0px -56% 0px", threshold: 0.01 }
    );
    navSections.forEach((section) => navObserver.observe(section));

    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY < 240) clearNavActive();
      },
      { passive: true }
    );
  }

  // 7. Right-edge precision ruler scroll tracking
  const rulerCursor = document.getElementById("ruler-cursor");
  if (rulerCursor && !prefersReducedMotion) {
    let ticking = false;
    const updateRuler = () => {
      ticking = false;
      const track = rulerCursor.parentElement;
      if (!track) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const travel = Math.max(0, track.clientHeight - 2);
      rulerCursor.style.transform = `translateY(${Math.round(ratio * travel)}px)`;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateRuler);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateRuler, { passive: true });
    updateRuler();
  }

  // 8. Accessible Lightbox (supports both PNG images and enlarged inline SVGs)
  const lightbox = document.getElementById("lightbox");
  const lightboxStage = document.getElementById("lightbox-stage");
  const lightboxTitle = document.getElementById("lightbox-title");
  let lightboxTrigger = null;

  const syncBodyScrollLock = () => {
    const drawerOpen = drawer && !drawer.hidden;
    const lightboxOpen = lightbox && !lightbox.hidden;
    document.body.style.overflow = drawerOpen || lightboxOpen ? "hidden" : "";
  };

  const openLightboxImage = (src, alt, title, triggerEl) => {
    if (!lightbox || !lightboxStage) return;
    lightboxTrigger = triggerEl || document.activeElement;
    lightboxStage.innerHTML = "";
    lightboxStage.classList.remove("is-light");
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt || title || "Image preview";
    lightboxStage.appendChild(img);
    if (lightboxTitle) lightboxTitle.textContent = title || alt || "Image preview";
    lightbox.hidden = false;
    syncBodyScrollLock();
    const closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  };

  const openLightboxSvg = (svgEl, title, triggerEl) => {
    if (!lightbox || !lightboxStage || !svgEl) return;
    lightboxTrigger = triggerEl || document.activeElement;
    lightboxStage.innerHTML = "";
    lightboxStage.classList.add("is-light");
    const cloned = cloneSvgWithPrefix(svgEl, "lb");
    cloned.style.width = "min(960px, 100%)";
    cloned.style.height = "auto";
    lightboxStage.appendChild(cloned);
    if (lightboxTitle) lightboxTitle.textContent = title || "Architecture schematic";
    lightbox.hidden = false;
    syncBodyScrollLock();
    const closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxStage.innerHTML = "";
    syncBodyScrollLock();
    if (lightboxTrigger && typeof lightboxTrigger.focus === "function") {
      lightboxTrigger.focus();
      lightboxTrigger = null;
    }
  };

  if (lightbox) {
    document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const src = trigger.getAttribute("data-lightbox-src");
        const alt = trigger.getAttribute("data-lightbox-alt") || "";
        const title = trigger.getAttribute("data-lightbox-title") || alt;
        if (src) openLightboxImage(src, alt, title, trigger);
      });
    });

    lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });
  }

  // 9. Interactive Case Study Detail Drawer
  const drawer = document.getElementById("project-drawer");
  const drawerIndexEl = document.getElementById("drawer-index");
  const drawerCategoryEl = document.getElementById("drawer-category");
  const drawerTitleEl = document.getElementById("drawer-title");
  const drawerCiSlot = document.getElementById("drawer-ci-slot");
  const drawerTaglineEl = document.getElementById("drawer-tagline");
  const drawerTagsEl = document.getElementById("drawer-tags");
  const drawerMediaBox = document.getElementById("drawer-media-box");
  const drawerMediaSlot = document.getElementById("drawer-media-slot");
  const drawerMediaCaption = document.getElementById("drawer-media-caption");
  const drawerZoomBtn = document.getElementById("drawer-zoom-btn");
  const drawerSummaryEl = document.getElementById("drawer-summary");
  const drawerFactsEl = document.getElementById("drawer-facts");
  const drawerScopeEl = document.getElementById("drawer-scope");
  const drawerActionsEl = document.getElementById("drawer-actions");
  const drawerBodyEl = document.getElementById("drawer-body");
  const drawerPrevBtn = document.getElementById("drawer-prev");
  const drawerNextBtn = document.getElementById("drawer-next");

  let activeProjectIndex = -1;
  let drawerTrigger = null;
  let currentDrawerMedia = null;

  const projectOrder = projectCards.map((card) => card.getAttribute("data-project-id"));

  const renderDrawerProject = (projectId) => {
    const idx = projectOrder.indexOf(projectId);
    if (idx === -1) return;
    activeProjectIndex = idx;
    const card = projectCards[idx];

    const indexText = card.querySelector(".card-index")?.textContent?.trim() || "";
    const catText = card.querySelector(".card-index-group span:last-child")?.textContent?.trim() || "";
    const nameLink = card.querySelector(".project-name a");
    const repoName = nameLink?.textContent?.trim() || projectId;
    const tagline = card.querySelector(".project-tagline")?.textContent?.trim() || "";
    const summary = card.querySelector(".project-summary")?.innerHTML || "";
    const scopeHtml = card.querySelector(".scope-strip")?.innerHTML || "";
    const ciLink = card.querySelector(".ci-badge-link");
    const captionHtml =
      card.querySelector(".visual-caption-text")?.innerHTML ||
      card.querySelector(".visual-caption")?.innerHTML ||
      "";
    const template = card.querySelector(".project-details-template");

    if (drawerIndexEl) drawerIndexEl.textContent = indexText;
    if (drawerCategoryEl) drawerCategoryEl.textContent = catText;
    if (drawerTitleEl) drawerTitleEl.textContent = repoName;
    if (drawerTaglineEl) drawerTaglineEl.textContent = tagline;
    if (drawerSummaryEl) drawerSummaryEl.innerHTML = summary;
    if (drawerScopeEl) drawerScopeEl.innerHTML = scopeHtml;
    if (drawerMediaCaption) drawerMediaCaption.innerHTML = captionHtml;

    if (drawerCiSlot) {
      drawerCiSlot.innerHTML = "";
      if (ciLink) drawerCiSlot.appendChild(ciLink.cloneNode(true));
    }

    if (drawerTagsEl) {
      drawerTagsEl.innerHTML = card.querySelector(".tag-row")?.innerHTML || "";
    }

    if (drawerFactsEl) {
      drawerFactsEl.innerHTML = "";
      if (template && template.content) {
        const list = template.content.querySelector("ul");
        if (list) drawerFactsEl.innerHTML = list.innerHTML;
      }
    }

    // Clone media safely (image or unique-ID SVG)
    if (drawerMediaSlot && drawerMediaBox) {
      drawerMediaSlot.innerHTML = "";
      const img = card.querySelector(".visual-stage-box img");
      const svg = card.querySelector(".visual-stage-box svg");
      if (img) {
        drawerMediaBox.classList.add("is-dark");
        const clonedImg = img.cloneNode(true);
        clonedImg.removeAttribute("loading");
        drawerMediaSlot.appendChild(clonedImg);
        currentDrawerMedia = { type: "img", src: img.getAttribute("src"), alt: img.getAttribute("alt"), title: `${repoName} · full-resolution frame` };
      } else if (svg) {
        drawerMediaBox.classList.remove("is-dark");
        const clonedSvg = cloneSvgWithPrefix(svg, "drw");
        drawerMediaSlot.appendChild(clonedSvg);
        currentDrawerMedia = { type: "svg", svgEl: svg, title: `${repoName} · architecture schematic` };
      } else {
        currentDrawerMedia = null;
      }
    }

    // Build action links
    if (drawerActionsEl) {
      drawerActionsEl.innerHTML = "";
      const extLinks = Array.from(card.querySelectorAll(".card-ext-links a"));
      extLinks.forEach((link, i) => {
        const a = document.createElement("a");
        a.href = link.href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = i === 0 ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm";
        a.textContent = i === 0 ? `View ${repoName} on GitHub ↗` : link.textContent.trim();
        drawerActionsEl.appendChild(a);
      });
    }

    if (drawerBodyEl) drawerBodyEl.scrollTop = 0;
  };

  const openDrawer = (projectId, triggerEl) => {
    if (!drawer) return;
    drawerTrigger = triggerEl || document.activeElement;
    renderDrawerProject(projectId);
    drawer.hidden = false;
    syncBodyScrollLock();
    const closeBtn = drawer.querySelector("[data-drawer-close].drawer-icon-btn");
    if (closeBtn) closeBtn.focus();
  };

  const closeDrawer = () => {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    if (drawerMediaSlot) drawerMediaSlot.innerHTML = "";
    syncBodyScrollLock();
    if (drawerTrigger && typeof drawerTrigger.focus === "function") {
      drawerTrigger.focus();
      drawerTrigger = null;
    }
  };

  if (drawer) {
    document.querySelectorAll("[data-open-drawer]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const projectId = trigger.getAttribute("data-open-drawer");
        if (projectId) openDrawer(projectId, trigger);
      });
    });

    drawer.querySelectorAll("[data-drawer-close]").forEach((el) => {
      el.addEventListener("click", closeDrawer);
    });

    if (drawerPrevBtn) {
      drawerPrevBtn.addEventListener("click", () => {
        if (projectOrder.length === 0) return;
        const prevIdx = (activeProjectIndex - 1 + projectOrder.length) % projectOrder.length;
        renderDrawerProject(projectOrder[prevIdx]);
      });
    }

    if (drawerNextBtn) {
      drawerNextBtn.addEventListener("click", () => {
        if (projectOrder.length === 0) return;
        const nextIdx = (activeProjectIndex + 1) % projectOrder.length;
        renderDrawerProject(projectOrder[nextIdx]);
      });
    }

    if (drawerZoomBtn) {
      drawerZoomBtn.addEventListener("click", () => {
        if (!currentDrawerMedia) return;
        if (currentDrawerMedia.type === "img") {
          openLightboxImage(currentDrawerMedia.src, currentDrawerMedia.alt, currentDrawerMedia.title, drawerZoomBtn);
        } else if (currentDrawerMedia.type === "svg") {
          openLightboxSvg(currentDrawerMedia.svgEl, currentDrawerMedia.title, drawerZoomBtn);
        }
      });
    }
  }

  // Global keyboard shortcuts (Escape closes Lightbox first, then Drawer)
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (lightbox && !lightbox.hidden) {
      closeLightbox();
    } else if (drawer && !drawer.hidden) {
      closeDrawer();
    }
  });
})();
