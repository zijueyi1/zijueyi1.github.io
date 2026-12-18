/* ==========================================================================
   Evan Yi — Creative Desktop OS Portfolio Engine
   Clean-room Vanilla JS · Zero external dependencies · Zero trackers
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Verified Tier-1 Project Specifications (Single Source of Truth)
     ------------------------------------------------------------------------ */
  const PROJECT_SPECS = {
    'evse-ble-gateway': {
      num: '01',
      name: 'evse-ble-gateway',
      category: 'embedded',
      categoryLabel: 'EMBEDDED',
      license: 'MIT',
      tagline: 'ESP32 BLE-to-MQTT EVSE Aggregation Gateway',
      summary: 'Local, cloud-free bridge between EV charging points and Home Assistant / HTTP / WebSocket clients, built around runtime BLE transport-family probing and a contract-driven 10-module architecture.',
      repoUrl: 'https://github.com/zijueyi1/evse-ble-gateway',
      docsLabel: 'Flash Budget',
      docsUrl: 'https://github.com/zijueyi1/evse-ble-gateway/blob/main/docs/flash-budget.md',
      ciBadge: 'https://github.com/zijueyi1/evse-ble-gateway/actions/workflows/ci.yml/badge.svg',
      ciUrl: 'https://github.com/zijueyi1/evse-ble-gateway/actions/workflows/ci.yml',
      kpis: [
        ['755 → 112', 'main.cpp LOC'],
        ['435 Checks', 'ASan/UBSan CI'],
        ['−48 B RAM', '+1.170% flash']
      ],
      facts: [
        'Refactored <code>main.cpp</code> <strong>755 → 112 lines</strong> across 10 explicit PlatformIO build units (<code>40 .cpp / 38 .h</code>).',
        'Added mutex-guarded config snapshots, per-key NVS write verification, protocol bounds checks, and log-ring spinlocks: <strong>−48 B static RAM, +1.170% (+17,504 B) net flash</strong> on <code>s3-devkit</code>; <code>wroom32</code> tracked at <strong>82.7%</strong> of its 1.875 MB slot.',
        'Resolved a 48 B clean-tree version-drift bug to restore identical <code>sha256</code> digests across consecutive builds.',
        '<strong>435 ASan/UBSan host behavioral checks</strong> (4 suites) + ESP32-S3 firmware build running in GitHub Actions CI.'
      ],
      scope: 'Verified via 4 ASan/UBSan host suites and 3-variant PlatformIO cross-builds; hardware-coupled BLE/HTTP/MQTT paths are not claimed as physical EVSE HIL tested.'
    },
    'lvgl-pagekit': {
      num: '02',
      name: 'lvgl-pagekit',
      category: 'embedded',
      categoryLabel: 'EMBEDDED',
      license: 'MIT',
      tagline: 'Deterministic Page Navigation Kernel for LVGL 8.3',
      summary: 'Standalone C++17 navigation kernel owning page lifecycle, history stack, transitions, swipe-back gestures, and bounded snapshot handoff behind a minimal 3-type API (Navigator, PageNode, Snapshot).',
      repoUrl: 'https://github.com/zijueyi1/lvgl-pagekit',
      docsLabel: 'Design Q&A',
      docsUrl: 'https://github.com/zijueyi1/lvgl-pagekit/blob/main/docs/design-qa.md',
      ciBadge: 'https://github.com/zijueyi1/lvgl-pagekit/actions/workflows/ci.yml/badge.svg',
      ciUrl: 'https://github.com/zijueyi1/lvgl-pagekit/actions/workflows/ci.yml',
      image: {
        src: 'assets/lvgl-pagekit-home.png',
        alt: 'Pixel-exact 480x320 LVGL frame flushed directly under headless SDL_VIDEODRIVER=dummy',
        caption: 'Pixel-exact 480×320 frame flushed directly from LVGL under headless SDL_VIDEODRIVER=dummy'
      },
      kpis: [
        ['8.6 KiB', 'Cortex-M4 size'],
        ['0 Heap', 'Route allocs'],
        ['6 Suites', 'UBSan + ARM CI']
      ],
      facts: [
        '<strong>6-phase lifecycle machine</strong> (<code>Dormant → Loading → Visible → Idle → Hiding → Released</code>) bounded by <code>kAdvanceBudget = 12</code>.',
        '<strong>Zero dynamic allocation on the route path</strong>: 11 <code>constexpr</code> limits + 8 <code>static_assert</code> guards in <code>nav_conf.h</code>, plus a fixed 4×4 KiB zero-on-release snapshot arena.',
        'Custom <strong>341-line SDL2 backend</strong> (zero <code>lv_drivers</code>) enabling unattended headless walkthroughs (<code>4 routes / 19 steps / 0 drops / 0 budget hits</code>).',
        '<strong>6 standalone host behavioral suites</strong> (<code>clang++</code> + UBSan) + <strong><code>arm-none-eabi</code> Cortex-M4 cross-build</strong> (<strong>8,815 B / 8.6 KiB</strong> <code>text+data</code> in <code>libpagekit.a</code>) passing in CI.'
      ],
      scope: 'Verified via stubbed host suites, headless SDL2 walkthroughs, and Cortex-M4 static archive cross-builds; no linked board executable or physical panel HIL claimed.'
    },
    'rtsp-from-scratch': {
      num: '03',
      name: 'rtsp-from-scratch',
      category: 'video',
      categoryLabel: 'VIDEO & RTSP',
      license: 'MIT',
      tagline: 'Clean-Room C11 RTSP Control Server & H.264 RTP Packetizer',
      summary: 'Hand-written POSIX C11 RTSP/RTP streaming server in plain user space (libc + pthreads only) — eliminating proprietary vendor media SDK dependencies so protocol behavior and session lifecycle test cleanly on any host.',
      repoUrl: 'https://github.com/zijueyi1/rtsp-from-scratch',
      docsLabel: 'Build Notes',
      docsUrl: 'https://github.com/zijueyi1/rtsp-from-scratch/blob/main/docs/BUILD-NOTES.md',
      ciBadge: 'https://github.com/zijueyi1/rtsp-from-scratch/actions/workflows/ci.yml/badge.svg',
      ciUrl: 'https://github.com/zijueyi1/rtsp-from-scratch/actions/workflows/ci.yml',
      image: {
        src: 'assets/rtsp-playback-720p.png',
        alt: 'Clean 1280x720 H.264 frame decoded by ffplay over loopback RTP/UDP',
        caption: 'Clean 1280×720 H.264 frame decoded by ffplay over loopback RTP/UDP from dynamically parsed SPS/PPS SDP'
      },
      kpis: [
        ['89.9 KB', 'Release rtspd'],
        ['8 CTest', 'Debug/Rel/ASan'],
        ['1,400 B', 'FU-A MTU']
      ],
      facts: [
        'Replaced a 3,050-line monolithic vendor-coupled reference with <strong>19 modular C11 files</strong> (<code>≤ 400 lines/file</code>, max 372 lines); release binary <strong><code>rtspd</code> = 89,928 B</strong>, compiling with <strong>0 warnings</strong> (<code>-Wall -Wextra -Wpedantic</code>).',
        'Full 6-method RFC 2326 control plane (<code>OPTIONS</code> / <code>DESCRIBE</code> / <code>SETUP</code> / <code>PLAY</code> / <code>PAUSE</code> / <code>TEARDOWN</code>), stream-derived SDP (<code>profile-level-id</code> <code>4D401F</code>), <strong>1,400 B</strong> FU-A fragmentation, and <code>CLOCK_MONOTONIC</code> pacing.',
        'Automated <strong>CTest suite (8 cases in debug/release incl. ASan+UBSan, 7 in full-tree ASan)</strong> covering <code>PAUSE</code>/<code>PLAY</code> live continuity, 10 pipelined race cycles, dual concurrent clients (<code>&lt; 5%</code> frame delta), and 63 s passive playback.',
        'Verified across <strong><code>debug</code>, <code>release</code>, and <code>asan</code></strong> CI matrix jobs, plus lossless NAL reassembly and live <code>ffplay</code> 720p loopback decoding.'
      ],
      scope: 'Verified in plain host user space against file-backed H.264 Annex-B streams (no vendor media SDK, physical camera capture, or HIL claimed); RTCP, interleaved RTP/TCP (returns 461), auth, and seeking are out of scope.'
    },
    'autosar-os-port': {
      num: '04',
      name: 'autosar-os-port',
      category: 'embedded',
      categoryLabel: 'EMBEDDED',
      license: 'Apache-2.0',
      tagline: 'AUTOSAR CP OS Compatibility-Layer Structural Workshop',
      summary: 'Responsibility-based 7-module re-layering and host-testable pure-C11 primitive extraction around an Apache-2.0 AUTOSAR Classic Platform compatibility layer — separating OS-free host-tested primitives from target-only NuttX units.',
      repoUrl: 'https://github.com/zijueyi1/autosar-os-port',
      docsLabel: 'Host Build Matrix',
      docsUrl: 'https://github.com/zijueyi1/autosar-os-port/blob/main/docs/host-build-matrix.md',
      ciBadge: 'https://github.com/zijueyi1/autosar-os-port/actions/workflows/ci.yml/badge.svg',
      ciUrl: 'https://github.com/zijueyi1/autosar-os-port/actions/workflows/ci.yml',
      boundaryWarn: true,
      kpis: [
        ['259 Checks', '7/7 host suites'],
        ['95 Files', '0 include errs'],
        ['5 + 5 Split', 'Sched & syscall']
      ],
      facts: [
        'Reorganized <strong>95 kernel files</strong> (29 <code>.c</code> / 10,509 LOC + 66 <code>.h</code>) into <strong>7 responsibility layers</strong> (<code>core</code>, <code>sched</code>, <code>sync</code>, <code>ipc</code>, <code>mem</code>, <code>syscall</code>, <code>trap</code>), splitting monolithic schedule-table and syscall sources into <strong>5 focused units each</strong>.',
        'Enforced a <strong>"one copy rule"</strong>: shared pure-C11 helpers (<code>hkos_arith.h</code>, <code>hkos_mempool_core.h</code>) and direct-included headers compile and test identically on host without faking NuttX.',
        '<strong>7 / 7 host self-test suites passing (<code>259</code> <code>HK_CHECK</code> assertions, 0 warnings under <code>-Werror</code>)</strong> covering intrusive lists, packed status algebra, 4-thread C11 atomics, counter wraparound, and lock-free mempool guards (<code>libhk_core.a</code> = 15,212 B <code>__text</code>).',
        'Mechanical static verification in CI: <code>tools/check_includes.py</code> (<strong>95 files, 0 problems</strong>) and <code>tools/build_matrix.py --check</code> recording exact first blockers for target-only TUs.'
      ],
      scope: 'Explicitly a compatibility-layer architectural study and host-testable primitive workshop — NOT a full commercial AUTOSAR OS kernel and NOT TÜV/ASIL certified. Target NuttX compilation, ISR latency, and MPU traps require NuttX + Cortex-R/QEMU (no HIL claimed).'
    },
    'usb-pm': {
      num: '05',
      name: 'usb-pm',
      category: 'embedded',
      categoryLabel: 'EMBEDDED',
      license: 'Apache-2.0',
      tagline: 'Three-Range STM32F411 USB Power Meter & Ymodem Bootloader',
      summary: 'Dual-image STM32F411CE firmware (application + Ymodem USB CDC bootloader) for a 3-shunt USB current/power meter engineered around tight 448 KB flash and 128 KB SRAM budgets with full .map accounting.',
      repoUrl: 'https://github.com/zijueyi1/usb-pm',
      docsLabel: 'Size Ledger',
      docsUrl: 'https://github.com/zijueyi1/usb-pm/blob/main/docs/size-ledger.md',
      ciBadge: 'https://github.com/zijueyi1/usb-pm/actions/workflows/ci.yml/badge.svg',
      ciUrl: 'https://github.com/zijueyi1/usb-pm/actions/workflows/ci.yml',
      kpis: [
        ['87.80%', 'App Flash'],
        ['4 Up / 10 Dn', 'Hysteresis'],
        ['6K + 814', 'Fuzz & TX tests']
      ],
      facts: [
        'Two CMake <code>release</code> targets (<code>-Os -DNDEBUG</code>) sharing offline <code>hal_gen/</code>: <strong><code>usb_pm_app.elf</code></strong> = <strong>402,788 B FLASH (87.80% of 448 KB)</strong> &amp; <strong>112,360 B RAM (85.72%)</strong>; <strong><code>usb_pm_boot.elf</code></strong> = <strong>39,984 B FLASH (81.35% of 48 KB)</strong>.',
        'Complete <code>.map</code> size ledger accounting for every linked group (LVGL &amp; fonts = 170,209 B / 42.26%) and proving <strong>10,840 B</strong> reclaimable once 8 <code>%f</code> sites move off <code>-Wl,-u,_printf_float</code>.',
        'Raw-ADC three-shunt switching (<code>50 Ω</code> / <code>500 mΩ</code> / <code>5 mΩ</code>) before EEPROM calibration using <strong>asymmetric hysteresis (4 samples up / 10 down)</strong>, 5-block cooldown, and stale/settling-block drops.',
        '<strong>4 standalone C11 host suites</strong> (incl. <strong>6,000-block pseudorandom fuzz run</strong> + <strong>814 USB TX checks</strong> for <code>USBD_BUSY</code> retries &amp; drop-oldest backpressure) + dual-image ARM release builds in CI.'
      ],
      scope: 'Verified via 4 stubbed C11 host suites and dual-image arm-none-eabi release cross-compilation in CI; no physical STM32F411 board or shunt HIL rig claimed. Vendor HAL/CMSIS/FreeRTOS/LVGL keep notices in NOTICE.'
    },
    'arm6-stack': {
      num: '06',
      name: 'arm6-stack',
      category: 'robotics',
      categoryLabel: 'ROBOTICS',
      license: 'MIT + Apache-2.0 dep',
      tagline: 'Two-Generation 6-DOF Robot Arm Stack (ROS 2, SocketCAN CAN-FD & MoveIt)',
      summary: 'Unified host-side control stack for a 6-DOF robotic arm plus gripper across 7 ROS 2 packages — contrasting gen-1 11-bit USB2CAN addressing and gen-2 29-bit multiplexed CAN-FD over vendored third-party Apache-2.0 mjbots::moteus headers.',
      repoUrl: 'https://github.com/zijueyi1/arm6-stack',
      docsLabel: 'Build Notes',
      docsUrl: 'https://github.com/zijueyi1/arm6-stack/blob/main/docs/BUILD-NOTES.md',
      ciBadge: 'https://github.com/zijueyi1/arm6-stack/actions/workflows/ci.yml/badge.svg',
      ciUrl: 'https://github.com/zijueyi1/arm6-stack/actions/workflows/ci.yml',
      kpis: [
        ['7/7 Pkgs', 'Humble 26.1 s'],
        ['5 Stages', 'Zero-ROS CI'],
        ['50→250 ms', 'Fault guard']
      ],
      facts: [
        'Implemented synchronous <strong><code>CanFdTransport</code></strong> directly over raw Linux SocketCAN (<code>BlockingCycle</code> with bounded <code>ppoll</code> and rate-limited <code>CAN_ERR_FLAG</code> counting), keeping <code>transport/</code> strictly ROS-header-free.',
        'Engineered an <strong>ordered fault &amp; staleness timeline</strong> (<code>50 ms</code> read timeout → <code>100 ms</code> Moteus watchdog → <code>200 ms</code> stale threshold → <code>250 ms</code> 5-poll loss limit) so joints enter safe stop before poll-loss escalation.',
        'Refactored monolithic <code>moteus_system.cpp</code> (1,245 LOC) and <code>joy_stick_controller2.cpp</code> (1,106 LOC) into responsibility layers keeping every C++ unit <strong>≤ 700 LOC</strong>; <strong>7 / 7 packages</strong> build cleanly in ROS 2 Humble container in <strong>26.1 s</strong>.',
        '<strong>5 host behavioral CI stages passing</strong> with zero ROS 2/pip host installs (10 Python <code>unittest</code> cases + 4 standalone C++ binaries testing CAN-FD deadlines, lifecycle cleanup, and TCP IK guards).'
      ],
      scope: 'Verified via 5 stubbed host behavioral CI stages and offline ROS 2 Humble container builds (7/7 packages); no physical 6-DOF arm, live CAN-FD bus, or Pinocchio runtime HIL claimed. Third-party mjbots::moteus headers remain Apache-2.0.'
    }
  };

  /* ------------------------------------------------------------------------
     2. Populate Projects Window from PROJECT_SPECS (Single Source of Truth)
     ------------------------------------------------------------------------ */
  function renderProjectsCatalog() {
    const container = document.getElementById('projects-window-grid');
    if (!container) return;

    const cardsHtml = Object.values(PROJECT_SPECS).map((p) => {
      const kpiHtml = p.kpis.map(([val, lbl]) => `
        <div class="kpi-chip">
          <span class="kpi-val">${val}</span>
          <span class="kpi-lbl">${lbl}</span>
        </div>
      `).join('');

      const scopeClass = p.boundaryWarn ? 'scope-note scope-note--boundary' : 'scope-note';

      return `
        <article class="work-card" data-category="${p.category}" data-project="${p.name}">
          <div class="card-topbar">
            <span class="card-id-pill"><span class="card-num">${p.num}</span> ${p.categoryLabel}</span>
            <a href="${p.ciUrl}" target="_blank" rel="noopener noreferrer" aria-label="${p.name} CI status">
              <img class="ci-badge" src="${p.ciBadge}" alt="${p.name} CI" height="19">
            </a>
          </div>
          <div class="card-body">
            <div class="card-heading-row">
              <h3 class="card-title"><a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">${p.name}</a></h3>
              <span class="card-license">${p.license}</span>
            </div>
            <p class="card-tagline">${p.tagline}</p>
            <p class="card-desc">${p.summary}</p>
            <div class="kpi-row">${kpiHtml}</div>
            <p class="${scopeClass}"><strong>Scope</strong> ${p.scope}</p>
            <div class="card-actions">
              <button class="btn btn-lime btn-sm" type="button" data-inspect="${p.name}">Inspect Specs</button>
              <div class="card-links">
                <a class="text-link" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                <a class="text-link" href="${p.docsUrl}" target="_blank" rel="noopener noreferrer">${p.docsLabel} ↗</a>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    container.innerHTML = cardsHtml;
  }

  /* ------------------------------------------------------------------------
     3. Toast Notifications
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('os-toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-shown');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-shown');
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     4. Genuine Multi-Window Desktop OS Manager
     ------------------------------------------------------------------------ */
  const TASKBAR_H = 46;
  const APP_META = {
    home: { title: 'Home', w: 1084, h: 794, x: 168, y: 40 },
    projects: { title: 'Projects', w: 1050, h: 770, x: 204, y: 56 },
    localally: { title: 'LocalAlly', w: 980, h: 744, x: 256, y: 74 },
    about: { title: 'About', w: 1016, h: 758, x: 244, y: 72 },
    stack: { title: 'Stack', w: 1000, h: 748, x: 224, y: 64 },
    contact: { title: 'Contact', w: 860, h: 688, x: 308, y: 90 },
    archive: { title: 'Archive', w: 1010, h: 752, x: 218, y: 68 }
  };

  const state = {
    topZ: 30,
    activeId: 'home',
    motionPaused: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    wallpaper: 'meadow',
    windows: {}
  };

  function isMobileViewport() {
    return window.innerWidth <= 768;
  }

  function clampBounds(id, x, y, w, h) {
    const vw = window.innerWidth;
    const vh = window.innerHeight - TASKBAR_H;
    const minW = Math.min(420, vw - 24);
    const maxW = Math.max(minW, vw - 28);
    const maxH = Math.max(360, vh - 20);
    const cw = Math.min(Math.max(w, minW), maxW);
    const ch = Math.min(Math.max(h, 360), maxH);
    const minX = 12;
    const maxX = Math.max(minX, vw - cw - 12);
    const minY = 8;
    const maxY = Math.max(minY, vh - ch - 8);
    return {
      x: Math.round(Math.min(Math.max(x, minX), maxX)),
      y: Math.round(Math.min(Math.max(y, minY), maxY)),
      w: Math.round(cw),
      h: Math.round(ch)
    };
  }

  function applyWindowRect(id) {
    const win = state.windows[id];
    if (!win || win.maximized || isMobileViewport()) return;
    win.el.style.left = `${win.x}px`;
    win.el.style.top = `${win.y}px`;
    win.el.style.width = `${win.w}px`;
    win.el.style.height = `${win.h}px`;
  }

  function initWindows() {
    Object.keys(APP_META).forEach((id) => {
      const el = document.getElementById(`win-${id}`);
      if (!el) return;
      const def = APP_META[id];
      const clamped = clampBounds(id, def.x, def.y, def.w, def.h);
      const isHome = id === 'home';

      state.windows[id] = {
        id,
        title: def.title,
        el,
        open: isHome,
        minimized: false,
        maximized: false,
        userMoved: false,
        z: isHome ? state.topZ : 20,
        x: clamped.x,
        y: clamped.y,
        w: clamped.w,
        h: clamped.h,
        savedBounds: null
      };

      applyWindowRect(id);
      if (isHome) {
        el.hidden = false;
        el.style.zIndex = String(state.topZ);
        el.classList.add('is-visible', 'is-active');
      } else {
        el.hidden = true;
        el.classList.remove('is-visible', 'is-active');
      }

      // Clicking/tapping anywhere inside a window focuses it
      el.addEventListener('pointerdown', () => {
        if (state.windows[id].open && !state.windows[id].minimized) {
          focusWindow(id);
        }
      });

      setupWindowDragging(id);
    });

    renderTaskbar();
    syncIconStates();
  }

  function focusWindow(id) {
    const win = state.windows[id];
    if (!win || !win.open) return;

    if (isMobileViewport()) {
      // Single-window mobile adaptation: hide other windows cleanly
      Object.values(state.windows).forEach((w) => {
        if (w.id !== id && w.open) {
          w.el.hidden = true;
          w.el.classList.remove('is-visible', 'is-active');
        }
      });
    }

    if (win.minimized) {
      win.minimized = false;
      win.el.hidden = false;
      win.el.classList.remove('is-minimizing');
      requestAnimationFrame(() => win.el.classList.add('is-visible'));
    } else if (win.el.hidden) {
      win.el.hidden = false;
      requestAnimationFrame(() => win.el.classList.add('is-visible'));
    }

    state.topZ += 1;
    win.z = state.topZ;
    win.el.style.zIndex = String(win.z);
    state.activeId = id;

    Object.values(state.windows).forEach((w) => {
      w.el.classList.toggle('is-active', w.id === id);
    });

    renderTaskbar();
    syncIconStates();
    CanvasEngine.notifyLayoutChange();
  }

  function openWindow(id) {
    const win = state.windows[id];
    if (!win) return;

    if (isMobileViewport()) {
      Object.values(state.windows).forEach((w) => {
        if (w.id !== id) {
          w.open = false;
          w.minimized = false;
          w.el.hidden = true;
          w.el.classList.remove('is-visible', 'is-active');
        }
      });
    }

    if (!win.open) {
      win.open = true;
      win.minimized = false;
      if (!win.maximized && !isMobileViewport()) {
        // Re-clamp from ideal default if user hasn't moved it manually
        const def = APP_META[id];
        const baseX = win.userMoved ? win.x : def.x;
        const baseY = win.userMoved ? win.y : def.y;
        const baseW = win.userMoved ? win.w : def.w;
        const baseH = win.userMoved ? win.h : def.h;
        const c = clampBounds(id, baseX, baseY, baseW, baseH);
        win.x = c.x;
        win.y = c.y;
        win.w = c.w;
        win.h = c.h;
        applyWindowRect(id);
      }
      win.el.hidden = false;
      win.el.classList.remove('is-minimizing');
      requestAnimationFrame(() => {
        win.el.classList.add('is-visible');
      });
    }

    focusWindow(id);
  }

  function focusTopRemaining() {
    let best = null;
    Object.values(state.windows).forEach((w) => {
      if (w.open && !w.minimized && (!best || w.z > best.z)) {
        best = w;
      }
    });
    if (best) {
      focusWindow(best.id);
    } else {
      state.activeId = null;
      Object.values(state.windows).forEach((w) => w.el.classList.remove('is-active'));
      renderTaskbar();
      syncIconStates();
    }
  }

  function minimizeWindow(id) {
    const win = state.windows[id];
    if (!win || !win.open || win.minimized) return;

    win.minimized = true;
    win.el.classList.remove('is-visible', 'is-active');
    win.el.classList.add('is-minimizing');

    window.setTimeout(() => {
      if (win.minimized) {
        win.el.hidden = true;
        win.el.classList.remove('is-minimizing');
      }
    }, 180);

    if (state.activeId === id) {
      focusTopRemaining();
    } else {
      renderTaskbar();
      syncIconStates();
    }
  }

  function toggleMaximizeWindow(id) {
    const win = state.windows[id];
    if (!win || !win.open || isMobileViewport()) return;

    const maxBtn = win.el.querySelector('[data-win-action="maximize"]');

    if (!win.maximized) {
      win.savedBounds = { x: win.x, y: win.y, w: win.w, h: win.h };
      win.maximized = true;
      win.el.classList.add('is-maximized');
      if (maxBtn) maxBtn.setAttribute('aria-label', `Restore ${win.title}`);
    } else {
      win.maximized = false;
      win.el.classList.remove('is-maximized');
      if (win.savedBounds) {
        const c = clampBounds(id, win.savedBounds.x, win.savedBounds.y, win.savedBounds.w, win.savedBounds.h);
        win.x = c.x;
        win.y = c.y;
        win.w = c.w;
        win.h = c.h;
      }
      applyWindowRect(id);
      if (maxBtn) maxBtn.setAttribute('aria-label', `Maximize ${win.title}`);
    }

    focusWindow(id);
    window.setTimeout(() => CanvasEngine.notifyLayoutChange(), 60);
  }

  function closeWindow(id) {
    const win = state.windows[id];
    if (!win || !win.open) return;

    // On mobile single-window mode, closing any secondary app returns cleanly to Home
    if (isMobileViewport() && id !== 'home') {
      openWindow('home');
      return;
    }

    win.open = false;
    win.minimized = false;
    win.maximized = false;
    win.el.classList.remove('is-visible', 'is-active', 'is-maximized', 'is-minimizing');
    win.el.hidden = true;

    if (state.activeId === id) {
      focusTopRemaining();
    } else {
      renderTaskbar();
      syncIconStates();
    }
  }

  function setupWindowDragging(id) {
    const win = state.windows[id];
    const handle = win.el.querySelector(`[data-drag-handle="${id}"]`);
    if (!handle) return;

    let dragging = false;
    let pointerId = null;
    let offsetX = 0;
    let offsetY = 0;

    handle.addEventListener('dblclick', (e) => {
      if (e.target.closest('.win-ctrl-btn')) return;
      toggleMaximizeWindow(id);
    });

    handle.addEventListener('pointerdown', (e) => {
      if (isMobileViewport()) return;
      if (e.button !== 0) return;
      if (e.target.closest('.win-ctrl-btn')) return;

      focusWindow(id);

      // Smoothly un-maximize if user grabs a maximized title bar
      if (win.maximized) {
        const prevW = win.savedBounds ? win.savedBounds.w : APP_META[id].w;
        const prevH = win.savedBounds ? win.savedBounds.h : APP_META[id].h;
        win.maximized = false;
        win.el.classList.remove('is-maximized');
        win.w = Math.min(prevW, window.innerWidth - 36);
        win.h = Math.min(prevH, window.innerHeight - TASKBAR_H - 24);
        win.x = Math.round(e.clientX - win.w * 0.5);
        win.y = Math.max(8, Math.round(e.clientY - 18));
        applyWindowRect(id);
      }

      dragging = true;
      win.userMoved = true;
      pointerId = e.pointerId;
      offsetX = e.clientX - win.x;
      offsetY = e.clientY - win.y;
      win.el.classList.add('is-dragging');
      try {
        handle.setPointerCapture(pointerId);
      } catch (_) {
        /* ignore synthetic event capture */
      }
      e.preventDefault();
    });

    handle.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight - TASKBAR_H;
      const minVisibleTitle = 180;
      const rawX = e.clientX - offsetX;
      const rawY = e.clientY - offsetY;

      win.x = Math.round(Math.min(Math.max(rawX, minVisibleTitle - win.w), vw - minVisibleTitle));
      win.y = Math.round(Math.min(Math.max(rawY, 6), vh - 44));
      win.el.style.left = `${win.x}px`;
      win.el.style.top = `${win.y}px`;
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      win.el.classList.remove('is-dragging');
      if (pointerId !== null) {
        try {
          handle.releasePointerCapture(pointerId);
        } catch (_) {
          /* ignore */
        }
        pointerId = null;
      }
    }

    handle.addEventListener('pointerup', endDrag);
    handle.addEventListener('pointercancel', endDrag);
  }

  function tileOpenWindows() {
    if (isMobileViewport()) return;
    const openWins = Object.values(state.windows).filter((w) => w.open);
    if (openWins.length === 0) {
      openWindow('home');
      openWindow('about');
    }
    const list = Object.values(state.windows).filter((w) => w.open);
    const leftMargin = 122;
    const rightMargin = 16;
    const topMargin = 16;
    const bottomMargin = 14;
    const gap = 12;

    const availW = Math.max(360, window.innerWidth - leftMargin - rightMargin);
    const availH = Math.max(320, window.innerHeight - TASKBAR_H - topMargin - bottomMargin);
    const cols = list.length === 1 ? 1 : list.length <= 4 ? 2 : 3;
    const rows = Math.ceil(list.length / cols);
    const cellW = Math.floor((availW - gap * (cols - 1)) / cols);
    const cellH = Math.floor((availH - gap * (rows - 1)) / rows);

    list.forEach((w, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      w.minimized = false;
      w.maximized = false;
      w.userMoved = true;
      w.el.hidden = false;
      w.el.classList.remove('is-maximized', 'is-minimizing');
      w.el.classList.add('is-visible');
      w.x = leftMargin + col * (cellW + gap);
      w.y = topMargin + row * (cellH + gap);
      w.w = cellW;
      w.h = cellH;
      applyWindowRect(w.id);
    });

    renderTaskbar();
    syncIconStates();
    CanvasEngine.notifyLayoutChange();
    showToast(`Tiled ${list.length} window${list.length > 1 ? 's' : ''}`);
  }

  function resetLayout() {
    Object.keys(APP_META).forEach((id) => {
      const w = state.windows[id];
      const def = APP_META[id];
      const clamped = clampBounds(id, def.x, def.y, def.w, def.h);
      w.x = clamped.x;
      w.y = clamped.y;
      w.w = clamped.w;
      w.h = clamped.h;
      w.maximized = false;
      w.minimized = false;
      w.userMoved = false;
      w.savedBounds = null;
      w.el.classList.remove('is-maximized', 'is-minimizing');

      if (id === 'home') {
        w.open = true;
        w.el.hidden = false;
        applyWindowRect(id);
        w.el.classList.add('is-visible');
        const body = document.getElementById('home-scroll-body');
        if (body) body.scrollTop = 0;
      } else {
        w.open = false;
        w.el.hidden = true;
        w.el.classList.remove('is-visible', 'is-active');
      }
    });

    focusWindow('home');
    showToast('Desktop layout reset');
  }

  /* ------------------------------------------------------------------------
     5. Taskbar & Desktop Icon State Sync
     ------------------------------------------------------------------------ */
  const taskbarContainer = document.getElementById('taskbar-windows');

  function renderTaskbar() {
    if (!taskbarContainer) return;
    const openWins = Object.values(state.windows).filter((w) => w.open);
    taskbarContainer.innerHTML = '';

    openWins.forEach((w) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'taskbar-tab';
      if (w.minimized) {
        btn.classList.add('is-minimized');
      } else if (state.activeId === w.id) {
        btn.classList.add('is-active');
      }
      btn.setAttribute('data-taskbar-win', w.id);
      btn.setAttribute('aria-label', w.minimized ? `Restore ${w.title}` : `Focus or minimize ${w.title}`);
      btn.innerHTML = `<span class="taskbar-tab-dot" aria-hidden="true"></span><span>${w.title}</span>`;

      btn.addEventListener('click', () => {
        if (w.minimized) {
          focusWindow(w.id);
        } else if (state.activeId === w.id) {
          minimizeWindow(w.id);
        } else {
          focusWindow(w.id);
        }
      });

      taskbarContainer.appendChild(btn);
    });
  }

  function syncIconStates() {
    document.querySelectorAll('.desktop-icon[data-open-app]').forEach((btn) => {
      const id = btn.getAttribute('data-open-app');
      const w = state.windows[id];
      if (!w) return;
      btn.classList.toggle('is-open', w.open);
      btn.classList.toggle('is-active', w.open && !w.minimized && state.activeId === id);
    });

    document.querySelectorAll('.mobile-app-pill[data-open-app]').forEach((btn) => {
      const id = btn.getAttribute('data-open-app');
      btn.classList.toggle('is-active', state.activeId === id);
    });

    document.querySelectorAll('.start-item[data-start-app]').forEach((btn) => {
      const id = btn.getAttribute('data-start-app');
      btn.classList.toggle('is-selected', state.activeId === id);
    });
  }

  /* ------------------------------------------------------------------------
     6. Start Menu & Wallpaper Switcher
     ------------------------------------------------------------------------ */
  const startBtn = document.getElementById('start-btn');
  const startMenu = document.getElementById('start-menu');

  function setStartMenuOpen(open) {
    if (!startBtn || !startMenu) return;
    startBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    startMenu.hidden = !open;
  }

  function setWallpaper(name, announce) {
    const valid = name === 'coast' ? 'coast' : 'meadow';
    state.wallpaper = valid;
    const meadow = document.getElementById('wp-meadow');
    const coast = document.getElementById('wp-coast');
    if (meadow) meadow.classList.toggle('is-active', valid === 'meadow');
    if (coast) coast.classList.toggle('is-active', valid === 'coast');

    document.querySelectorAll('[data-wallpaper]').forEach((btn) => {
      const active = btn.getAttribute('data-wallpaper') === valid;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      window.localStorage.setItem('ey-desktop-wallpaper', valid);
    } catch (_) {
      /* ignore storage errors */
    }

    if (announce) {
      showToast(valid === 'coast' ? 'Wallpaper: Coastal Horizon' : 'Wallpaper: Sunlit Meadow');
    }
  }

  /* ------------------------------------------------------------------------
     7. Category Filtering (Home & Projects Windows)
     ------------------------------------------------------------------------ */
  function setupFilters() {
    document.querySelectorAll('[data-filter-group]').forEach((group) => {
      const groupName = group.getAttribute('data-filter-group');
      const grid = groupName === 'home'
        ? document.getElementById('home-work-grid')
        : document.getElementById('projects-window-grid');
      const counter = document.getElementById(`${groupName}-filter-counter`);
      if (!grid || !counter) return;

      const unitLabel = groupName === 'home' ? 'ITEMS' : 'REPOS';

      group.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        const selected = btn.getAttribute('data-filter');

        group.querySelectorAll('.filter-btn').forEach((b) => {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });

        const cards = Array.from(grid.querySelectorAll('.work-card'));
        let shown = 0;
        cards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          const match = selected === 'all' || cat === selected;
          card.hidden = !match;
          if (match) shown += 1;
        });

        counter.textContent = `SHOWING [${shown}] OF [${cards.length}] ${unitLabel}`;
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Spec Inspector Modal
     ------------------------------------------------------------------------ */
  const specModal = document.getElementById('spec-modal');
  const specTitle = document.getElementById('spec-modal-title');
  const specLicense = document.getElementById('spec-modal-license');
  const specBody = document.getElementById('spec-modal-body');

  function openSpecModal(projectId) {
    const p = PROJECT_SPECS[projectId];
    if (!p || !specModal || !specBody) return;

    specTitle.textContent = `${p.num} // ${p.name}`;
    specLicense.textContent = `${p.categoryLabel} · ${p.license}`;

    const mediaHtml = p.image ? `
      <div class="spec-modal-media">
        <img src="${p.image.src}" alt="${p.image.alt}">
      </div>
    ` : '';

    const kpiHtml = p.kpis.map(([v, l]) => `
      <div class="kpi-chip"><span class="kpi-val">${v}</span><span class="kpi-lbl">${l}</span></div>
    `).join('');

    const factsHtml = p.facts.map((f) => `<li>${f}</li>`).join('');
    const scopeClass = p.boundaryWarn ? 'scope-note scope-note--boundary' : 'scope-note';

    specBody.innerHTML = `
      ${mediaHtml}
      <div class="card-heading-row" style="margin-bottom: 6px;">
        <h3 style="margin: 0; font-family: var(--font-display); font-size: 20px;">${p.tagline}</h3>
        <a href="${p.ciUrl}" target="_blank" rel="noopener noreferrer">
          <img class="ci-badge" src="${p.ciBadge}" alt="${p.name} CI status" height="19">
        </a>
      </div>
      <p class="card-desc" style="margin-bottom: 12px;">${p.summary}</p>
      <div class="kpi-row" style="margin-bottom: 14px;">${kpiHtml}</div>
      <div class="window-kicker" style="margin-top: 8px;">MEASURED ENGINEERING FACTS</div>
      <ul class="spec-facts">${factsHtml}</ul>
      <p class="${scopeClass}" style="margin-bottom: 16px;"><strong>Verification Scope</strong> ${p.scope}</p>
      <div class="hero-actions">
        <a class="btn btn-lime btn-sm" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>
        <a class="btn btn-outline btn-sm" href="${p.docsUrl}" target="_blank" rel="noopener noreferrer">${p.docsLabel} ↗</a>
      </div>
    `;

    specModal.hidden = false;
  }

  function closeSpecModal() {
    if (!specModal) return;
    specModal.hidden = true;
  }

  /* ------------------------------------------------------------------------
     9. Email Copy with Clipboard API + Fallback & Toast
     ------------------------------------------------------------------------ */
  function copyEmail(email, btn) {
    const finish = (ok) => {
      if (btn) {
        const orig = btn.dataset.origLabel || btn.textContent;
        btn.dataset.origLabel = orig;
        btn.textContent = ok ? 'Copied ✓' : 'Failed';
        window.setTimeout(() => {
          btn.textContent = orig;
        }, 1800);
      }
      showToast(ok ? `Copied ${email}` : 'Copy unavailable — select address manually');
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(() => finish(true)).catch(() => fallbackCopy(email, finish));
    } else {
      fallbackCopy(email, finish);
    }
  }

  function fallbackCopy(text, cb) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      cb(ok);
    } catch (_) {
      cb(false);
    }
  }

  /* ------------------------------------------------------------------------
     10. Live Shanghai Telemetry & Taskbar Clock
     ------------------------------------------------------------------------ */
  function updateClocks() {
    const now = new Date();

    let timeStr = '';
    let trayStr = '';
    try {
      timeStr = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Shanghai',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(now);

      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Shanghai',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(now);

      const map = {};
      parts.forEach((p) => { map[p.type] = p.value; });
      trayStr = `${map.weekday} ${map.month} ${map.day} ${map.hour}:${map.minute} CST`;
    } catch (_) {
      timeStr = now.toTimeString().slice(0, 8);
      trayStr = now.toDateString().slice(0, 10) + ' ' + timeStr.slice(0, 5);
    }

    document.querySelectorAll('[data-live-clock]').forEach((el) => {
      el.textContent = timeStr;
    });

    const trayClock = document.getElementById('taskbar-clock');
    if (trayClock) {
      trayClock.textContent = trayStr;
    }
  }

  /* ------------------------------------------------------------------------
     11. Procedural 60fps Dot-Matrix Canvas Engine (Clean-Room Original)
     ------------------------------------------------------------------------ */
  const CanvasEngine = (() => {
    const homeCanvas = document.getElementById('home-wave-canvas');
    const homeHero = document.getElementById('home-hero');
    const aboutCanvas = document.getElementById('about-dot-canvas');

    const pointer = { x: -9999, y: -9999, active: false };
    let rafId = null;
    let timeSec = 0;
    let lastTs = 0;

    function fitCanvas(canvas) {
      if (!canvas) return null;
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return null;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { ctx, w: rect.width, h: rect.height };
    }

    /* Home Hero: Luminous Cyan-Blue Geometric Halftone Wave Field on Crisp White */
    function drawHomeWave(t) {
      const homeWin = state.windows.home;
      if (!homeWin || !homeWin.open || homeWin.minimized) return;
      const fit = fitCanvas(homeCanvas);
      if (!fit) return;
      const { ctx, w, h } = fit;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);

      const step = w < 520 ? 15 : 13;
      const cols = Math.ceil(w / step);
      const rows = Math.ceil(h / step);

      for (let r = 0; r < rows; r++) {
        const y = r * step + step * 0.5;
        const ny = y / h;
        for (let c = 0; c < cols; c++) {
          const x = c * step + step * 0.5;
          const nx = x / w;

          // Layered organic wave interference (sweeping ribbons across the hero)
          const w1 = Math.sin(nx * 6.8 + ny * 2.6 - t * 1.15);
          const w2 = Math.cos(nx * 3.4 - ny * 5.8 + t * 0.85);
          const w3 = Math.sin(Math.hypot(nx - 0.68, (ny - 0.42) * 1.35) * 10.5 - t * 1.45);
          let val = (w1 * 0.42 + w2 * 0.34 + w3 * 0.38 + 1.0) * 0.5;

          // Smooth pointer ripple when hovering inside Home Hero
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170) {
              const ripple = Math.sin(dist * 0.065 - t * 5.2) * (1 - dist / 170);
              val += ripple * 0.34;
            }
          }

          // Balanced organic wave field with rich electric cyan crests
          const emphasis = 0.84 + 0.24 * nx;
          val *= emphasis;

          if (val < 0.42) continue;

          const intensity = Math.min(1, (val - 0.42) / 0.58);

          if (intensity > 0.68) {
            // Luminous cyan-cerulean hollow box or filled square
            ctx.fillStyle = intensity > 0.86 ? '#00B8FF' : '#06B6D4';
            const s = 5.6 + intensity * 3.4;
            ctx.fillRect(x - s * 0.5, y - s * 0.5, s, s);
            ctx.fillStyle = '#FFFFFF';
            const inner = s * 0.36;
            ctx.fillRect(x - inner * 0.5, y - inner * 0.5, inner, inner);
          } else if (intensity > 0.36) {
            // Crisp cyan plus / dot matrix glyph
            ctx.fillStyle = '#22B8FF';
            const arm = 3.4 + intensity * 2.4;
            ctx.fillRect(x - arm * 0.5, y - 0.9, arm, 1.8);
            ctx.fillRect(x - 0.9, y - arm * 0.5, 1.8, arm);
          } else {
            // Soft sky halftone dot
            ctx.fillStyle = 'rgba(14, 165, 233, 0.42)';
            ctx.beginPath();
            ctx.arc(x, y, 1.6 + intensity * 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    /* About Window: High-Contrast Cobalt-Violet + Electric Cyan & Chartreuse Halftone Fan */
    function drawAboutDots(t) {
      const aboutWin = state.windows.about;
      if (!aboutWin || !aboutWin.open || aboutWin.minimized) return;
      const fit = fitCanvas(aboutCanvas);
      if (!fit) return;
      const { ctx, w, h } = fit;

      // Rich royal cobalt-violet field
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#3632D6');
      grad.addColorStop(0.55, '#3E39DE');
      grad.addColorStop(1, '#2B28B5');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const step = w < 520 ? 12 : 11;
      const cols = Math.ceil(w / step);
      const rows = Math.ceil(h / step);
      const cx = w * 0.56;
      const cy = h * 0.14;

      for (let r = 0; r < rows; r++) {
        const y = r * step + step * 0.5;
        for (let c = 0; c < cols; c++) {
          const x = c * step + step * 0.5;
          const dx = (x - cx) / Math.max(w, 1);
          const dy = (y - cy) / Math.max(h, 1);

          // Hyperbolic signal fan radiating symmetrically across cobalt canvas
          const bend = dx * (1.2 + dy * 1.55);
          const wave = Math.cos(bend * 22.0 + Math.sin(dy * 4.2 - t * 0.9) * 1.8 - t * 1.1);
          const harmonic = Math.sin((dx * dx * 9.0 + dy * 4.5) - t * 0.75);
          const v = wave * 0.78 + harmonic * 0.22;

          if (v < 0.08) {
            // Subtle dark-indigo background grid texture
            ctx.fillStyle = 'rgba(18, 16, 98, 0.34)';
            ctx.fillRect(x - 1.4, y - 1.4, 2.8, 2.8);
            continue;
          }

          if (v > 0.62) {
            // Blazing neon chartreuse core pixel block
            const sz = 6.2 + (v - 0.62) * 5.2;
            ctx.fillStyle = '#D4FF00';
            ctx.fillRect(x - sz * 0.5, y - sz * 0.5, sz, sz);
            ctx.fillStyle = 'rgba(54, 50, 214, 0.45)';
            ctx.fillRect(x - 1.1, y - 1.1, 2.2, 2.2);
          } else if (v > 0.34) {
            // Electric aqua transition ring
            const sz = 4.6 + (v - 0.34) * 5.5;
            ctx.fillStyle = '#38BDF8';
            ctx.fillRect(x - sz * 0.5, y - sz * 0.5, sz, sz);
          } else {
            // Crisp cyan diamond/dot edge
            ctx.fillStyle = 'rgba(56, 189, 248, 0.76)';
            ctx.beginPath();
            ctx.arc(x, y, 2.0 + v * 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    function renderFrame(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      if (!state.motionPaused) {
        timeSec += dt;
      }

      drawHomeWave(timeSec);
      drawAboutDots(timeSec);

      if (!state.motionPaused) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
      }
    }

    function start() {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      lastTs = 0;
      if (state.motionPaused) {
        drawHomeWave(timeSec);
        drawAboutDots(timeSec);
      } else {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    }

    function notifyLayoutChange() {
      drawHomeWave(timeSec);
      drawAboutDots(timeSec);
    }

    if (homeHero) {
      homeHero.addEventListener('pointermove', (e) => {
        const rect = homeHero.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      });
      homeHero.addEventListener('pointerleave', () => {
        pointer.active = false;
      });
    }

    window.addEventListener('resize', () => {
      Object.values(state.windows).forEach((w) => {
        if (!w.maximized && !isMobileViewport()) {
          const def = APP_META[w.id];
          const baseX = w.userMoved ? w.x : def.x;
          const baseY = w.userMoved ? w.y : def.y;
          const baseW = w.userMoved ? w.w : def.w;
          const baseH = w.userMoved ? w.h : def.h;
          const c = clampBounds(w.id, baseX, baseY, baseW, baseH);
          w.x = c.x;
          w.y = c.y;
          w.w = c.w;
          w.h = c.h;
          applyWindowRect(w.id);
        }
      });
      notifyLayoutChange();
    });

    return { start, notifyLayoutChange };
  })();

  /* ------------------------------------------------------------------------
     12. Global Event Delegation & Bootstrap
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Open app from Desktop icons, Mobile app pills, Start menu, or inline CTA buttons
    document.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-app]');
      if (openBtn) {
        const appId = openBtn.getAttribute('data-open-app');
        openWindow(appId);
        setStartMenuOpen(false);
        return;
      }

      const startAppBtn = e.target.closest('[data-start-app]');
      if (startAppBtn) {
        const appId = startAppBtn.getAttribute('data-start-app');
        openWindow(appId);
        setStartMenuOpen(false);
        return;
      }

      // Window titlebar controls: minimize / maximize / close
      const ctrlBtn = e.target.closest('[data-win-action]');
      if (ctrlBtn) {
        const action = ctrlBtn.getAttribute('data-win-action');
        const target = ctrlBtn.getAttribute('data-target');
        if (action === 'minimize') minimizeWindow(target);
        else if (action === 'maximize') toggleMaximizeWindow(target);
        else if (action === 'close') closeWindow(target);
        return;
      }

      // Inspect project spec modal
      const inspectBtn = e.target.closest('[data-inspect]');
      if (inspectBtn) {
        openSpecModal(inspectBtn.getAttribute('data-inspect'));
        return;
      }

      // Close spec modal
      if (e.target.closest('[data-close-spec]')) {
        closeSpecModal();
        return;
      }

      // Copy email
      const copyBtn = e.target.closest('[data-copy-email]');
      if (copyBtn) {
        copyEmail(copyBtn.getAttribute('data-copy-email'), copyBtn);
        return;
      }

      // Wallpaper switch
      const wpBtn = e.target.closest('[data-wallpaper]');
      if (wpBtn) {
        setWallpaper(wpBtn.getAttribute('data-wallpaper'), true);
        return;
      }

      // Close Start menu if clicking outside
      if (startMenu && !startMenu.hidden && !e.target.closest('#start-menu') && !e.target.closest('#start-btn')) {
        setStartMenuOpen(false);
      }
    });

    // Double-click desktop icons also focuses cleanly (single-click already opens)
    document.querySelectorAll('.desktop-icon[data-open-app]').forEach((btn) => {
      btn.addEventListener('dblclick', () => {
        openWindow(btn.getAttribute('data-open-app'));
      });
    });

    if (startBtn) {
      startBtn.addEventListener('click', () => {
        setStartMenuOpen(startMenu.hidden);
      });
    }

    const tileBtn = document.getElementById('tile-btn');
    const startTileBtn = document.getElementById('start-tile-btn');
    const startResetBtn = document.getElementById('start-reset-btn');

    if (tileBtn) tileBtn.addEventListener('click', tileOpenWindows);
    if (startTileBtn) {
      startTileBtn.addEventListener('click', () => {
        setStartMenuOpen(false);
        tileOpenWindows();
      });
    }
    if (startResetBtn) {
      startResetBtn.addEventListener('click', () => {
        setStartMenuOpen(false);
        resetLayout();
      });
    }

    // Motion toggle button
    const motionBtn = document.getElementById('motion-btn');
    const motionLabel = document.getElementById('motion-btn-label');
    const syncMotionUI = () => {
      document.documentElement.classList.toggle('motion-paused', state.motionPaused);
      if (motionBtn) {
        motionBtn.setAttribute('aria-pressed', state.motionPaused ? 'true' : 'false');
        motionBtn.setAttribute('aria-label', state.motionPaused ? 'Resume canvas animations' : 'Pause canvas animations');
      }
      if (motionLabel) {
        motionLabel.textContent = state.motionPaused ? 'Paused' : 'Live';
      }
    };
    syncMotionUI();

    if (motionBtn) {
      motionBtn.addEventListener('click', () => {
        state.motionPaused = !state.motionPaused;
        syncMotionUI();
        CanvasEngine.start();
        showToast(state.motionPaused ? 'Canvas motion paused' : 'Canvas motion live (60fps)');
      });
    }

    // Global Escape closes modal or Start menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (specModal && !specModal.hidden) {
          closeSpecModal();
        } else if (startMenu && !startMenu.hidden) {
          setStartMenuOpen(false);
        }
      }
    });
  }

  function bootstrap() {
    renderProjectsCatalog();
    initWindows();
    setupFilters();
    bindEvents();

    // Restore wallpaper preference if saved
    try {
      const savedWp = window.localStorage.getItem('ey-desktop-wallpaper');
      if (savedWp === 'coast' || savedWp === 'meadow') {
        setWallpaper(savedWp, false);
      }
    } catch (_) {
      /* ignore */
    }

    updateClocks();
    window.setInterval(updateClocks, 1000);
    CanvasEngine.start();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
