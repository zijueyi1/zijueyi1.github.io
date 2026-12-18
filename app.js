/* ==========================================================================
   Evan Yi — Apple Liquid Glass Desktop OS Portfolio Engine (v2 Clean-Room)
   Zero-dependency Vanilla JS · Zero trackers · Pure static
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Single-Source-of-Truth Verified Engineering Catalog & SVG Diagrams
     ------------------------------------------------------------------------ */
  const DIAGRAMS = {
    'evse-ble-gateway': `
      <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="evse-ble-gateway 10-module contract architecture diagram">
        <rect width="640" height="400" fill="#F6F8FA"/>
        <g stroke="#E2E8F0" stroke-width="1"><line x1="0" y1="38" x2="640" y2="38"/><line x1="0" y1="360" x2="640" y2="360"/></g>
        <text x="20" y="24" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="600">EVSE-BLE-GATEWAY // 10-UNIT CONTRACT CORE</text>
        <text x="620" y="24" text-anchor="end" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700">40 .cpp / 38 .h</text>
        <rect x="24" y="66" width="150" height="148" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.2"/>
        <rect x="24" y="66" width="150" height="28" fill="#00D5E5"/>
        <text x="99" y="84" text-anchor="middle" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">EVSE BLE NODES</text>
        <text x="38" y="122" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700">BLE GATT</text>
        <text x="38" y="144" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="10">Runtime transport</text>
        <text x="38" y="160" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="10">family probing</text>
        <text x="38" y="194" fill="#0284C7" font-family="ui-monospace, Menlo, monospace" font-size="9.5" font-weight="600">Bounds-checked</text>
        <rect x="204" y="56" width="232" height="168" fill="#000000"/>
        <text x="320" y="82" text-anchor="middle" fill="#D1FA17" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700">ESP32-S3 / WROOM-32 CORE</text>
        <line x1="222" y1="94" x2="418" y2="94" stroke="#334155"/>
        <text x="224" y="118" fill="#FFFFFF" font-family="ui-monospace, Menlo, monospace" font-size="11.5" font-weight="700">main.cpp: 755 → 112 LOC</text>
        <text x="224" y="142" fill="#CBD5E1" font-family="ui-monospace, Menlo, monospace" font-size="10">· Mutex config snapshots</text>
        <text x="224" y="162" fill="#CBD5E1" font-family="ui-monospace, Menlo, monospace" font-size="10">· Per-key NVS verify</text>
        <text x="224" y="182" fill="#CBD5E1" font-family="ui-monospace, Menlo, monospace" font-size="10">· Log-ring spinlocks</text>
        <text x="224" y="208" fill="#D1FA17" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">−48 B RAM · +1.170% flash</text>
        <rect x="466" y="66" width="150" height="148" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.2"/>
        <rect x="466" y="66" width="150" height="28" fill="#00D5E5"/>
        <text x="541" y="84" text-anchor="middle" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">LOCAL CLIENTS</text>
        <text x="480" y="122" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700">MQTT / HA</text>
        <text x="480" y="146" fill="#0F172A" font-family="ui-monospace, Menlo, monospace" font-size="10.5">HTTP Control</text>
        <text x="480" y="166" fill="#0F172A" font-family="ui-monospace, Menlo, monospace" font-size="10.5">WebSocket UI</text>
        <text x="480" y="194" fill="#15803D" font-family="ui-monospace, Menlo, monospace" font-size="9.5" font-weight="700">Zero cloud dep</text>
        <path d="M174 140H202M438 140H466" stroke="#000000" stroke-width="2"/>
        <rect x="24" y="250" width="592" height="88" fill="#FFFFFF" stroke="#000000" stroke-width="1.2"/>
        <rect x="24" y="250" width="8" height="88" fill="#D1FA17"/>
        <text x="48" y="278" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="11.5" font-weight="700">HOST ASAN/UBSAN + 3-VARIANT PLATFORMIO CI</text>
        <text x="598" y="278" text-anchor="end" fill="#15803D" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">SHA-256 PARITY</text>
        <text x="48" y="310" fill="#334155" font-family="ui-monospace, Menlo, monospace" font-size="10.5">435 host behavioral checks (4 suites) · wroom32 tracked at 82.7% of 1.875 MB slot</text>
        <text x="20" y="384" fill="#64748B" font-family="ui-monospace, Menlo, monospace" font-size="10">SCOPE: HOST ASAN/UBSAN + CROSS-BUILDS (NO PHYSICAL EVSE HIL CLAIMED)</text>
      </svg>
    `,
    'autosar-os-port': `
      <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="autosar-os-port compatibility layer boundary diagram">
        <rect width="640" height="400" fill="#F6F8FA"/>
        <g stroke="#E2E8F0" stroke-width="1"><line x1="0" y1="38" x2="640" y2="38"/><line x1="0" y1="360" x2="640" y2="360"/></g>
        <text x="20" y="24" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="600">AUTOSAR-OS-PORT // COMPATIBILITY-LAYER WORKSHOP</text>
        <text x="620" y="24" text-anchor="end" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700">95 files · 0 errors</text>
        <rect x="24" y="60" width="286" height="170" fill="#000000"/>
        <text x="167" y="86" text-anchor="middle" fill="#D1FA17" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">HOST-VERIFIED PURE C11</text>
        <line x1="42" y1="98" x2="292" y2="98" stroke="#334155"/>
        <text x="42" y="122" fill="#FFFFFF" font-family="ui-monospace, Menlo, monospace" font-size="10.5">· hkos_arith.h / mempool_core.h</text>
        <text x="42" y="144" fill="#CBD5E1" font-family="ui-monospace, Menlo, monospace" font-size="10.5">· hkos_list.h / schedtable</text>
        <text x="42" y="166" fill="#CBD5E1" font-family="ui-monospace, Menlo, monospace" font-size="10">· 4-thread C11 atomics</text>
        <text x="42" y="186" fill="#CBD5E1" font-family="ui-monospace, Menlo, monospace" font-size="10">· libhk_core.a = 15,212 B</text>
        <text x="42" y="212" fill="#D1FA17" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">7/7 suites · 259 HK_CHECK</text>
        <rect x="330" y="60" width="286" height="170" fill="#FFFFFF" stroke="#000000" stroke-dasharray="6 4" stroke-width="1.3"/>
        <rect x="330" y="60" width="286" height="30" fill="#D1FA17"/>
        <text x="473" y="79" text-anchor="middle" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">TARGET NUTTX BOUNDARY</text>
        <text x="348" y="120" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">29 .c (10,509 LOC) + 66 .h</text>
        <text x="348" y="144" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="10">7 layers: core / sched / sync</text>
        <text x="348" y="162" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="10">ipc / mem / syscall / trap</text>
        <text x="348" y="190" fill="#92400E" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700">NOT a commercial AUTOSAR OS</text>
        <text x="348" y="210" fill="#92400E" font-family="ui-monospace, Menlo, monospace" font-size="10">NOT TÜV / ASIL certified</text>
        <rect x="24" y="252" width="592" height="86" fill="#FFFFFF" stroke="#000000" stroke-width="1.2"/>
        <rect x="24" y="252" width="8" height="86" fill="#00D5E5"/>
        <text x="48" y="280" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700">MECHANICAL STATIC AUDIT IN CI</text>
        <text x="598" y="280" text-anchor="end" fill="#15803D" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">APACHE-2.0 · -Werror</text>
        <text x="48" y="312" fill="#334155" font-family="ui-monospace, Menlo, monospace" font-size="10.5">check_includes.py (95 files, 0 issues) · build_matrix.py logs first target blocker</text>
        <text x="20" y="384" fill="#64748B" font-family="ui-monospace, Menlo, monospace" font-size="10">SCOPE: STRUCTURAL COMPATIBILITY-LAYER WORKSHOP (NOT TÜV/ASIL CERTIFIED)</text>
      </svg>
    `,
    'usb-pm': `
      <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="usb-pm shunt hysteresis and dual-image budget diagram">
        <rect width="640" height="400" fill="#F6F8FA"/>
        <g stroke="#E2E8F0" stroke-width="1"><line x1="0" y1="38" x2="640" y2="38"/><line x1="0" y1="360" x2="640" y2="360"/></g>
        <text x="20" y="24" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="600">USB-PM // STM32F411 DUAL-IMAGE &amp; 3-SHUNT PIPELINE</text>
        <text x="620" y="24" text-anchor="end" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700">-Os -DNDEBUG</text>
        <rect x="24" y="58" width="176" height="118" fill="#FFFFFF" stroke="#000000" stroke-width="1.2"/>
        <text x="112" y="82" text-anchor="middle" fill="#0284C7" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">3-SHUNT INPUTS</text>
        <text x="38" y="110" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">50Ω / 500mΩ / 5mΩ</text>
        <text x="38" y="132" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="9.8">Pre-EEPROM raw ADC</text>
        <text x="38" y="152" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="9.8">No cal-drift coupling</text>
        <rect x="218" y="58" width="204" height="118" fill="#000000"/>
        <text x="320" y="82" text-anchor="middle" fill="#D1FA17" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">RAW-ADC HYSTERESIS</text>
        <text x="234" y="110" fill="#FFFFFF" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700">4 Up / 10 Down</text>
        <text x="234" y="132" fill="#CBD5E1" font-family="ui-monospace, Menlo, monospace" font-size="9.8">+ 5-blk cooldown guard</text>
        <text x="234" y="154" fill="#D1FA17" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700">6,000-blk fuzz verified</text>
        <rect x="440" y="58" width="176" height="118" fill="#FFFFFF" stroke="#000000" stroke-width="1.2"/>
        <text x="528" y="82" text-anchor="middle" fill="#0284C7" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">USB CDC TX</text>
        <text x="454" y="110" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">Cmd &gt; ADC Priority</text>
        <text x="454" y="132" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="9.8">USBD_BUSY retry queue</text>
        <text x="454" y="154" fill="#15803D" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700">814 USB TX checks</text>
        <rect x="24" y="198" width="592" height="140" fill="#FFFFFF" stroke="#000000" stroke-width="1.2"/>
        <text x="42" y="224" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">DUAL-IMAGE .MAP LEDGER (arm-none-eabi CI)</text>
        <text x="42" y="254" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">usb_pm_app.elf</text>
        <text x="598" y="254" text-anchor="end" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10">402,788 B / 448 KB (87.80% FLASH · 85.72% RAM)</text>
        <rect x="42" y="264" width="556" height="8" fill="#E2E8F0"/><rect x="42" y="264" width="488" height="8" fill="#000000"/>
        <text x="42" y="300" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">usb_pm_boot.elf</text>
        <text x="598" y="300" text-anchor="end" fill="#15803D" font-family="ui-monospace, Menlo, monospace" font-size="10">39,984 B / 48 KB (81.35% FLASH · 11.94% RAM)</text>
        <rect x="42" y="310" width="556" height="8" fill="#E2E8F0"/><rect x="42" y="310" width="452" height="8" fill="#00D5E5"/>
        <text x="20" y="384" fill="#64748B" font-family="ui-monospace, Menlo, monospace" font-size="10">SCOPE: 4 C11 HOST SUITES + DUAL ARM CROSS-BUILDS (NO STM32F411 SHUNT HIL)</text>
      </svg>
    `,
    'arm6-stack': `
      <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="arm6-stack ROS 2 CAN-FD architecture and ordered fault timeline">
        <rect width="640" height="400" fill="#F6F8FA"/>
        <g stroke="#E2E8F0" stroke-width="1"><line x1="0" y1="38" x2="640" y2="38"/><line x1="0" y1="360" x2="640" y2="360"/></g>
        <text x="20" y="24" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="600">ARM6-STACK // ROS 2 HUMBLE &amp; CAN-FD FAULT GUARD</text>
        <text x="620" y="24" text-anchor="end" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700">7 pkgs · 26.1 s</text>
        <rect x="24" y="58" width="136" height="114" fill="#FFFFFF" stroke="#000000" stroke-width="1.2"/>
        <text x="92" y="82" text-anchor="middle" fill="#0284C7" font-family="ui-monospace, Menlo, monospace" font-size="9.8" font-weight="700">CTRL &amp; MOVEIT</text>
        <text x="36" y="110" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700">arm6_ctrl / dyn</text>
        <text x="36" y="132" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="9.5">Servo / TCP / IK</text>
        <text x="36" y="152" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="9.5">≤ 700 LOC/unit</text>
        <rect x="174" y="58" width="136" height="114" fill="#FFFFFF" stroke="#000000" stroke-width="1.2"/>
        <text x="242" y="82" text-anchor="middle" fill="#0284C7" font-family="ui-monospace, Menlo, monospace" font-size="9.8" font-weight="700">ROS2_CONTROL</text>
        <text x="186" y="110" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700">MoteusJointSys</text>
        <text x="186" y="132" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="9.5">Lifecycle guards</text>
        <text x="186" y="152" fill="#475569" font-family="ui-monospace, Menlo, monospace" font-size="9.5">Gen-1 + Gen-2</text>
        <rect x="324" y="58" width="142" height="114" fill="#000000"/>
        <text x="395" y="82" text-anchor="middle" fill="#D1FA17" font-family="ui-monospace, Menlo, monospace" font-size="9.8" font-weight="700">CANFDTRANSPORT</text>
        <text x="336" y="110" fill="#FFFFFF" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700">Raw SocketCAN</text>
        <text x="336" y="132" fill="#CBD5E1" font-family="ui-monospace, Menlo, monospace" font-size="9.5">Bounded ppoll</text>
        <text x="336" y="154" fill="#D1FA17" font-family="ui-monospace, Menlo, monospace" font-size="9.5" font-weight="700">ROS-header-free</text>
        <rect x="480" y="58" width="136" height="114" fill="#FFFFFF" stroke="#000000" stroke-dasharray="5 3" stroke-width="1.2"/>
        <text x="548" y="82" text-anchor="middle" fill="#92400E" font-family="ui-monospace, Menlo, monospace" font-size="9.5" font-weight="700">3RD-PARTY DEP</text>
        <text x="492" y="110" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700">mjbots::moteus</text>
        <text x="492" y="132" fill="#78350F" font-family="ui-monospace, Menlo, monospace" font-size="9.5">29-bit CAN-FD</text>
        <text x="492" y="154" fill="#92400E" font-family="ui-monospace, Menlo, monospace" font-size="9.5" font-weight="700">Apache-2.0 dep</text>
        <rect x="24" y="194" width="592" height="144" fill="#FFFFFF" stroke="#000000" stroke-width="1.2"/>
        <text x="42" y="220" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10.5" font-weight="700">ORDERED FAULT TIMELINE: SAFE STOP BEFORE POLL LOSS</text>
        <line x1="96" y1="252" x2="544" y2="252" stroke="#000000" stroke-width="2.2"/>
        <circle cx="96" cy="252" r="5" fill="#FFFFFF" stroke="#000000" stroke-width="2.2"/>
        <circle cx="245" cy="252" r="5" fill="#FFFFFF" stroke="#000000" stroke-width="2.2"/>
        <circle cx="395" cy="252" r="5" fill="#00D5E5" stroke="#000000" stroke-width="2"/>
        <circle cx="544" cy="252" r="6" fill="#D1FA17" stroke="#000000" stroke-width="2"/>
        <text x="96" y="284" text-anchor="middle" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="11.5" font-weight="700">50 ms</text>
        <text x="96" y="302" text-anchor="middle" fill="#64748B" font-family="ui-monospace, Menlo, monospace" font-size="9.5">read_timeout</text>
        <text x="245" y="284" text-anchor="middle" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="11.5" font-weight="700">100 ms</text>
        <text x="245" y="302" text-anchor="middle" fill="#64748B" font-family="ui-monospace, Menlo, monospace" font-size="9.5">Moteus watchdog</text>
        <text x="395" y="284" text-anchor="middle" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="11.5" font-weight="700">200 ms</text>
        <text x="395" y="302" text-anchor="middle" fill="#64748B" font-family="ui-monospace, Menlo, monospace" font-size="9.5">stale_after</text>
        <text x="544" y="284" text-anchor="middle" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="11.5" font-weight="700">250 ms</text>
        <text x="544" y="302" text-anchor="middle" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="9.5" font-weight="700">→ Safe Stop</text>
        <text x="20" y="384" fill="#64748B" font-family="ui-monospace, Menlo, monospace" font-size="10">SCOPE: 5 HOST STUB CI STAGES + HUMBLE BUILD (NO ARM HIL; MOTEUS APACHE-2.0)</text>
      </svg>
    `,
    'localally': `
      <svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LocalAlly on-device Apple silicon live bilingual translator preview">
        <rect width="640" height="320" fill="#05070B"/>
        <rect x="20" y="20" width="600" height="280" fill="#0D111A" stroke="#2D3748" stroke-width="1.2"/>
        <rect x="20" y="20" width="600" height="34" fill="#141A28"/>
        <text x="36" y="41" fill="#E2E8F0" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700">LOCALALLY // PRODUCT SYNC (EN ↔ 中文)</text>
        <rect x="492" y="26" width="114" height="22" fill="#D1FA17"/>
        <text x="549" y="41" text-anchor="middle" fill="#000000" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700">0 B UPLOADED</text>
        <rect x="38" y="72" width="366" height="94" fill="#141B2D" stroke="#263147"/>
        <text x="54" y="94" fill="#00D5E5" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700">LIVE CAPTIONS · TWO-WAY VOICE</text>
        <text x="54" y="120" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="14" font-weight="600">"Can we ship the prototype this Friday?"</text>
        <text x="54" y="144" fill="#D1FA17" font-family="system-ui, sans-serif" font-size="13.5">"这周五能寄出样机吗？"</text>
        <rect x="38" y="180" width="366" height="102" fill="#141B2D" stroke="#263147"/>
        <text x="54" y="202" fill="#D1FA17" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700">YOUR VOICE · VIRTUAL CAMERA LIP-SYNC</text>
        <text x="54" y="228" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="14" font-weight="600">"可以，周四就能测完。"</text>
        <text x="54" y="252" fill="#7CE8F8" font-family="system-ui, sans-serif" font-size="13.5">"Yes. We'll finish testing on Thursday."</text>
        <rect x="420" y="72" width="182" height="210" fill="#101728" stroke="#263147"/>
        <text x="434" y="96" fill="#D1FA17" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700">MEETING COMPANION</text>
        <text x="434" y="122" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="13" font-weight="600">Local File Recall</text>
        <rect x="434" y="138" width="154" height="62" fill="#18223A"/>
        <text x="444" y="158" fill="#00D5E5" font-family="ui-monospace, Menlo, monospace" font-size="10">Pilot brief.pdf</text>
        <text x="444" y="176" fill="#CBD5E1" font-family="system-ui, sans-serif" font-size="11">12 pilot devices.</text>
        <text x="444" y="191" fill="#CBD5E1" font-family="system-ui, sans-serif" font-size="11">Confirm ship addr.</text>
        <text x="434" y="226" fill="#94A3B8" font-family="ui-monospace, Menlo, monospace" font-size="9.5">Apple Silicon · BYOK</text>
        <rect x="434" y="242" width="154" height="24" fill="#5236E8"/>
        <text x="511" y="258" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700">getlocalally.com ↗</text>
      </svg>
    `
  };

  const PROJECTS = [
    {
      id: 'evse-ble-gateway',
      num: '01',
      year: '2026',
      name: 'evse-ble-gateway',
      category: 'embedded',
      categoryLabel: 'EMBEDDED',
      tags: ['[ESP32-S3]', '[BLE GATT]', '[MQTT]', '[ASAN/UBSAN]'],
      license: 'MIT',
      tagline: 'ESP32 BLE-to-MQTT EVSE Aggregation Gateway',
      summary: 'Local, cloud-free bridge between EV charging points and Home Assistant / HTTP / WebSocket clients, built around runtime BLE transport-family probing and a contract-driven 10-module architecture.',
      repoUrl: 'https://github.com/zijueyi1/evse-ble-gateway',
      docsLabel: 'Flash Budget',
      docsUrl: 'https://github.com/zijueyi1/evse-ble-gateway/blob/main/docs/flash-budget.md',
      ciBadge: 'https://github.com/zijueyi1/evse-ble-gateway/actions/workflows/ci.yml/badge.svg',
      ciUrl: 'https://github.com/zijueyi1/evse-ble-gateway/actions/workflows/ci.yml',
      metricsLine: 'MAIN.CPP 755→112 LOC · 435 ASAN/UBSAN CHECKS · −48 B RAM',
      shortScope: 'HOST ASAN/UBSAN + PLATFORMIO CI · NO EVSE HIL',
      kpis: [
        ['main.cpp LOC', '755 → 112'],
        ['Host CI', '435 ASan/UBSan checks'],
        ['Footprint', '−48 B RAM · +1.170% flash']
      ],
      facts: [
        'Refactored <code>main.cpp</code> <strong>755 → 112 lines</strong> across 10 explicit PlatformIO build units (<code>40 .cpp / 38 .h</code>).',
        'Added mutex-guarded config snapshots, per-key NVS write verification, protocol bounds checks, and log-ring spinlocks: <strong>−48 B static RAM, +1.170% (+17,504 B) net flash</strong> on <code>s3-devkit</code>; <code>wroom32</code> tracked at <strong>82.7%</strong> of its 1.875 MB slot.',
        'Resolved a 48 B clean-tree version-drift bug to restore identical <code>sha256</code> digests across consecutive builds.',
        '<strong>435 ASan/UBSan host behavioral checks</strong> (4 suites) + ESP32-S3 firmware build running in GitHub Actions CI.'
      ],
      scope: 'Verified via 4 ASan/UBSan host suites and 3-variant PlatformIO cross-builds; hardware-coupled BLE/HTTP/MQTT paths are not claimed as physical EVSE HIL tested.'
    },
    {
      id: 'lvgl-pagekit',
      num: '02',
      year: '2026',
      name: 'lvgl-pagekit',
      category: 'embedded',
      categoryLabel: 'EMBEDDED',
      tags: ['[LVGL 8.3]', '[C++17]', '[0-HEAP]', '[CORTEX-M4]'],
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
        alt: 'Real 480x320 LVGL frame flushed directly under headless SDL_VIDEODRIVER=dummy',
        caption: 'FIG 01.0.1 — Real 480×320 framebuffer flushed directly from LVGL under headless SDL_VIDEODRIVER=dummy'
      },
      metricsLine: '8.6 KiB CORTEX-M4 · 0 ROUTE HEAP ALLOCS · 6 UBSAN SUITES',
      shortScope: 'HOST UBSAN + HEADLESS SDL2 + M4 ARCHIVE · NO PANEL HIL',
      kpis: [
        ['Cortex-M4 Size', '8,815 B (8.6 KiB)'],
        ['Route Allocation', '0 dynamic heap'],
        ['CI Suites', '6 UBSan + ARM cross']
      ],
      facts: [
        '<strong>6-phase lifecycle machine</strong> (<code>Dormant → Loading → Visible → Idle → Hiding → Released</code>) bounded by <code>kAdvanceBudget = 12</code>.',
        '<strong>Zero dynamic allocation on the route path</strong>: 11 <code>constexpr</code> limits + 8 <code>static_assert</code> guards in <code>nav_conf.h</code>, plus a fixed 4×4 KiB zero-on-release snapshot arena.',
        'Custom <strong>341-line SDL2 backend</strong> (zero <code>lv_drivers</code>) enabling unattended headless walkthroughs (<code>4 routes / 19 steps / 0 drops / 0 budget hits</code>).',
        '<strong>6 standalone host behavioral suites</strong> (<code>clang++</code> + UBSan) + <strong><code>arm-none-eabi</code> Cortex-M4 cross-build</strong> (<strong>8,815 B / 8.6 KiB</strong> <code>text+data</code> in <code>libpagekit.a</code>) passing in CI.'
      ],
      scope: 'Verified via stubbed host suites, headless SDL2 walkthroughs, and Cortex-M4 static archive cross-builds; no linked board executable or physical panel HIL claimed.'
    },
    {
      id: 'rtsp-from-scratch',
      num: '03',
      year: '2026',
      name: 'rtsp-from-scratch',
      category: 'video',
      categoryLabel: 'VIDEO & RTSP',
      tags: ['[POSIX C11]', '[RFC 2326]', '[H.264 FU-A]', '[CTEST]'],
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
        alt: 'Real 1280x720 H.264 frame decoded by ffplay over loopback RTP/UDP',
        caption: 'FIG 01.0.1 — Real 1280×720 H.264 frame decoded by ffplay over loopback RTP/UDP from dynamically parsed SPS/PPS SDP'
      },
      metricsLine: '89,928 B RTSPD · 8 CTEST CASES · 1,400 B FU-A MTU',
      shortScope: 'USER-SPACE H.264 + FFPLAY 720P · NO CAMERA HIL / RTCP',
      kpis: [
        ['Release Binary', '89,928 B (0 warnings)'],
        ['Test Matrix', '8 CTest (Debug/Rel/ASan)'],
        ['Packetization', '1,400 B RFC 6184 FU-A']
      ],
      facts: [
        'Replaced a 3,050-line monolithic vendor-coupled reference with <strong>19 modular C11 files</strong> (<code>≤ 400 lines/file</code>, max 372 lines); release binary <strong><code>rtspd</code> = 89,928 B</strong>, compiling with <strong>0 warnings</strong> (<code>-Wall -Wextra -Wpedantic</code>).',
        'Full 6-method RFC 2326 control plane (<code>OPTIONS</code> / <code>DESCRIBE</code> / <code>SETUP</code> / <code>PLAY</code> / <code>PAUSE</code> / <code>TEARDOWN</code>), stream-derived SDP (<code>profile-level-id</code> <code>4D401F</code>), <strong>1,400 B</strong> FU-A fragmentation, and <code>CLOCK_MONOTONIC</code> pacing.',
        'Automated <strong>CTest suite (8 cases in debug/release incl. ASan+UBSan, 7 in full-tree ASan)</strong> covering <code>PAUSE</code>/<code>PLAY</code> live continuity, 10 pipelined race cycles, dual concurrent clients (<code>&lt; 5%</code> frame delta), and 63 s passive playback.',
        'Verified across <strong><code>debug</code>, <code>release</code>, and <code>asan</code></strong> CI matrix jobs, plus lossless NAL reassembly and live <code>ffplay</code> 720p loopback decoding.'
      ],
      scope: 'Verified in plain host user space against file-backed H.264 Annex-B streams (no vendor media SDK, physical camera capture, or HIL claimed); RTCP, interleaved RTP/TCP (returns 461), auth, and seeking are out of scope.'
    },
    {
      id: 'autosar-os-port',
      num: '04',
      year: '2026',
      name: 'autosar-os-port',
      category: 'embedded',
      categoryLabel: 'EMBEDDED',
      tags: ['[AUTOSAR CP]', '[PURE C11]', '[7 LAYERS]', '[APACHE-2.0]'],
      license: 'Apache-2.0',
      boundaryWarn: true,
      tagline: 'AUTOSAR CP OS Compatibility-Layer Structural Workshop',
      summary: 'Responsibility-based 7-module re-layering and host-testable pure-C11 primitive extraction around an Apache-2.0 AUTOSAR Classic Platform compatibility layer — separating OS-free host-tested primitives from target-only NuttX units.',
      repoUrl: 'https://github.com/zijueyi1/autosar-os-port',
      docsLabel: 'Host Build Matrix',
      docsUrl: 'https://github.com/zijueyi1/autosar-os-port/blob/main/docs/host-build-matrix.md',
      ciBadge: 'https://github.com/zijueyi1/autosar-os-port/actions/workflows/ci.yml/badge.svg',
      ciUrl: 'https://github.com/zijueyi1/autosar-os-port/actions/workflows/ci.yml',
      metricsLine: '259 HK_CHECK (7/7 SUITES) · 95 FILES / 0 INCLUDE ERRORS',
      shortScope: 'COMPAT-LAYER WORKSHOP · NOT COMMERCIAL AUTOSAR / ASIL',
      kpis: [
        ['Host Suites', '7/7 (259 HK_CHECK)'],
        ['Static Audit', '95 files · 0 include errs'],
        ['libhk_core.a', '15,212 B __text']
      ],
      facts: [
        'Reorganized <strong>95 kernel files</strong> (29 <code>.c</code> / 10,509 LOC + 66 <code>.h</code>) into <strong>7 responsibility layers</strong> (<code>core</code>, <code>sched</code>, <code>sync</code>, <code>ipc</code>, <code>mem</code>, <code>syscall</code>, <code>trap</code>), splitting monolithic schedule-table and syscall sources into <strong>5 focused units each</strong>.',
        'Enforced a <strong>"one copy rule"</strong>: shared pure-C11 helpers (<code>hkos_arith.h</code>, <code>hkos_mempool_core.h</code>) and direct-included headers compile and test identically on host without faking NuttX.',
        '<strong>7 / 7 host self-test suites passing (<code>259</code> <code>HK_CHECK</code> assertions, 0 warnings under <code>-Werror</code>)</strong> covering intrusive lists, packed status algebra, 4-thread C11 atomics, counter wraparound, and lock-free mempool guards (<code>libhk_core.a</code> = 15,212 B <code>__text</code>).',
        'Mechanical static verification in CI: <code>tools/check_includes.py</code> (<strong>95 files, 0 problems</strong>) and <code>tools/build_matrix.py --check</code> recording exact first blockers for target-only TUs.'
      ],
      scope: 'Explicitly a compatibility-layer architectural study and host-testable primitive workshop — NOT a full commercial AUTOSAR OS kernel and NOT TÜV/ASIL certified. Target NuttX compilation, ISR latency, and MPU traps require NuttX + Cortex-R/QEMU (no HIL claimed).'
    },
    {
      id: 'usb-pm',
      num: '05',
      year: '2026',
      name: 'usb-pm',
      category: 'embedded',
      categoryLabel: 'EMBEDDED',
      tags: ['[STM32F411]', '[DUAL-IMAGE]', '[3-SHUNT]', '[.MAP LEDGER]'],
      license: 'Apache-2.0',
      tagline: 'Three-Range STM32F411 USB Power Meter & Ymodem Bootloader',
      summary: 'Dual-image STM32F411CE firmware (FreeRTOS + LVGL 9.2 application + Ymodem USB CDC bootloader) for a 3-shunt USB current/power meter engineered around tight 448 KB flash and 128 KB SRAM budgets with full .map accounting.',
      repoUrl: 'https://github.com/zijueyi1/usb-pm',
      docsLabel: 'Size Ledger',
      docsUrl: 'https://github.com/zijueyi1/usb-pm/blob/main/docs/size-ledger.md',
      ciBadge: 'https://github.com/zijueyi1/usb-pm/actions/workflows/ci.yml/badge.svg',
      ciUrl: 'https://github.com/zijueyi1/usb-pm/actions/workflows/ci.yml',
      metricsLine: '87.80% APP FLASH · 4 UP / 10 DN HYSTERESIS · 6K FUZZ + 814 TX',
      shortScope: '4 C11 HOST SUITES + DUAL ARM ELF · NO STM32 SHUNT HIL',
      kpis: [
        ['App ELF', '402,788 B (87.80% Flash)'],
        ['Boot ELF', '39,984 B (81.35% Flash)'],
        ['Host Suites', '6K fuzz + 814 USB TX']
      ],
      facts: [
        'Two CMake <code>release</code> targets (<code>-Os -DNDEBUG</code>) sharing offline <code>hal_gen/</code>: <strong><code>usb_pm_app.elf</code></strong> = <strong>402,788 B FLASH (87.80% of 448 KB)</strong> &amp; <strong>112,360 B RAM (85.72%)</strong>; <strong><code>usb_pm_boot.elf</code></strong> = <strong>39,984 B FLASH (81.35% of 48 KB)</strong>.',
        'Complete <code>.map</code> size ledger accounting for every linked group (LVGL &amp; fonts = 170,209 B / 42.26%) and proving <strong>10,840 B</strong> reclaimable once 8 <code>%f</code> sites move off <code>-Wl,-u,_printf_float</code>.',
        'Raw-ADC three-shunt switching (<code>50 Ω</code> / <code>500 mΩ</code> / <code>5 mΩ</code>) before EEPROM calibration using <strong>asymmetric hysteresis (4 samples up / 10 down)</strong>, 5-block cooldown, and stale/settling-block drops.',
        '<strong>4 standalone C11 host suites</strong> (incl. <strong>6,000-block pseudorandom fuzz run</strong> + <strong>814 USB TX checks</strong> for <code>USBD_BUSY</code> retries &amp; drop-oldest backpressure) + dual-image ARM release builds in CI.'
      ],
      scope: 'Verified via 4 stubbed C11 host suites and dual-image arm-none-eabi release cross-compilation in CI; no physical STM32F411 board or shunt HIL rig claimed. Vendor HAL/CMSIS/FreeRTOS/LVGL keep notices in NOTICE.'
    },
    {
      id: 'arm6-stack',
      num: '06',
      year: '2026',
      name: 'arm6-stack',
      category: 'robotics',
      categoryLabel: 'ROBOTICS',
      tags: ['[ROS 2 HUMBLE]', '[CAN-FD]', '[SOCKETCAN]', '[MIT + APACHE-2.0 DEP]'],
      license: 'MIT + Apache-2.0 dep',
      tagline: 'Two-Generation 6-DOF Robot Arm Stack (ROS 2, SocketCAN CAN-FD & MoveIt)',
      summary: 'Unified host-side control stack for a 6-DOF robotic arm plus gripper across 7 ROS 2 packages — contrasting gen-1 11-bit USB2CAN addressing and gen-2 29-bit multiplexed CAN-FD over vendored third-party Apache-2.0 mjbots::moteus headers.',
      repoUrl: 'https://github.com/zijueyi1/arm6-stack',
      docsLabel: 'Build Notes',
      docsUrl: 'https://github.com/zijueyi1/arm6-stack/blob/main/docs/BUILD-NOTES.md',
      ciBadge: 'https://github.com/zijueyi1/arm6-stack/actions/workflows/ci.yml/badge.svg',
      ciUrl: 'https://github.com/zijueyi1/arm6-stack/actions/workflows/ci.yml',
      metricsLine: '7/7 HUMBLE PKGS (26.1 S) · 5 ZERO-ROS CI · 50→250 MS GUARD',
      shortScope: 'HOST STUBS + HUMBLE BUILD · MOTEUS APACHE-2.0 · NO ARM HIL',
      kpis: [
        ['ROS 2 Build', '7/7 pkgs in 26.1 s'],
        ['Zero-ROS CI', '5 host behavioral stages'],
        ['Fault Guard', '50 → 100 → 200 → 250 ms']
      ],
      facts: [
        'Implemented synchronous <strong><code>CanFdTransport</code></strong> directly over raw Linux SocketCAN (<code>BlockingCycle</code> with bounded <code>ppoll</code> and rate-limited <code>CAN_ERR_FLAG</code> counting), keeping <code>transport/</code> strictly ROS-header-free.',
        'Engineered an <strong>ordered fault &amp; staleness timeline</strong> (<code>50 ms</code> read timeout → <code>100 ms</code> Moteus watchdog → <code>200 ms</code> stale threshold → <code>250 ms</code> 5-poll loss limit) so joints enter safe stop before poll-loss escalation.',
        'Refactored monolithic <code>moteus_system.cpp</code> (1,245 LOC) and <code>joy_stick_controller2.cpp</code> (1,106 LOC) into responsibility layers keeping every C++ unit <strong>≤ 700 LOC</strong>; <strong>7 / 7 packages</strong> build cleanly in ROS 2 Humble container in <strong>26.1 s</strong>.',
        '<strong>5 host behavioral CI stages passing</strong> with zero ROS 2/pip host installs (10 Python <code>unittest</code> cases + 4 standalone C++ binaries testing CAN-FD deadlines, lifecycle cleanup, and TCP IK guards).'
      ],
      scope: 'Verified via 5 stubbed host behavioral CI stages and offline ROS 2 Humble container builds (7/7 packages); no physical 6-DOF arm, live CAN-FD bus, or Pinocchio runtime HIL claimed. Third-party mjbots::moteus headers remain Apache-2.0.'
    },
    {
      id: 'localally',
      num: '07',
      year: '2026',
      name: 'LocalAlly',
      category: 'local-ai',
      categoryLabel: 'LOCAL AI',
      tags: ['[APPLE SILICON]', '[0 B UPLOADED]', '[2-WAY VOICE]', '[MAC APP]'],
      license: 'Live Product',
      featuredFull: true,
      isApp: true,
      tagline: '100% On-Device Real-Time Voice Translator & Copilot for Mac',
      summary: 'Translates live bilingual conversations in your own voice with real-time captions, virtual camera lip-sync, and local file recall — running locally on Apple silicon with 0 B uploaded in local mode.',
      repoUrl: 'https://getlocalally.com',
      docsLabel: 'Open Studio Player',
      docsUrl: null,
      metricsLine: '0 B UPLOADED IN LOCAL MODE · 2-WAY VOICE + LIP-SYNC CAM',
      shortScope: 'APPLE SILICON MAC EARLY ACCESS · GETLOCALALLY.COM',
      kpis: [
        ['Cloud Upload', '0 B (Local Mode)'],
        ['Audio & Video', '2-Way Voice + Lip-Sync'],
        ['Pricing', 'Free ($0) / Pro BYOK']
      ],
      facts: [
        '<strong>Private by default</strong>: speech recognition, translation, and voice output run on-device on Apple silicon Macs with zero bytes uploaded in local mode.',
        '<strong>Your voice, in sync</strong>: two-way voice translation with natural interruption support and virtual camera lip-sync.',
        '<strong>Meeting Companion</strong>: pulls exact figures and context directly from your local PDFs and notes while speaking (MCP AI assistant connections planned).',
        'Early access live at <code>getlocalally.com</code> — Free ($0) trial and Pro one-time purchase with optional BYOK.'
      ],
      scope: 'Live Apple silicon Mac product built by Evan Yi at getlocalally.com; MCP AI assistant integrations planned.'
    }
  ];

  const ARCHIVE_REPOS = [
    {
      num: '01',
      name: 'h7-scope',
      license: 'MIT (src/) + Vendor NOTICE',
      warn: false,
      repoUrl: 'https://github.com/zijueyi1/h7-scope',
      docsLabel: 'Flash Budget',
      docsUrl: 'https://github.com/zijueyi1/h7-scope/blob/main/docs/flash-budget.md',
      noticeUrl: 'https://github.com/zijueyi1/h7-scope/blob/main/NOTICE',
      ciBadge: 'https://github.com/zijueyi1/h7-scope/actions/workflows/ci.yml/badge.svg',
      ciUrl: 'https://github.com/zijueyi1/h7-scope/actions/workflows/ci.yml',
      tagline: 'STM32H753ZI Single-Channel Digital Oscilloscope — DMA / AXI SRAM D-Cache Coherency via MPU',
      summary: '15 hand-written C files synchronizing .adc_buffer section attribute, forked linker script (8 KB alignment reclaiming 7,840 B .bss), and MPU Region 0 before SCB_EnableDCache(), feeding a 1024-pt CMSIS-DSP real FFT and fixed 6,167 B USB CDC frames at 33 ms.',
      meta: [
        'FLASH : 126,392 B (6.03% OF 2 MB)',
        'RAM_D1 : 89,416 B (17.05%) · 145 CHECKS'
      ],
      boundary: 'MIT covers hand-written src/, build description, and docs; vendored STM32Cube FW_H7 / CMSIS / FreeRTOS / ST USB Device Library (SLA0044) keep their own terms in NOTICE. Free-run single channel only; no desktop viewer or physical board capture claimed.'
    },
    {
      num: '02',
      name: 'mqtt-gateway',
      license: 'GPL-3.0 Fork (Copyleft)',
      warn: true,
      repoUrl: 'https://github.com/zijueyi1/mqtt-gateway',
      docsLabel: 'Flash Budget',
      docsUrl: 'https://github.com/zijueyi1/mqtt-gateway/blob/main/docs/flash-budget.md',
      noticeUrl: 'https://github.com/zijueyi1/mqtt-gateway/blob/main/NOTICE',
      ciBadge: 'https://github.com/zijueyi1/mqtt-gateway/actions/workflows/ci.yml/badge.svg',
      ciUrl: 'https://github.com/zijueyi1/mqtt-gateway/actions/workflows/ci.yml',
      tagline: 'Layered ESP32 433 MHz RF / IR / BLE / LoRa-to-MQTT Gateway (OpenMQTTGateway Fork)',
      summary: 'Refactored main/main.cpp from 3,839 → 51 lines across 7 layers (core, gateway, sensor, actuator, board, net, ui) with pinned espressif32@6.9.0 builds, cleared default OTA URLs, hardened OTA/BLE lock recovery, ONOFF pulse clamping [1, 5000] ms, and ASan/UBSan host suites.',
      meta: [
        'REFACTOR : MAIN.CPP 3,839 → 51 LOC',
        'FLASH : 65.3% RF / 70.2% IR (+144 B)'
      ],
      boundary: 'Strictly a GPL-3.0 copyleft fork of OpenMQTTGateway — entire repository descends from OpenMQTTGateway and must be redistributed under GPL-3.0 (LICENSE.txt & NOTICE). Host ASan/UBSan + pinned PlatformIO builds; no physical RF/IR transceiver HIL claimed.'
    },
    {
      num: '03',
      name: 'split-brain-robot-stack',
      license: 'No Top-Level LICENSE · Showcase Only',
      warn: true,
      repoUrl: 'https://github.com/zijueyi1/split-brain-robot-stack',
      docsLabel: 'Scope & Limits',
      docsUrl: 'https://github.com/zijueyi1/split-brain-robot-stack/blob/main/docs/scope-and-limits.md',
      noticeUrl: 'https://github.com/zijueyi1/split-brain-robot-stack/blob/main/NOTICE',
      ciBadge: 'https://github.com/zijueyi1/split-brain-robot-stack/actions/workflows/ci.yml/badge.svg',
      ciUrl: 'https://github.com/zijueyi1/split-brain-robot-stack/actions/workflows/ci.yml',
      tagline: 'STM32F407 FreeRTOS Real-Time Motor/IMU Loop + ROS 2 Linux CAN Gateway & RKNN Vision Nodes',
      summary: 'Split-brain architecture sharing a strict 9-ID classic CAN contract (0x101–0x103 cmd, 0x201–0x206 telemetry): STM32F407VET6 runs a 200 ms drive watchdog and 250 Hz Madgwick AHRS; Linux ROS 2 host runs lock-free SPSC CanFrameRing + bounded RKNN DFL decode.',
      meta: [
        'MCU LOOP : 200 MS WATCHDOG · 250 HZ AHRS',
        'CONTRACT : 9-ID CAN (MCU ↔ ROS 2)'
      ],
      boundary: 'No top-level LICENSE — structure & hardening showcase only, NOT for sale or commercial redistribution. Upstream tree carries default copyright; third-party lidar/camera drivers and RK3588 BSP dumps omitted; rknn_api.h remains Rockchip proprietary ABI. No live SLAM/Nav2 or robot HIL claimed.'
    }
  ];

  const HOME_LEDGER = [
    {
      idx: '01',
      title: 'LocalAlly — 100% On-Device Real-Time Voice Translator & Lip-Sync for Apple Silicon Mac',
      sub: '0 B uploaded in local mode · Two-way bilingual captions & virtual camera lip-sync · Local PDF recall.',
      type: 'LIVE PRODUCT',
      stamp: 'GETLOCALALLY.COM · EARLY ACCESS',
      actionLabel: 'OPEN STUDIO',
      openApp: 'localally'
    },
    {
      idx: '02',
      title: 'usb-pm — Dual-Image STM32F411 .map Ledger & 6,000-Block Shunt Hysteresis Fuzzing',
      sub: 'App ELF 402,788 B (87.80% Flash) · Boot ELF 39,984 B (81.35%) · 10,840 B printf_float reclaim path proven.',
      type: 'MEMORY LEDGER',
      stamp: 'APACHE-2.0 · CI PASSING',
      actionLabel: 'READ MORE',
      openCase: 'usb-pm'
    },
    {
      idx: '03',
      title: 'rtsp-from-scratch — Zero-SDK POSIX C11 RTSP Server Decodes 720p Over Loopback RTP/UDP',
      sub: 'Replaced 3,050-line monolithic vendor code with 19 C11 files (89,928 B rtspd, 0 warnings, 8 CTest cases).',
      type: 'MEDIA PROTOCOL',
      stamp: 'MIT · FFPLAY 720P VERIFIED',
      actionLabel: 'READ MORE',
      openCase: 'rtsp-from-scratch'
    },
    {
      idx: '04',
      title: 'lvgl-pagekit — Zero-Heap LVGL 8.3 Navigation Kernel (8.6 KiB Cortex-M4 Archive)',
      sub: '6-phase lifecycle bounded by kAdvanceBudget = 12 · Custom 341-line headless SDL2 walkthrough runner.',
      type: 'EMBEDDED UI',
      stamp: 'MIT · 480×320 REAL FRAME',
      actionLabel: 'READ MORE',
      openCase: 'lvgl-pagekit'
    },
    {
      idx: '05',
      title: 'autosar-os-port — 95-File Compatibility-Layer Decomposition & 259 Pure-C11 Host Assertions',
      sub: 'Strict structural workshop separating host-tested C11 primitives from target-only NuttX units (not TÜV/ASIL).',
      type: 'ARCHITECTURAL STUDY',
      stamp: 'APACHE-2.0 · 0 INCLUDE ERRORS',
      actionLabel: 'READ MORE',
      openCase: 'autosar-os-port'
    },
    {
      idx: '06',
      title: 'Batch-4 Archive — STM32H753 DMA/MPU Scope, GPL-3.0 MQTT Gateway & Split-Brain Robot Stack',
      sub: 'Dedicated vault preserving exact vendor notices, GPL-3.0 copyleft terms, and non-commercial showcase boundaries.',
      type: 'ARCHIVE VAULT',
      stamp: '3 REPOS · 3/3 CI PASSING',
      actionLabel: 'OPEN ARCHIVE',
      openApp: 'archive'
    }
  ];

  const STANDUP_NODES = [
    { code: 'NODE 01', name: 'STM32 & ESP32 Bare-Metal', meta: 'C11 / .map / MPU', note: 'Measured Flash/RAM budgets (usb-pm 87.80% Flash, evse-ble-gateway −48 B RAM, h7-scope 8 KB MPU alignment) with reproducible SHA-256 builds.' },
    { code: 'NODE 02', name: 'FreeRTOS & LVGL Kernels', meta: '0-Heap / SDL2', note: 'Deterministic 6-phase LVGL navigation (8.6 KiB Cortex-M4), bounded queues, and unattended headless SDL2 480×320 framebuffer verification.' },
    { code: 'NODE 03', name: 'RTSP / H.264 & FFmpeg', meta: 'RFC 2326 / 6184', note: 'Clean-room POSIX C11 rtspd (89.9 KB, 0 warnings), 1,400 B FU-A fragmentation, CLOCK_MONOTONIC pacing, and ffplay 720p loopback decode.' },
    { code: 'NODE 04', name: 'ROS 2 & SocketCAN FD', meta: 'Humble / ppoll', note: '7-package ROS 2 Humble stack with ROS-header-free CanFdTransport and ordered 50→250 ms safe-stop fault guard over mjbots::moteus (Apache-2.0).' },
    { code: 'NODE 05', name: 'AUTOSAR CP Patterns', meta: '95 Files / -Werror', note: '7-layer compatibility-layer structural workshop with 259 pure-C11 host assertions and mechanical include audits (honest scope: not TÜV/ASIL).' },
    { code: 'NODE 06', name: 'Apple Silicon Local AI', meta: 'LocalAlly · 0 B', note: 'On-device real-time bilingual speech translation, two-way voice, virtual camera lip-sync, and local PDF recall at getlocalally.com.' },
    { code: 'NODE 07', name: 'ASan / UBSan / Fuzz CI', meta: '9/9 Workflows', note: 'Every repository ships automated sanitizer suites, 6,000-block fuzz harnesses, and cross-compilation gates in GitHub Actions.' },
    { code: 'NODE 08', name: 'Host ≠ HIL Discipline', meta: 'Explicit Scope', note: 'Every project explicitly separates host/CI verification from physical target hardware-in-the-loop bring-up so engineering risk stays transparent.' }
  ];

  const SHOWCASE_ITEMS = [
    { id: 'sc-lvgl', title: 'lvgl-pagekit — 480×320 Real Framebuffer', tag: 'REAL SDL2 RENDER', img: 'assets/lvgl-pagekit-home.png', contain: true, openCase: 'lvgl-pagekit' },
    { id: 'sc-rtsp', title: 'rtsp-from-scratch — 1280×720 Loopback Decode', tag: 'REAL FFPLAY FRAME', img: 'assets/rtsp-playback-720p.png', contain: true, openCase: 'rtsp-from-scratch' },
    { id: 'sc-evse', title: 'evse-ble-gateway — 10-Unit Contract Core', tag: 'ARCHITECTURE SVG', svgKey: 'evse-ble-gateway', openCase: 'evse-ble-gateway' },
    { id: 'sc-usbpm', title: 'usb-pm — Dual-Image .map & 3-Shunt Pipeline', tag: 'MEMORY LEDGER SVG', svgKey: 'usb-pm', openCase: 'usb-pm' },
    { id: 'sc-arm6', title: 'arm6-stack — Ordered 50→250 ms CAN-FD Guard', tag: 'ROBOTICS SVG', svgKey: 'arm6-stack', openCase: 'arm6-stack' },
    { id: 'sc-autosar', title: 'autosar-os-port — Host vs. NuttX Boundary', tag: 'COMPATIBILITY SVG', svgKey: 'autosar-os-port', openCase: 'autosar-os-port' },
    { id: 'sc-localally', title: 'LocalAlly — On-Device Bilingual Voice Copilot', tag: 'MAC APP PREVIEW', svgKey: 'localally', openApp: 'localally' },
    { id: 'sc-meadow', title: 'Sunlit Meadow — Light Mode Liquid Glass Backdrop', tag: '1600×900 ORIGINAL', img: 'assets/wallpaper-meadow.jpg', setWallpaper: 'meadow', setTheme: 'light' },
    { id: 'sc-botanical', title: 'Dark Botanical — Dark Mode Liquid Glass Backdrop', tag: '1600×900 ORIGINAL', img: 'assets/wallpaper-dark-botanical.jpg', setWallpaper: 'dark-botanical', setTheme: 'dark' },
    { id: 'sc-alpine', title: 'Alpine Dusk — Atmospheric Twilight Backdrop', tag: '1600×900 ORIGINAL', img: 'assets/wallpaper-alpine-dusk.jpg', setWallpaper: 'alpine-dusk' }
  ];

  const NOTIFICATIONS = [
    {
      id: 'notif-localally',
      kicker: 'LOCAL AI PRODUCT · 0 B UPLOADED',
      title: 'LocalAlly Early Access is Live',
      desc: '100% on-device real-time bilingual voice translation & lip-sync for Apple silicon Macs. Click to launch Studio Player.',
      openApp: 'localally'
    },
    {
      id: 'notif-ci',
      kicker: 'GITHUB ACTIONS · 9/9 PASSING',
      title: '6 Tier-1 + 3 Archive Repos Verified',
      desc: 'Inspect .map Flash/RAM ledgers, 435+ ASan/UBSan suites, and real LVGL & 720p RTSP framebuffers.',
      openApp: 'work'
    },
    {
      id: 'notif-avail',
      kicker: 'SHANGHAI CST · AVAILABLE 30+ HRS/WK',
      title: 'Open for Firmware & Video Systems R&D',
      desc: 'Upwork Rising Talent — click to compose a direct inquiry or copy evan.xuyi1@gmail.com.',
      openApp: 'contact'
    }
  ];

  const APPS = [
    { id: 'home', title: 'Home', w: 1140, h: 794, x: 244, y: 26 },
    { id: 'work', title: 'Work', w: 1084, h: 744, x: 266, y: 72 },
    { id: 'about', title: 'About', w: 1020, h: 728, x: 288, y: 84 },
    { id: 'stack', title: 'Stack', w: 980, h: 716, x: 310, y: 94 },
    { id: 'proof', title: 'CI Proof', w: 1020, h: 712, x: 284, y: 78 },
    { id: 'contact', title: 'Contact', w: 460, h: 526, x: 520, y: 126 },
    { id: 'showcase', title: 'Showcase', w: 1040, h: 716, x: 278, y: 72 },
    { id: 'localally', title: 'LocalAlly', w: 960, h: 716, x: 304, y: 80 },
    { id: 'archive', title: 'Archive', w: 1010, h: 716, x: 292, y: 86 }
  ];

  const APP_MAP = Object.fromEntries(APPS.map((a) => [a.id, a]));
  const PROJECT_MAP = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

  const TASKBAR_H = 48;
  const state = {
    theme: 'light',
    wallpaper: 'meadow',
    topZ: 30,
    activeId: 'home',
    cascadeStep: 0,
    motionPaused: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    windows: {},
    workTabs: [], // array of project IDs opened as tabs inside Work window
    activeWorkTab: 'index',
    dismissedNotifs: new Set()
  };

  /* ------------------------------------------------------------------------
     2. Toast & Helpers
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('os-toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-shown');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-shown'), 2400);
  }

  function isMobileViewport() {
    return window.innerWidth <= 768;
  }

  function projectVisualHtml(p, withMosaic) {
    const mosaicCanvas = withMosaic ? '<canvas class="mosaic-overlay" aria-hidden="true"></canvas>' : '';
    if (p.image) {
      return `<img src="${p.image.src}" alt="${p.image.alt}" loading="lazy" decoding="async">${mosaicCanvas}`;
    }
    return `${DIAGRAMS[p.id] || ''}${mosaicCanvas}`;
  }

  /* ------------------------------------------------------------------------
     3. Render Editorial Content (Home, Work Strips, Ledger, Archive, Proof, Start)
     ------------------------------------------------------------------------ */
  function renderHomeWorkGrid() {
    const grid = document.getElementById('home-work-grid');
    if (!grid) return;

    grid.innerHTML = PROJECTS.map((p) => {
      const fullClass = p.featuredFull ? ' ed-work-item--full' : '';
      const containClass = p.image ? ' ed-work-visual--contain' : '';
      const scopeClass = p.boundaryWarn ? 'ed-work-scope ed-work-scope--warn' : 'ed-work-scope';
      const actionAttr = p.isApp ? `data-open-app="localally"` : `data-open-case="${p.id}"`;
      const ciHtml = p.ciBadge
        ? `<a class="ed-work-ci" href="${p.ciUrl}" target="_blank" rel="noopener noreferrer" aria-label="${p.name} GitHub Actions CI"><img src="${p.ciBadge}" alt="${p.name} CI" height="18"></a>`
        : `<span class="hl-inline mono" style="font-size:10px;">APPLE SILICON · 0 B</span>`;

      return `
        <article class="ed-work-item${fullClass}" data-category="${p.category}" data-project="${p.id}">
          <button class="ed-work-visual${containClass}" type="button" ${actionAttr} aria-label="Open ${p.name} details">
            ${projectVisualHtml(p, true)}
          </button>
          <div class="ed-work-meta">
            <div class="ed-work-top">
              <button class="ed-work-title-btn" type="button" ${actionAttr}>
                <span class="sweep-hl">${p.name}</span>
              </button>
              ${ciHtml}
            </div>
            <div class="ed-work-specs">
              <span class="ed-spec-k">DOMAIN :</span><span class="ed-spec-v">${p.num} // ${p.categoryLabel} · ${p.license}</span>
              <span class="ed-spec-k">METRICS :</span><span class="ed-spec-v">${p.metricsLine}</span>
              <span class="ed-spec-k">SCOPE :</span><span class="ed-spec-v">${p.shortScope}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderHomeLedger() {
    const el = document.getElementById('home-ledger-table');
    if (!el) return;

    el.innerHTML = HOME_LEDGER.map((row) => {
      const btnAttr = row.openCase ? `data-open-case="${row.openCase}"` : `data-open-app="${row.openApp}"`;
      return `
        <div class="ledger-row">
          <span class="ledger-idx">[${row.idx}]</span>
          <div class="ledger-main">
            <div class="ledger-title">${row.title}</div>
            <div class="ledger-sub">${row.sub}</div>
          </div>
          <div class="ledger-meta">
            <div>TYPE : ${row.type}</div>
            <div>PROOF : ${row.stamp}</div>
          </div>
          <div class="ledger-actions">
            <button class="ed-btn ed-btn--solid ed-btn--sm" type="button" ${btnAttr}>${row.actionLabel}</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderWorkStrips() {
    const el = document.getElementById('work-strips-list');
    if (!el) return;

    el.innerHTML = PROJECTS.map((p) => {
      const actionAttr = p.isApp ? `data-open-app="localally"` : `data-open-case="${p.id}"`;
      const containClass = p.image ? ' work-strip-media--contain' : '';
      const kpiItems = p.kpis.map(([k, v]) => `<li><span class="ed-spec-k">${k}</span><strong>${v}</strong></li>`).join('');
      const ciHtml = p.ciBadge
        ? `<a href="${p.ciUrl}" target="_blank" rel="noopener noreferrer"><img src="${p.ciBadge}" alt="${p.name} CI" height="18"></a>`
        : `<span class="hl-inline mono" style="font-size:10px;">LIVE EARLY ACCESS</span>`;

      return `
        <article class="work-strip" data-category="${p.category}" data-project="${p.id}">
          <div class="work-strip-left">
            <div class="mono-kicker">PROJECT : ${p.num} // ${p.license}</div>
            <h3 class="work-strip-title">${p.name}</h3>
            <p class="work-index-lead" style="margin-bottom:14px;">${p.tagline}</p>
            <div class="work-strip-tags work-strip-tags--vertical">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div>
            <button class="ed-btn ed-btn--solid ed-btn--sm" type="button" ${actionAttr}>${p.isApp ? 'OPEN STUDIO' : 'VIEW PROJECT'}</button>
          </div>
          <div class="work-strip-right">
            <button class="work-strip-media${containClass}" type="button" ${actionAttr} aria-label="Open ${p.name} case study">
              ${projectVisualHtml(p, false)}
            </button>
            <div class="work-strip-right-meta">
              <span>${p.shortScope}</span>
              ${ciHtml}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderArchiveLedger() {
    const el = document.getElementById('archive-ledger-table');
    if (!el) return;

    el.innerHTML = ARCHIVE_REPOS.map((r) => `
      <div class="ledger-row">
        <span class="ledger-idx">[${r.num}]</span>
        <div class="ledger-main">
          <div class="ledger-title">
            <a href="${r.repoUrl}" target="_blank" rel="noopener noreferrer">${r.name}</a>
            <span class="license-tag${r.warn ? ' license-tag--warn' : ''}">${r.license}</span>
          </div>
          <div class="ledger-sub"><strong>${r.tagline}</strong> — ${r.summary}</div>
          <div class="ledger-sub"><strong>License &amp; Boundary:</strong> ${r.boundary}</div>
          <div class="ledger-inline-links">
            <a href="${r.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="${r.docsUrl}" target="_blank" rel="noopener noreferrer">${r.docsLabel} ↗</a>
            <a href="${r.noticeUrl}" target="_blank" rel="noopener noreferrer">NOTICE ↗</a>
          </div>
        </div>
        <div class="ledger-meta">
          <div>${r.meta[0]}</div>
          <div>${r.meta[1]}</div>
        </div>
        <div class="ledger-actions">
          <a href="${r.ciUrl}" target="_blank" rel="noopener noreferrer" aria-label="${r.name} CI workflow">
            <img src="${r.ciBadge}" alt="${r.name} CI" height="19">
          </a>
          <a class="ed-btn ed-btn--solid ed-btn--sm" href="${r.repoUrl}" target="_blank" rel="noopener noreferrer">OPEN REPO</a>
        </div>
      </div>
    `).join('');
  }

  function renderProofMatrix() {
    const el = document.getElementById('proof-ci-table');
    if (!el) return;

    const tier1 = PROJECTS.filter((p) => !p.isApp).map((p) => ({
      idx: p.num,
      name: p.name,
      tier: 'TIER-1',
      license: p.license,
      metrics: p.metricsLine,
      scope: p.scope,
      ciBadge: p.ciBadge,
      ciUrl: p.ciUrl,
      openCase: p.id
    }));

    const batch4 = ARCHIVE_REPOS.map((r, i) => ({
      idx: `0${i + 7}`,
      name: r.name,
      tier: 'ARCHIVE',
      license: r.license,
      metrics: `${r.meta[0]} · ${r.meta[1]}`,
      scope: r.boundary,
      ciBadge: r.ciBadge,
      ciUrl: r.ciUrl,
      openApp: 'archive'
    }));

    el.innerHTML = [...tier1, ...batch4].map((row) => {
      const btnAttr = row.openCase ? `data-open-case="${row.openCase}"` : `data-open-app="${row.openApp}"`;
      return `
        <div class="ledger-row">
          <span class="ledger-idx">[${row.idx}]</span>
          <div class="ledger-main">
            <div class="ledger-title">${row.name} <span class="license-tag">${row.license}</span></div>
            <div class="ledger-sub">${row.scope}</div>
          </div>
          <div class="ledger-meta">
            <div>TIER : ${row.tier}</div>
            <div>${row.metrics}</div>
          </div>
          <div class="ledger-actions">
            <a href="${row.ciUrl}" target="_blank" rel="noopener noreferrer"><img src="${row.ciBadge}" alt="${row.name} CI" height="19"></a>
            <button class="ed-btn ed-btn--solid ed-btn--sm" type="button" ${btnAttr}>INSPECT</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderStartAndMobileGrids() {
    const startGrid = document.getElementById('start-tiles-grid');
    const mobileGrid = document.getElementById('mobile-sheet-grid');

    const iconMap = {};
    document.querySelectorAll('.desktop-icon[data-open-app]').forEach((btn) => {
      const id = btn.getAttribute('data-open-app');
      const svg = btn.querySelector('.desktop-icon-svg');
      if (id && svg) iconMap[id] = svg.innerHTML;
    });

    if (startGrid) {
      startGrid.innerHTML = APPS.map((app) => `
        <button class="start-tile" type="button" data-start-app="${app.id}">
          <span class="start-tile-ico" aria-hidden="true">${iconMap[app.id] || ''}</span>
          <span class="start-tile-label">${app.title}</span>
        </button>
      `).join('');
    }

    if (mobileGrid) {
      mobileGrid.innerHTML = APPS.map((app) => `
        <button class="mobile-sheet-app" type="button" data-mobile-app="${app.id}">
          <span class="mobile-sheet-app-ico" aria-hidden="true">${iconMap[app.id] || ''}</span>
          <span>${app.title}</span>
        </button>
      `).join('');
    }
  }

  function renderStandupNodes() {
    const grid = document.getElementById('standup-grid');
    const noteBar = document.getElementById('standup-note-bar');
    if (!grid) return;

    grid.innerHTML = STANDUP_NODES.map((n, i) => `
      <button class="standup-tile${i === 0 ? ' is-selected' : ''}" type="button" data-node-idx="${i}">
        <span class="standup-pulse" aria-hidden="true">CI OK</span>
        <span class="standup-tile-code">${n.code}</span>
        <span class="standup-tile-name">${n.name}</span>
        <span class="standup-tile-foot"><span>${n.meta}</span><span>●</span></span>
      </button>
    `).join('');

    if (noteBar) noteBar.textContent = `${STANDUP_NODES[0].name}: ${STANDUP_NODES[0].note}`;

    grid.addEventListener('click', (e) => {
      const tile = e.target.closest('.standup-tile');
      if (!tile) return;
      const idx = Number(tile.getAttribute('data-node-idx'));
      grid.querySelectorAll('.standup-tile').forEach((t) => t.classList.toggle('is-selected', t === tile));
      if (noteBar && STANDUP_NODES[idx]) {
        noteBar.textContent = `${STANDUP_NODES[idx].name}: ${STANDUP_NODES[idx].note}`;
      }
    });

    const pingBtn = document.getElementById('standup-ping-btn');
    if (pingBtn) {
      pingBtn.addEventListener('click', () => {
        const tiles = Array.from(grid.querySelectorAll('.standup-tile'));
        tiles.forEach((t, idx) => {
          window.setTimeout(() => {
            t.classList.add('is-pinged');
            window.setTimeout(() => t.classList.remove('is-pinged'), 950);
          }, idx * 55);
        });
        showToast('All 9 GitHub Actions CI workflows green');
      });
    }

    const timerEl = document.getElementById('standup-timer');
    let sec = 0;
    if (timerEl) {
      window.setInterval(() => {
        sec += 1;
        const m = String(Math.floor(sec / 60)).padStart(2, '0');
        const s = String(sec % 60).padStart(2, '0');
        timerEl.textContent = `${m}:${s}`;
      }, 1000);
    }
  }

  /* ------------------------------------------------------------------------
     4. In-Window Tabbed Case Study System (Inside Work Window)
     ------------------------------------------------------------------------ */
  function renderWorkTabs() {
    const rail = document.getElementById('work-tabs-rail');
    if (!rail) return;

    const indexActive = state.activeWorkTab === 'index';
    let html = `
      <button class="win-tab${indexActive ? ' is-active' : ''}" type="button" role="tab" aria-selected="${indexActive}" data-work-tab="index" id="win-title-work">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1.5 4C1.5 3.17 2.17 2.5 3 2.5H6.2L7.7 4H13C13.83 4 14.5 4.67 14.5 5.5V12C14.5 12.83 13.83 13.5 13 13.5H3C2.17 13.5 1.5 12.83 1.5 12V4Z" fill="currentColor"/></svg>
        <span>Work</span>
      </button>
    `;

    state.workTabs.forEach((pid) => {
      const p = PROJECT_MAP[pid];
      if (!p) return;
      const isAct = state.activeWorkTab === pid;
      html += `
        <button class="win-tab${isAct ? ' is-active' : ''}" type="button" role="tab" aria-selected="${isAct}" data-work-tab="${pid}">
          <span>${p.name}</span>
          <span class="win-tab-close" role="button" tabindex="0" data-close-work-tab="${pid}" aria-label="Close ${p.name} tab">×</span>
        </button>
      `;
    });

    rail.innerHTML = html;
  }

  function showWorkTab(tabId) {
    state.activeWorkTab = tabId;
    renderWorkTabs();

    const indexPanel = document.getElementById('work-index-panel');
    const casePanel = document.getElementById('work-case-panel');
    const scrollBody = document.getElementById('work-scroll-body');
    if (!indexPanel || !casePanel) return;

    if (tabId === 'index') {
      indexPanel.hidden = false;
      casePanel.hidden = true;
    } else {
      const p = PROJECT_MAP[tabId];
      if (!p) {
        showWorkTab('index');
        return;
      }
      indexPanel.hidden = true;
      casePanel.hidden = false;

      const mediaHtml = p.image
        ? `<img src="${p.image.src}" alt="${p.image.alt}">`
        : (DIAGRAMS[p.id] || '');
      const figCaption = p.image ? p.image.caption : `FIG 01.0.1 — ${p.name.toUpperCase()} ARCHITECTURE & VERIFICATION BOUNDARY`;
      const factsHtml = p.facts.map((f) => `<li>${f}</li>`).join('');
      const kpiHtml = p.kpis.map(([k, v]) => `<li><span class="ed-spec-k">${k}</span><strong>${v}</strong></li>`).join('');

      casePanel.innerHTML = `
        <article class="case-study">
          <div class="case-header-grid">
            <div>
              <div class="mono-kicker">PROJECT : ${p.num} // ${p.categoryLabel}</div>
              <h2 class="case-title">${p.name}</h2>
              <p class="case-tagline">LICENSE : <mark class="hl-inline">${p.license}</mark> · ${p.tagline}</p>
              <p class="case-summary">${p.summary}</p>
              <div class="case-actions-row">
                <a class="ed-btn ed-btn--solid" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">VIEW ON GITHUB ↗</a>
                ${p.docsUrl ? `<a class="mono-inline-link" href="${p.docsUrl}" target="_blank" rel="noopener noreferrer">${p.docsLabel.toUpperCase()} ↗</a>` : ''}
                ${p.ciUrl ? `<a class="mono-inline-link" href="${p.ciUrl}" target="_blank" rel="noopener noreferrer">LIVE CI RUNS ↗</a>` : ''}
              </div>
            </div>
            <div class="case-toc">
              <div class="case-toc-row"><span class="ed-spec-k">YEAR :</span><span>${p.year}</span></div>
              <div class="case-toc-row">
                <span class="ed-spec-k">CONTENTS :</span>
                <div class="case-toc-list">
                  <div><mark class="hl-inline">01.1 ARCHITECTURE</mark></div>
                  <div><button class="case-toc-link" type="button" data-case-jump="case-sec-metrics">01.2 MEASURED METRICS</button></div>
                  <div><button class="case-toc-link" type="button" data-case-jump="case-sec-facts">01.3 VERIFIED FACTS</button></div>
                  <div><button class="case-toc-link" type="button" data-case-jump="case-sec-scope">01.4 SCOPE (HOST ≠ HIL)</button></div>
                </div>
              </div>
              <div class="case-toc-row" style="margin-top:14px;">
                <span class="ed-spec-k">TAGS :</span>
                <span>${p.tags.join(' ')}</span>
              </div>
            </div>
          </div>

          <div class="case-fig-label">${figCaption}</div>
          <div class="case-fig-frame">${mediaHtml}</div>

          <section class="case-section" id="case-sec-metrics">
            <div class="mono-kicker"><mark class="hl-inline">01.2 MEASURED METRICS</mark></div>
            <div>
              ${p.ciBadge ? `<div style="margin-bottom:14px;"><a href="${p.ciUrl}" target="_blank" rel="noopener noreferrer"><img src="${p.ciBadge}" alt="${p.name} CI" height="20"></a></div>` : ''}
              <ul class="strip-kpi-list">${kpiHtml}</ul>
            </div>
          </section>

          <section class="case-section" id="case-sec-facts">
            <div class="mono-kicker"><mark class="hl-inline">01.3 VERIFIED FACTS</mark></div>
            <ul class="case-facts-list">${factsHtml}</ul>
          </section>

          <section class="case-section" id="case-sec-scope">
            <div class="mono-kicker"><mark class="hl-inline">01.4 HONEST SCOPE (HOST ≠ HIL)</mark></div>
            <div class="case-scope-box">${p.scope}</div>
          </section>
        </article>
      `;
    }

    if (scrollBody) {
      scrollBody.scrollTop = 0;
      SmoothScroll.sync(scrollBody);
    }
  }

  function openCaseStudy(projectId) {
    if (!PROJECT_MAP[projectId]) return;
    if (PROJECT_MAP[projectId].isApp) {
      openWindow('localally');
      return;
    }
    if (!state.workTabs.includes(projectId)) {
      if (state.workTabs.length >= 4) state.workTabs.shift();
      state.workTabs.push(projectId);
    }
    openWindow('work');
    showWorkTab(projectId);
  }

  function closeWorkTab(projectId) {
    state.workTabs = state.workTabs.filter((id) => id !== projectId);
    if (state.activeWorkTab === projectId) {
      const next = state.workTabs.length > 0 ? state.workTabs[state.workTabs.length - 1] : 'index';
      showWorkTab(next);
    } else {
      renderWorkTabs();
    }
  }

  /* ------------------------------------------------------------------------
     5. Multi-Window Desktop OS Manager (translate3d drag + cascade + spring)
     ------------------------------------------------------------------------ */
  function clampBounds(x, y, w, h) {
    const vw = window.innerWidth;
    const vh = window.innerHeight - TASKBAR_H;
    const leftRail = vw >= 1060 ? 222 : vw > 768 ? 104 : 12;
    const minW = Math.min(380, vw - leftRail - 16);
    const maxW = Math.max(minW, vw - leftRail - 16);
    const minY = 10;
    const targetY = Math.max(minY, Math.min(y, Math.max(minY, vh - 370)));
    const maxH = Math.max(360, vh - targetY - 10);
    const cw = Math.min(Math.max(w, minW), maxW);
    const ch = Math.min(Math.max(h, 360), maxH);
    const minX = leftRail;
    const maxX = Math.max(minX, vw - cw - 16);
    const maxY = Math.max(minY, vh - ch - 10);
    return {
      x: Math.round(Math.min(Math.max(x, minX), maxX)),
      y: Math.round(Math.min(Math.max(targetY, minY), maxY)),
      w: Math.round(cw),
      h: Math.round(ch)
    };
  }

  function applyWindowRect(id) {
    const win = state.windows[id];
    if (!win || win.maximized || isMobileViewport()) return;
    win.el.style.width = `${win.w}px`;
    win.el.style.height = `${win.h}px`;
    win.el.style.transform = `translate3d(${win.x}px, ${win.y}px, 0)`;
  }

  function triggerWindowEnter(win) {
    win.el.classList.remove('is-minimizing', 'is-closing', 'is-entering');
    if (state.motionPaused) return;
    void win.el.offsetWidth;
    win.el.classList.add('is-entering');
    win.el.addEventListener('animationend', () => {
      win.el.classList.remove('is-entering');
    }, { once: true });
  }

  function initWindows() {
    APPS.forEach((def) => {
      const el = document.getElementById(`win-${def.id}`);
      if (!el) return;
      const c = clampBounds(def.x, def.y, def.w, def.h);
      const isHome = def.id === 'home';

      state.windows[def.id] = {
        id: def.id,
        title: def.title,
        el,
        open: isHome,
        minimized: false,
        maximized: false,
        userMoved: false,
        z: isHome ? state.topZ : 20,
        x: c.x,
        y: c.y,
        w: c.w,
        h: c.h,
        savedBounds: null
      };

      applyWindowRect(def.id, 1);
      if (isHome) {
        el.hidden = false;
        el.style.zIndex = String(state.topZ);
        el.classList.add('is-visible', 'is-active');
      } else {
        el.hidden = true;
        el.classList.remove('is-visible', 'is-active');
      }

      el.addEventListener('pointerdown', () => {
        if (state.windows[def.id].open && !state.windows[def.id].minimized) {
          focusWindow(def.id);
        }
      });

      setupWindowDragging(def.id);
    });

    renderTaskbar();
    syncUIStates();
  }

  function focusWindow(id) {
    const win = state.windows[id];
    if (!win || !win.open) return;

    if (isMobileViewport()) {
      Object.values(state.windows).forEach((w) => {
        if (w.id !== id && w.open) {
          w.el.hidden = true;
          w.el.classList.remove('is-visible', 'is-active');
        }
      });
    }

    if (win.minimized || win.el.hidden) {
      win.minimized = false;
      win.el.hidden = false;
      applyWindowRect(id);
      triggerWindowEnter(win);
    } else {
      win.el.classList.remove('is-minimizing', 'is-closing');
    }

    state.topZ += 1;
    win.z = state.topZ;
    win.el.style.zIndex = String(win.z);
    state.activeId = id;

    Object.values(state.windows).forEach((w) => {
      w.el.classList.toggle('is-active', w.id === id);
    });

    renderTaskbar();
    syncUIStates();
    CanvasEngine.notifyLayoutChange();
    if (id === 'showcase') Carousel3D.layout();
    if (id === 'localally') StudioPlayer.resize();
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
        const def = APP_MAP[id];
        const vw = window.innerWidth;
        const vh = window.innerHeight - TASKBAR_H;
        const openSecondary = Object.values(state.windows).filter((w) => w.open && !w.minimized && w.id !== 'home' && w.id !== id).length;
        const step = id === 'home' ? 0 : Math.min(openSecondary + 1, 4);
        const leftRail = vw >= 1060 ? 228 : 108;
        const baseX = win.userMoved ? win.x : (id === 'contact' ? Math.max(leftRail + 40, Math.round((vw - def.w) * 0.56)) : leftRail + step * 26);
        const baseY = win.userMoved ? win.y : (id === 'contact' ? Math.min(126, vh - def.h - 20) : 24 + step * 46);
        const maxAvailW = Math.max(380, vw - baseX - 20);
        const maxAvailH = Math.max(360, vh - baseY - 16);
        const baseW = win.userMoved ? win.w : Math.min(def.w - step * 18, maxAvailW);
        const baseH = win.userMoved ? win.h : Math.min(def.h - step * 12, maxAvailH);
        const c = clampBounds(baseX, baseY, baseW, baseH);
        win.x = c.x;
        win.y = c.y;
        win.w = c.w;
        win.h = c.h;
      }
      win.el.hidden = false;
      win.el.classList.add('is-visible');
      applyWindowRect(id);
      triggerWindowEnter(win);

      // Reset scroll position to top cleanly on fresh open (prevents clipped headers e.g. Stack)
      const body = win.el.querySelector('.os-window-body');
      if (body) {
        body.scrollTop = 0;
        SmoothScroll.sync(body);
      }
    }

    focusWindow(id);
  }

  function focusTopRemaining() {
    let best = null;
    Object.values(state.windows).forEach((w) => {
      if (w.open && !w.minimized && (!best || w.z > best.z)) best = w;
    });
    if (best) {
      focusWindow(best.id);
    } else {
      state.activeId = null;
      Object.values(state.windows).forEach((w) => w.el.classList.remove('is-active'));
      renderTaskbar();
      syncUIStates();
    }
  }

  function minimizeWindow(id) {
    const win = state.windows[id];
    if (!win || !win.open || win.minimized) return;

    win.minimized = true;
    win.el.classList.remove('is-active', 'is-entering');
    win.el.classList.add('is-minimizing');

    window.setTimeout(() => {
      if (win.minimized) {
        win.el.hidden = true;
        win.el.classList.remove('is-minimizing');
      }
    }, state.motionPaused ? 0 : 320);

    if (state.activeId === id) focusTopRemaining();
    else {
      renderTaskbar();
      syncUIStates();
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
        const c = clampBounds(win.savedBounds.x, win.savedBounds.y, win.savedBounds.w, win.savedBounds.h);
        win.x = c.x;
        win.y = c.y;
        win.w = c.w;
        win.h = c.h;
      }
      applyWindowRect(id, 1);
      if (maxBtn) maxBtn.setAttribute('aria-label', `Maximize ${win.title}`);
    }

    focusWindow(id);
    window.setTimeout(() => {
      CanvasEngine.notifyLayoutChange();
      if (id === 'showcase') Carousel3D.layout();
    }, 100);
  }

  function closeWindow(id) {
    const win = state.windows[id];
    if (!win || !win.open) return;

    if (isMobileViewport() && id !== 'home') {
      openWindow('home');
      return;
    }

    win.open = false;
    win.minimized = false;
    win.maximized = false;
    win.el.classList.remove('is-active', 'is-maximized', 'is-minimizing', 'is-entering');
    win.el.classList.add('is-closing');

    window.setTimeout(() => {
      if (!win.open) {
        win.el.hidden = true;
        win.el.classList.remove('is-closing');
      }
    }, state.motionPaused ? 0 : 230);

    if (state.activeId === id) focusTopRemaining();
    else {
      renderTaskbar();
      syncUIStates();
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
    let targetX = win.x;
    let targetY = win.y;
    let dragRaf = null;
    let dragLastTs = 0;

    function runDragSettle(now) {
      if (!dragLastTs) dragLastTs = now;
      const dt = Math.min(0.05, Math.max(0.004, (now - dragLastTs) / 1000));
      dragLastTs = now;
      // Fast velvet viscosity follow (tau = 22ms) — responsive yet fluidly damped
      const alpha = state.motionPaused ? 1 : (1 - Math.exp(-dt / 0.022));
      win.x += (targetX - win.x) * alpha;
      win.y += (targetY - win.y) * alpha;

      const done = !dragging && Math.abs(targetX - win.x) < 0.35 && Math.abs(targetY - win.y) < 0.35;
      if (done) {
        win.x = Math.round(targetX);
        win.y = Math.round(targetY);
        win.el.style.transform = `translate3d(${win.x}px, ${win.y}px, 0)`;
        win.el.classList.remove('is-dragging');
        dragRaf = null;
        dragLastTs = 0;
        return;
      }

      win.el.style.transform = `translate3d(${win.x.toFixed(1)}px, ${win.y.toFixed(1)}px, 0)`;
      dragRaf = requestAnimationFrame(runDragSettle);
    }

    handle.addEventListener('dblclick', (e) => {
      if (e.target.closest('.win-ctrl-btn') || e.target.closest('.win-tab')) return;
      toggleMaximizeWindow(id);
    });

    handle.addEventListener('pointerdown', (e) => {
      if (isMobileViewport() || e.button !== 0) return;
      if (e.target.closest('.win-ctrl-btn') || e.target.closest('.win-tab')) return;

      focusWindow(id);

      if (win.maximized) {
        const prevW = win.savedBounds ? win.savedBounds.w : APP_MAP[id].w;
        const prevH = win.savedBounds ? win.savedBounds.h : APP_MAP[id].h;
        win.maximized = false;
        win.el.classList.remove('is-maximized');
        win.w = Math.min(prevW, window.innerWidth - 32);
        win.h = Math.min(prevH, window.innerHeight - TASKBAR_H - 24);
        win.x = Math.round(e.clientX - win.w * 0.5);
        win.y = Math.max(8, Math.round(e.clientY - 18));
        applyWindowRect(id);
      }

      dragging = true;
      win.userMoved = true;
      pointerId = e.pointerId;
      targetX = win.x;
      targetY = win.y;
      offsetX = e.clientX - win.x;
      offsetY = e.clientY - win.y;
      win.el.classList.add('is-dragging');
      try { handle.setPointerCapture(pointerId); } catch (_) { /* noop */ }
      e.preventDefault();
    });

    handle.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight - TASKBAR_H;
      const rawX = e.clientX - offsetX;
      const rawY = e.clientY - offsetY;

      // Always keep right-side window controls (-, max, close) reachable inside viewport
      const minX = Math.min(12, 240 - win.w);
      const maxX = Math.max(minX, vw - win.w - 6);
      targetX = Math.round(Math.min(Math.max(rawX, minX), maxX));
      targetY = Math.round(Math.min(Math.max(rawY, 6), vh - 46));

      if (state.motionPaused) {
        win.x = targetX;
        win.y = targetY;
        win.el.style.transform = `translate3d(${win.x}px, ${win.y}px, 0)`;
      } else if (dragRaf === null) {
        dragLastTs = 0;
        dragRaf = requestAnimationFrame(runDragSettle);
      }
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      if (pointerId !== null) {
        try { handle.releasePointerCapture(pointerId); } catch (_) { /* noop */ }
        pointerId = null;
      }
      if (state.motionPaused || dragRaf === null) {
        win.x = Math.round(targetX);
        win.y = Math.round(targetY);
        win.el.style.transform = `translate3d(${win.x}px, ${win.y}px, 0)`;
        win.el.classList.remove('is-dragging');
      }
    }

    handle.addEventListener('pointerup', endDrag);
    handle.addEventListener('pointercancel', endDrag);
  }

  function tileOpenWindows() {
    if (isMobileViewport()) return;
    if (Object.values(state.windows).filter((w) => w.open).length === 0) {
      openWindow('home');
      openWindow('work');
    }
    const list = Object.values(state.windows).filter((w) => w.open);
    const leftMargin = 220;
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
      w.el.classList.remove('is-maximized', 'is-minimizing', 'is-closing');
      w.el.classList.add('is-visible');
      w.x = leftMargin + col * (cellW + gap);
      w.y = topMargin + row * (cellH + gap);
      w.w = cellW;
      w.h = cellH;
      applyWindowRect(w.id, 1);
    });

    renderTaskbar();
    syncUIStates();
    CanvasEngine.notifyLayoutChange();
    showToast(`Tiled ${list.length} window${list.length > 1 ? 's' : ''}`);
  }

  function resetLayout() {
    state.cascadeStep = 0;
    APPS.forEach((def) => {
      const w = state.windows[def.id];
      const c = clampBounds(def.x, def.y, def.w, def.h);
      w.x = c.x;
      w.y = c.y;
      w.w = c.w;
      w.h = c.h;
      w.maximized = false;
      w.minimized = false;
      w.userMoved = false;
      w.savedBounds = null;
      w.el.classList.remove('is-maximized', 'is-minimizing', 'is-closing');

      if (def.id === 'home') {
        w.open = true;
        w.el.hidden = false;
        applyWindowRect(def.id, 1);
        w.el.classList.add('is-visible');
        const body = document.getElementById('home-scroll-body');
        if (body) {
          body.scrollTop = 0;
          SmoothScroll.sync(body);
        }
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
     6. Taskbar & Active State Synchronization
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
      if (w.minimized) btn.classList.add('is-minimized');
      else if (state.activeId === w.id) btn.classList.add('is-active');

      btn.setAttribute('data-taskbar-win', w.id);
      btn.setAttribute('aria-label', w.minimized ? `Restore ${w.title}` : `Focus or minimize ${w.title}`);
      btn.innerHTML = `<svg class="taskbar-tab-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1.5 4C1.5 3.17 2.17 2.5 3 2.5H6.2L7.7 4H13C13.83 4 14.5 4.67 14.5 5.5V12C14.5 12.83 13.83 13.5 13 13.5H3C2.17 13.5 1.5 12.83 1.5 12V4Z" fill="currentColor"/></svg><span>${w.title}</span>`;

      btn.addEventListener('click', () => {
        if (w.minimized) focusWindow(w.id);
        else if (state.activeId === w.id) minimizeWindow(w.id);
        else focusWindow(w.id);
      });

      taskbarContainer.appendChild(btn);
    });
  }

  function syncUIStates() {
    document.querySelectorAll('.desktop-icon[data-open-app]').forEach((btn) => {
      const id = btn.getAttribute('data-open-app');
      const w = state.windows[id];
      if (!w) return;
      btn.classList.toggle('is-open', w.open);
      btn.classList.toggle('is-active', w.open && !w.minimized && state.activeId === id);
    });

    const mobView = document.getElementById('mobile-active-view');
    if (mobView && state.activeId && APP_MAP[state.activeId]) {
      mobView.textContent = APP_MAP[state.activeId].title.toUpperCase();
    }
  }

  /* ------------------------------------------------------------------------
     7. Theme & Wallpaper Engine + Diagonal Dither-Block Wipe
     ------------------------------------------------------------------------ */
  const ditherCanvas = document.getElementById('dither-wipe-canvas');

  function runDitherWipe(nextTheme) {
    if (!ditherCanvas || state.motionPaused) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ditherCanvas.width = w;
    ditherCanvas.height = h;
    const ctx = ditherCanvas.getContext('2d');
    if (!ctx) return;

    const block = 26;
    const cols = Math.ceil(w / block);
    const rows = Math.ceil(h / block);
    const color = nextTheme === 'dark' ? '#090910' : nextTheme === 'blueprint' ? '#1B28B8' : '#FFFFFF';
    const accent = nextTheme === 'dark' ? '#5236E8' : '#D1FA17';

    ditherCanvas.classList.add('is-active');
    const start = performance.now();
    const duration = 340;

    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      ctx.clearRect(0, 0, w, h);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const diag = (c / cols + r / rows) * 0.5;
          const wave = p * 1.45 - diag;
          if (wave > 0 && wave < 0.42) {
            ctx.fillStyle = wave < 0.14 ? accent : color;
            ctx.fillRect(c * block, r * block, block - 1, block - 1);
          }
        }
      }

      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        ditherCanvas.classList.remove('is-active');
      }
    }

    requestAnimationFrame(tick);
  }

  function setWallpaper(wpId, announce) {
    const valid = ['meadow', 'dark-botanical', 'coast', 'alpine-dusk'].includes(wpId) ? wpId : 'meadow';
    state.wallpaper = valid;
    document.documentElement.setAttribute('data-wallpaper', valid);

    ['meadow', 'dark-botanical', 'coast', 'alpine-dusk'].forEach((id) => {
      const img = document.getElementById(`wp-${id}`);
      if (img) img.classList.toggle('is-active', id === valid);
    });

    document.querySelectorAll('[data-set-wallpaper]').forEach((btn) => {
      const act = btn.getAttribute('data-set-wallpaper') === valid;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-pressed', act ? 'true' : 'false');
    });

    try { window.localStorage.setItem('ey-v2-wallpaper', valid); } catch (_) { /* noop */ }
    if (announce) {
      const names = {
        'meadow': 'Sunlit Meadow',
        'dark-botanical': 'Dark Botanical',
        'coast': 'Coastal Cliffs',
        'alpine-dusk': 'Alpine Dusk'
      };
      showToast(`Wallpaper: ${names[valid]}`);
    }
  }

  function setTheme(themeId, opts = {}) {
    const valid = ['light', 'dark', 'blueprint'].includes(themeId) ? themeId : 'light';
    const changed = valid !== state.theme;
    if (changed && !opts.silent) runDitherWipe(valid);

    state.theme = valid;
    document.documentElement.setAttribute('data-theme', valid);

    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      const act = btn.getAttribute('data-set-theme') === valid;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-pressed', act ? 'true' : 'false');
    });

    if (opts.autoWallpaper !== false) {
      if (valid === 'dark' && (state.wallpaper === 'meadow' || state.wallpaper === 'coast')) {
        setWallpaper('dark-botanical', false);
      } else if (valid === 'light' && state.wallpaper === 'dark-botanical') {
        setWallpaper('meadow', false);
      }
    }

    try { window.localStorage.setItem('ey-v2-theme', valid); } catch (_) { /* noop */ }
    CanvasEngine.notifyLayoutChange();

    if (!opts.silent) {
      const labels = { light: 'Light Glass Mode', dark: 'Dark Obsidian Mode', blueprint: 'Cobalt Blueprint Grid' };
      showToast(labels[valid]);
    }
  }

  /* ------------------------------------------------------------------------
     8. Notification Center (Staggered Liquid Glass Cards)
     ------------------------------------------------------------------------ */
  const notifCenter = document.getElementById('notif-center');
  const notifStack = document.getElementById('notif-stack');
  const notifBtn = document.getElementById('notif-btn');
  const notifDot = document.getElementById('notif-dot');
  const notifRestoreBtn = document.getElementById('notif-restore-btn');

  function renderNotifications() {
    if (!notifStack) return;
    const active = NOTIFICATIONS.filter((n) => !state.dismissedNotifs.has(n.id));
    if (notifDot) notifDot.hidden = active.length === 0;
    if (notifRestoreBtn) notifRestoreBtn.hidden = active.length === NOTIFICATIONS.length;

    if (active.length === 0) {
      notifStack.innerHTML = `<div class="notif-card" style="--idx:0; cursor:default;"><div class="notif-kicker">ALL CLEAR</div><div class="notif-desc">No unread notifications. Click Restore above to bring them back.</div></div>`;
      return;
    }

    notifStack.innerHTML = active.map((n, idx) => `
      <div class="notif-card" style="--idx:${idx}" role="button" tabindex="0" data-notif-open="${n.openApp}" data-notif-id="${n.id}">
        <span class="notif-kicker">${n.kicker}</span>
        <span class="notif-title">${n.title}</span>
        <span class="notif-desc">${n.desc}</span>
        <button class="notif-dismiss" type="button" data-notif-dismiss="${n.id}" aria-label="Dismiss notification">×</button>
      </div>
    `).join('');
  }

  function setNotifCenterOpen(open) {
    if (!notifCenter || !notifBtn) return;
    notifBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      showWithViscosity(notifCenter);
      renderNotifications();
    } else {
      hideWithViscosity(notifCenter);
    }
  }

  /* ------------------------------------------------------------------------
     9. Spotlight Search (Live Instant Filtering across Repos, Windows & Themes)
     ------------------------------------------------------------------------ */
  const spotlightOverlay = document.getElementById('spotlight-overlay');
  const spotlightInput = document.getElementById('spotlight-input');
  const spotlightResults = document.getElementById('spotlight-results');
  let spotlightMatches = [];
  let spotlightIdx = 0;

  const SPOTLIGHT_CORPUS = [
    ...PROJECTS.map((p) => ({
      title: p.name,
      sub: `${p.tagline} · ${p.metricsLine}`,
      kind: p.isApp ? 'Product' : 'Case Study',
      search: `${p.name} ${p.tagline} ${p.summary} ${p.tags.join(' ')} ${p.license}`.toLowerCase(),
      run: () => (p.isApp ? openWindow('localally') : openCaseStudy(p.id))
    })),
    ...ARCHIVE_REPOS.map((r) => ({
      title: r.name,
      sub: `${r.tagline} (${r.license})`,
      kind: 'Archive',
      search: `${r.name} ${r.tagline} ${r.license} ${r.summary}`.toLowerCase(),
      run: () => openWindow('archive')
    })),
    ...APPS.map((a) => ({
      title: `${a.title} Window`,
      sub: `Open ${a.title} application`,
      kind: 'App',
      search: `${a.title} ${a.id} window app`.toLowerCase(),
      run: () => openWindow(a.id)
    })),
    { title: 'Theme: Light Liquid Glass', sub: 'Switch to crisp white editorial interior & sunlit meadow', kind: 'Theme', search: 'light theme meadow day white', run: () => setTheme('light') },
    { title: 'Theme: Dark Obsidian Glass', sub: 'Switch to #000000 interior, #5236E8 violet & dark botanical', kind: 'Theme', search: 'dark theme obsidian night violet botanical', run: () => setTheme('dark') },
    { title: 'Theme: Cobalt Blueprint Grid', sub: 'Switch to architectural blueprint grid mode', kind: 'Theme', search: 'blueprint grid cobalt blue theme', run: () => setTheme('blueprint') },
    { title: 'Wallpaper: Coastal Cliffs', sub: 'Switch desktop backdrop to sunlit coast', kind: 'Wallpaper', search: 'wallpaper coast ocean cliffs', run: () => { setTheme('light', { autoWallpaper: false }); setWallpaper('coast', true); } },
    { title: 'Wallpaper: Alpine Dusk', sub: 'Switch desktop backdrop to twilight alpine ridge', kind: 'Wallpaper', search: 'wallpaper alpine dusk mountain twilight', run: () => setWallpaper('alpine-dusk', true) }
  ];

  function renderSpotlightResults(query) {
    if (!spotlightResults) return;
    const q = (query || '').trim().toLowerCase();
    spotlightMatches = q
      ? SPOTLIGHT_CORPUS.filter((item) => item.search.includes(q)).slice(0, 8)
      : SPOTLIGHT_CORPUS.slice(0, 7);
    spotlightIdx = 0;

    if (spotlightMatches.length === 0) {
      spotlightResults.innerHTML = `<div class="spotlight-item" style="pointer-events:none; opacity:0.65;">No matches for "${q}"</div>`;
      return;
    }

    spotlightResults.innerHTML = spotlightMatches.map((m, i) => `
      <button class="spotlight-item${i === 0 ? ' is-selected' : ''}" type="button" role="option" data-spot-idx="${i}">
        <span class="spotlight-item-main">
          <span class="spotlight-item-title">${m.title}</span>
          <span class="spotlight-item-sub">${m.sub}</span>
        </span>
        <span class="spotlight-item-kind">${m.kind}</span>
      </button>
    `).join('');
  }

  function setSpotlightOpen(open) {
    if (!spotlightOverlay || !spotlightInput) return;
    spotlightOverlay.hidden = !open;
    if (open) {
      closeAllPopovers();
      spotlightInput.value = '';
      renderSpotlightResults('');
      requestAnimationFrame(() => spotlightInput.focus());
    }
  }

  /* ------------------------------------------------------------------------
     10. Lenis-Style Smooth Inertial Wheel Scrolling (τ = 160ms Exponential Lerp)
     ------------------------------------------------------------------------ */
  const SmoothScroll = (() => {
    const controllers = new Map();

    function attach(el) {
      if (!el || controllers.has(el)) return;
      const ctrl = {
        el,
        target: el.scrollTop,
        current: el.scrollTop,
        running: false,
        lastTs: 0
      };
      controllers.set(el, ctrl);

      el.addEventListener('wheel', (e) => {
        if (state.motionPaused || isMobileViewport()) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        const maxScroll = el.scrollHeight - el.clientHeight;
        if (maxScroll <= 0) return;

        e.preventDefault();
        if (!ctrl.running) {
          ctrl.current = el.scrollTop;
          ctrl.target = el.scrollTop;
        }
        const mult = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? el.clientHeight : 1;
        ctrl.target = Math.max(0, Math.min(maxScroll, ctrl.target + e.deltaY * mult));
        startLoop(ctrl);
      }, { passive: false });

      // Keep synced if user drags scrollbar thumb or uses keyboard PageUp/Down
      el.addEventListener('scroll', () => {
        if (!ctrl.running) {
          ctrl.target = el.scrollTop;
          ctrl.current = el.scrollTop;
        }
        if (el.id === 'home-scroll-body') MosaicReveal.update();
      }, { passive: true });
    }

    function startLoop(ctrl) {
      if (ctrl.running) return;
      ctrl.running = true;
      ctrl.lastTs = performance.now();

      function step(now) {
        const dt = Math.min(0.05, Math.max(0.004, (now - ctrl.lastTs) / 1000));
        ctrl.lastTs = now;
        const alpha = 1 - Math.exp(-dt / 0.18);
        ctrl.current += (ctrl.target - ctrl.current) * alpha;

        if (Math.abs(ctrl.target - ctrl.current) < 0.35) {
          ctrl.current = ctrl.target;
          ctrl.el.scrollTop = ctrl.current;
          ctrl.running = false;
          if (ctrl.el.id === 'home-scroll-body') MosaicReveal.update();
          return;
        }

        ctrl.el.scrollTop = ctrl.current;
        if (ctrl.el.id === 'home-scroll-body') MosaicReveal.update();
        requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    }

    function scrollTo(el, targetY) {
      if (!el) return;
      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      const clamped = Math.max(0, Math.min(maxScroll, targetY));
      const ctrl = controllers.get(el);
      if (!ctrl || state.motionPaused || isMobileViewport()) {
        el.scrollTop = clamped;
        if (ctrl) {
          ctrl.target = clamped;
          ctrl.current = clamped;
          ctrl.running = false;
        }
        return;
      }
      ctrl.current = el.scrollTop;
      ctrl.target = clamped;
      startLoop(ctrl);
    }

    function sync(el) {
      const ctrl = controllers.get(el);
      if (!ctrl) return;
      ctrl.target = el.scrollTop;
      ctrl.current = el.scrollTop;
      ctrl.running = false;
    }

    function init() {
      document.querySelectorAll('[data-smooth-scroll]').forEach(attach);
    }

    return { init, sync, scrollTo };
  })();

  /* ------------------------------------------------------------------------
     11. Scroll-Linked Pixel-Mosaic-to-Sharp Reveal (Home Work Visuals)
     ------------------------------------------------------------------------ */
  const MosaicReveal = (() => {
    const entries = [];
    const steps = [12, 20, 36, 64, Infinity];

    function buildSourceCanvas(visualBtn, cb) {
      const img = visualBtn.querySelector('img');
      const svg = visualBtn.querySelector('svg');

      if (img) {
        const finishImg = () => cb(img);
        if (img.complete && img.naturalWidth > 0) finishImg();
        else img.addEventListener('load', finishImg, { once: true });
      } else if (svg) {
        const xml = new XMLSerializer().serializeToString(svg);
        const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const temp = new Image();
        temp.onload = () => {
          cb(temp);
          URL.revokeObjectURL(url);
        };
        temp.src = url;
      }
    }

    function drawQuantized(canvas, src, cols) {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rows = Math.max(6, Math.round(cols * (h / w)));
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const octx = off.getContext('2d');
      octx.drawImage(src, 0, 0, cols, rows);

      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(off, 0, 0, cols, rows, 0, 0, w, h);
    }

    function init() {
      if (state.motionPaused) {
        document.querySelectorAll('.mosaic-overlay').forEach((c) => c.classList.add('is-crisp'));
        return;
      }

      document.querySelectorAll('#home-work-grid .ed-work-visual').forEach((btn) => {
        const canvas = btn.querySelector('.mosaic-overlay');
        if (!canvas) return;
        const entry = { btn, canvas, src: null, locked: false, lastStage: -1 };
        entries.push(entry);
        buildSourceCanvas(btn, (src) => {
          entry.src = src;
          update();
        });
      });
    }

    function update() {
      const container = document.getElementById('home-scroll-body');
      if (!container) return;
      const cRect = container.getBoundingClientRect();

      entries.forEach((entry) => {
        if (entry.locked || !entry.src) return;
        if (state.motionPaused) {
          entry.locked = true;
          entry.canvas.classList.add('is-crisp');
          return;
        }
        const rect = entry.btn.getBoundingClientRect();
        if (rect.height < 10) return;

        const visiblePx = Math.min(rect.bottom, cRect.bottom) - Math.max(rect.top, cRect.top);
        const ratio = Math.max(0, Math.min(1, visiblePx / rect.height));

        let stageIdx = 0;
        if (ratio >= 0.46) stageIdx = 4;
        else if (ratio >= 0.34) stageIdx = 3;
        else if (ratio >= 0.22) stageIdx = 2;
        else if (ratio >= 0.10) stageIdx = 1;

        if (stageIdx === entry.lastStage) return;
        entry.lastStage = stageIdx;

        if (stageIdx === 4) {
          entry.locked = true;
          entry.canvas.classList.add('is-crisp');
        } else {
          drawQuantized(entry.canvas, entry.src, steps[stageIdx]);
        }
      });
    }

    return { init, update };
  })();

  /* ------------------------------------------------------------------------
     12. Telemetry Character-Decryption Scramble Animation
     ------------------------------------------------------------------------ */
  function runTelemetryScramble() {
    if (state.motionPaused) return;
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/:#[]*';
    const els = Array.from(document.querySelectorAll('[data-scramble]'));
    const start = performance.now();
    const duration = 520;

    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      els.forEach((el) => {
        const target = el.getAttribute('data-scramble') || '';
        const lockedCount = Math.floor(p * target.length);
        let out = '';
        for (let i = 0; i < target.length; i++) {
          if (i < lockedCount || target[i] === ' ') {
            out += target[i];
          } else {
            out += glyphs[(Math.floor(now / 33) + i * 7) % glyphs.length];
          }
        }
        el.textContent = out;
      });
      if (p < 1) requestAnimationFrame(tick);
      else els.forEach((el) => { el.textContent = el.getAttribute('data-scramble') || ''; });
    }

    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     13. True 3D Cylindrical Ring Carousel Physics Engine (Showcase Window)
     ------------------------------------------------------------------------ */
  const Carousel3D = (() => {
    const stage = document.getElementById('carousel-stage');
    const ring = document.getElementById('carousel-ring');
    const grid = document.getElementById('showcase-grid');
    const carouselView = document.getElementById('showcase-carousel-view');
    const gridView = document.getElementById('showcase-grid-view');
    const idxLabel = document.getElementById('carousel-active-index');
    const titleLabel = document.getElementById('carousel-active-title');
    const openCaseBtn = document.getElementById('carousel-open-case');

    const N = SHOWCASE_ITEMS.length;
    const stepDeg = 360 / N;
    let angle = 0;
    let vel = 0;
    let dragging = false;
    let dragStartX = 0;
    let dragLastX = 0;
    let dragMoved = false;
    let activeIdx = 0;
    let wraps = [];
    let rafId = null;

    function itemMediaHtml(item) {
      if (item.img) return `<img src="${item.img}" alt="${item.title}" loading="lazy">`;
      return DIAGRAMS[item.svgKey] || '';
    }

    function triggerItemAction(item) {
      if (item.openCase) openCaseStudy(item.openCase);
      else if (item.openApp) openWindow(item.openApp);
      else if (item.setWallpaper) {
        if (item.setTheme) setTheme(item.setTheme, { autoWallpaper: false });
        setWallpaper(item.setWallpaper, true);
      }
    }

    function init() {
      if (!ring || !grid) return;

      ring.innerHTML = SHOWCASE_ITEMS.map((item, i) => `
        <div class="carousel-card-wrap" data-ring-idx="${i}">
          <div class="carousel-card" role="button" tabindex="0" aria-label="${item.title}">
            <div class="carousel-card-media${item.contain ? ' carousel-card-media--contain' : ''}">
              ${itemMediaHtml(item)}
            </div>
            <div class="carousel-card-badge">${item.tag}</div>
          </div>
          <div class="carousel-reflection" aria-hidden="true">${itemMediaHtml(item)}</div>
        </div>
      `).join('');

      wraps = Array.from(ring.querySelectorAll('.carousel-card-wrap'));

      wraps.forEach((wrap, i) => {
        const card = wrap.querySelector('.carousel-card');
        card.addEventListener('click', () => {
          if (dragMoved) return;
          if (i === activeIdx) {
            triggerItemAction(SHOWCASE_ITEMS[i]);
          } else {
            spinToIndex(i);
          }
        });
      });

      grid.innerHTML = SHOWCASE_ITEMS.map((item, i) => `
        <button class="showcase-grid-card" type="button" data-grid-item="${i}">
          <div class="showcase-grid-thumb">${itemMediaHtml(item)}</div>
          <span>${String(i + 1).padStart(2, '0')} // ${item.title}</span>
        </button>
      `).join('');

      grid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-grid-item]');
        if (!btn) return;
        const idx = Number(btn.getAttribute('data-grid-item'));
        if (SHOWCASE_ITEMS[idx]) triggerItemAction(SHOWCASE_ITEMS[idx]);
      });

      if (openCaseBtn) {
        openCaseBtn.addEventListener('click', () => triggerItemAction(SHOWCASE_ITEMS[activeIdx]));
      }

      document.getElementById('carousel-prev')?.addEventListener('click', () => {
        vel += 5.4;
        ensureLoop();
      });
      document.getElementById('carousel-next')?.addEventListener('click', () => {
        vel -= 5.4;
        ensureLoop();
      });

      document.querySelectorAll('[data-gallery-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const mode = btn.getAttribute('data-gallery-mode');
          document.querySelectorAll('[data-gallery-mode]').forEach((b) => {
            const act = b === btn;
            b.classList.toggle('is-active', act);
            b.setAttribute('aria-selected', act ? 'true' : 'false');
          });
          if (carouselView) carouselView.hidden = mode !== 'carousel';
          if (gridView) gridView.hidden = mode !== 'grid';
          if (mode === 'carousel') layout();
        });
      });

      if (stage) {
        stage.addEventListener('pointerdown', (e) => {
          dragging = true;
          dragMoved = false;
          dragStartX = e.clientX;
          dragLastX = e.clientX;
          vel = 0;
          stage.classList.add('is-dragging');
          try { stage.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
        });

        stage.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          const dx = e.clientX - dragLastX;
          dragLastX = e.clientX;
          if (Math.abs(e.clientX - dragStartX) > 6) dragMoved = true;
          angle += dx * 0.28;
          vel = dx * 0.16;
          layout();
        });

        const end = (e) => {
          if (!dragging) return;
          dragging = false;
          stage.classList.remove('is-dragging');
          try { stage.releasePointerCapture(e.pointerId); } catch (_) { /* noop */ }
          ensureLoop();
        };
        stage.addEventListener('pointerup', end);
        stage.addEventListener('pointercancel', end);

        stage.addEventListener('wheel', (e) => {
          e.preventDefault();
          vel -= (e.deltaY + e.deltaX) * 0.025;
          ensureLoop();
        }, { passive: false });

        stage.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowLeft') { vel += 5.4; ensureLoop(); }
          else if (e.key === 'ArrowRight') { vel -= 5.4; ensureLoop(); }
        });
      }

      layout();
    }

    function spinToIndex(targetIdx) {
      const targetAngle = -targetIdx * stepDeg;
      let diff = ((targetAngle - angle + 180) % 360 + 360) % 360 - 180;
      vel = diff * 0.13;
      ensureLoop();
    }

    function layout() {
      if (!ring || wraps.length === 0) return;
      const w = stage ? stage.clientWidth : 900;
      const radius = w < 560 ? 255 : Math.min(430, Math.max(310, w * 0.42));

      let bestIdx = 0;
      let bestCos = -2;

      wraps.forEach((wrap, i) => {
        const thetaDeg = angle + i * stepDeg;
        const rad = (thetaDeg * Math.PI) / 180;
        const z = Math.cos(rad); // 1 at front, -1 at rear
        if (z > bestCos) {
          bestCos = z;
          bestIdx = i;
        }

        const blurPx = z > 0.35 ? 0 : Math.min(11, (0.35 - z) * 9.0);
        const opacity = 0.56 + 0.44 * ((z + 1) * 0.5);
        const zIndex = Math.round((z + 1) * 100);

        wrap.style.transform = `rotateY(${thetaDeg.toFixed(2)}deg) translateZ(${radius}px)`;
        wrap.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(1)}px)` : 'none';
        wrap.style.opacity = opacity.toFixed(3);
        wrap.style.zIndex = String(zIndex);
      });

      activeIdx = bestIdx;
      wraps.forEach((wrap, i) => wrap.classList.toggle('is-front', i === activeIdx));

      const item = SHOWCASE_ITEMS[activeIdx];
      if (idxLabel) idxLabel.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
      if (titleLabel && item) titleLabel.textContent = item.title;
      if (openCaseBtn && item) {
        openCaseBtn.textContent = item.setWallpaper ? 'APPLY WALLPAPER ↗' : 'INSPECT CASE ↗';
      }
    }

    function ensureLoop() {
      if (rafId !== null) return;
      function tick() {
        if (dragging) {
          rafId = null;
          return;
        }
        angle += vel;
        vel *= 0.935;

        if (Math.abs(vel) < 0.08) {
          const nearest = Math.round(angle / stepDeg) * stepDeg;
          const diff = nearest - angle;
          if (Math.abs(diff) < 0.08) {
            angle = nearest;
            vel = 0;
            layout();
            rafId = null;
            return;
          }
          angle += diff * 0.11;
        }

        layout();
        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);
    }

    return { init, layout };
  })();

  /* ------------------------------------------------------------------------
     14. LocalAlly Studio Minimalist Demo Player (Waveform + Bilingual Captions)
     ------------------------------------------------------------------------ */
  const StudioPlayer = (() => {
    const canvas = document.getElementById('studio-wave-canvas');
    const playBtn = document.getElementById('studio-play-btn');
    const playIcon = document.getElementById('studio-play-icon');
    const scrubber = document.getElementById('studio-scrubber');
    const timeEl = document.getElementById('studio-time');
    const speakerEl = document.getElementById('studio-speaker');
    const origEl = document.getElementById('studio-orig');
    const transEl = document.getElementById('studio-trans');
    const compEl = document.getElementById('studio-companion');

    const DURATION = 18; // seconds
    const CUES = [
      {
        t: 0,
        speaker: 'JAMIE · EN → 中文 · LIVE CAPTION',
        orig: '"Can we ship the prototype this Friday?"',
        trans: '"这周五能寄出样机吗？"',
        comp: 'LOCAL RECALL [Pilot brief.pdf]: 12 pilot devices · Confirm shipping address before Friday'
      },
      {
        t: 6,
        speaker: 'YOU · 中文 → EN · TWO-WAY VOICE + LIP-SYNC',
        orig: '"可以，周四就能测完。"',
        trans: '"Yes. We\'ll finish testing on Thursday."',
        comp: 'LOCAL RECALL [Build checklist.md]: ASan/UBSan + 480×320 LVGL smoke pass · 0 B uploaded'
      },
      {
        t: 12,
        speaker: 'LOCALALLY · ON-DEVICE APPLE SILICON ENGINE',
        orig: '"End-to-end voice, captions & virtual camera stay on your Mac."',
        trans: '"全程本机实时同传，本地模式零字节上传。"',
        comp: 'PRIVACY VERIFIED: Local Mode · Free ($0) trial / Pro One-Time BYOK at getlocalally.com'
      }
    ];

    let playing = true;
    let elapsed = 0;
    let lastTs = 0;

    function fmt(s) {
      const m = String(Math.floor(s / 60)).padStart(2, '0');
      const sec = String(Math.floor(s % 60)).padStart(2, '0');
      return `${m}:${sec}`;
    }

    function updateCaption() {
      let cue = CUES[0];
      for (let i = CUES.length - 1; i >= 0; i--) {
        if (elapsed >= CUES[i].t) { cue = CUES[i]; break; }
      }
      if (speakerEl && speakerEl.textContent !== cue.speaker) {
        speakerEl.textContent = cue.speaker;
        origEl.textContent = cue.orig;
        transEl.textContent = cue.trans;
        compEl.textContent = cue.comp;
      }
      if (timeEl) timeEl.textContent = `${fmt(elapsed)} / ${fmt(DURATION)}`;
      if (scrubber) scrubber.value = String(Math.round((elapsed / DURATION) * 1000));
    }

    function drawWave(t) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const tw = Math.round(rect.width * dpr);
      const th = Math.round(rect.height * dpr);
      if (canvas.width !== tw || canvas.height !== th) {
        canvas.width = tw;
        canvas.height = th;
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const bars = Math.max(28, Math.floor(rect.width / 11));
      const bw = 4;
      const gap = (rect.width - bars * bw) / (bars - 1);
      const mid = rect.height * 0.5;

      for (let i = 0; i < bars; i++) {
        const nx = i / bars;
        const env = Math.sin(nx * Math.PI);
        const amp = playing && !state.motionPaused
          ? (0.25 + 0.75 * Math.abs(Math.sin(nx * 14 - t * 4.2) * Math.cos(nx * 5 + t * 2.1))) * env
          : 0.22 * env;
        const h = Math.max(4, amp * (rect.height - 10));
        ctx.fillStyle = nx < elapsed / DURATION ? '#D1FA17' : 'rgba(0, 213, 229, 0.52)';
        ctx.fillRect(i * (bw + gap), mid - h * 0.5, bw, h);
      }
    }

    function tick(now) {
      if (!lastTs) lastTs = now;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const win = state.windows.localally;
      if (win && win.open && !win.minimized) {
        if (playing && !state.motionPaused) {
          elapsed = (elapsed + dt) % DURATION;
          updateCaption();
        }
        drawWave(now / 1000);
      }
      requestAnimationFrame(tick);
    }

    function init() {
      if (playBtn) {
        playBtn.addEventListener('click', () => {
          playing = !playing;
          playBtn.setAttribute('aria-label', playing ? 'Pause demo playback' : 'Play demo playback');
          if (playIcon) {
            playIcon.innerHTML = playing
              ? '<rect x="3" y="2.5" width="2.8" height="9" rx="0.8" fill="currentColor"/><rect x="8.2" y="2.5" width="2.8" height="9" rx="0.8" fill="currentColor"/>'
              : '<path d="M4 2.5L11.5 7L4 11.5V2.5Z" fill="currentColor"/>';
          }
        });
      }
      if (scrubber) {
        scrubber.addEventListener('input', () => {
          elapsed = (Number(scrubber.value) / 1000) * DURATION;
          updateCaption();
        });
      }
      updateCaption();
      requestAnimationFrame(tick);
    }

    function resize() {
      drawWave(performance.now() / 1000);
    }

    return { init, resize };
  })();

  /* ------------------------------------------------------------------------
     15. Procedural 60fps ASCII / Dot-Matrix Canvas Engine (Clean-Room Original)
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
      const tw = Math.round(rect.width * dpr);
      const th = Math.round(rect.height * dpr);
      if (canvas.width !== tw || canvas.height !== th) {
        canvas.width = tw;
        canvas.height = th;
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { ctx, w: rect.width, h: rect.height };
    }

    function drawHomeWave(t) {
      const homeWin = state.windows.home;
      if (!homeWin || !homeWin.open || homeWin.minimized) return;
      const fit = fitCanvas(homeCanvas);
      if (!fit) return;
      const { ctx, w, h } = fit;

      const isDark = state.theme === 'dark';
      const isBlue = state.theme === 'blueprint';
      const bg = isDark ? '#000000' : isBlue ? '#0B1248' : '#FFFFFF';
      const hiColor = isDark ? '#B8E600' : isBlue ? '#00F0FF' : '#00D5E5';
      const midColor = isDark ? 'rgba(184, 230, 0, 0.56)' : isBlue ? 'rgba(0, 240, 255, 0.54)' : 'rgba(0, 213, 229, 0.52)';
      const softColor = isDark ? 'rgba(184, 230, 0, 0.24)' : isBlue ? 'rgba(0, 240, 255, 0.24)' : 'rgba(0, 213, 229, 0.25)';

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const step = w < 520 ? 12 : 10;
      const cols = Math.ceil(w / step);
      const rows = Math.ceil(h / step);

      for (let r = 0; r < rows; r++) {
        const y = r * step + step * 0.5;
        const ny = y / h;
        for (let c = 0; c < cols; c++) {
          const x = c * step + step * 0.5;
          const nx = x / w;

          // Bold full-height sweeping ribbon bands + concentric wave pulse
          const ribbonA = Math.sin(nx * 14.5 + Math.sin(ny * 4.4 - t * 0.72) * 2.1 - t * 0.58);
          const ribbonB = Math.cos(nx * 7.8 - ny * 4.6 + t * 0.52);
          const pulse = Math.sin(Math.hypot((nx - 0.52) * 1.15, ny - 0.58) * 11.0 - t * 1.05);
          let val = (ribbonA * 0.48 + ribbonB * 0.30 + pulse * 0.28 + 1.0) * 0.5;

          if (pointer.active) {
            const dist = Math.hypot(x - pointer.x, y - pointer.y);
            if (dist < 185) {
              val += Math.sin(dist * 0.06 - t * 4.8) * (1 - dist / 185) * 0.36;
            }
          }

          if (val < 0.36) continue;
          const intensity = Math.min(1, (val - 0.36) / 0.64);

          if (intensity > 0.62) {
            ctx.fillStyle = hiColor;
            const s = 5.4 + intensity * 3.0;
            ctx.fillRect(x - s * 0.5, y - s * 0.5, s, s);
            ctx.fillStyle = bg;
            const inner = s * 0.40;
            ctx.fillRect(x - inner * 0.5, y - inner * 0.5, inner, inner);
          } else if (intensity > 0.30) {
            ctx.fillStyle = midColor;
            const arm = 3.2 + intensity * 2.2;
            ctx.fillRect(x - arm * 0.5, y - 0.8, arm, 1.6);
            ctx.fillRect(x - 0.8, y - arm * 0.5, 1.6, arm);
          } else {
            ctx.fillStyle = softColor;
            ctx.fillRect(x - 1.35, y - 1.35, 2.7, 2.7);
          }
        }
      }
    }

    function drawAboutDots(t) {
      const aboutWin = state.windows.about;
      if (!aboutWin || !aboutWin.open || aboutWin.minimized) return;
      const fit = fitCanvas(aboutCanvas);
      if (!fit) return;
      const { ctx, w, h } = fit;

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#3A35C7');
      grad.addColorStop(0.55, '#4640E0');
      grad.addColorStop(1, '#2924A8');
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

          const bend = dx * (1.2 + dy * 1.55);
          const wave = Math.cos(bend * 22.0 + Math.sin(dy * 4.2 - t * 0.9) * 1.8 - t * 1.1);
          const harmonic = Math.sin((dx * dx * 9.0 + dy * 4.5) - t * 0.75);
          const v = wave * 0.78 + harmonic * 0.22;

          if (v < 0.08) {
            ctx.fillStyle = 'rgba(18, 16, 98, 0.34)';
            ctx.fillRect(x - 1.4, y - 1.4, 2.8, 2.8);
            continue;
          }

          if (v > 0.62) {
            const sz = 6.2 + (v - 0.62) * 5.2;
            ctx.fillStyle = '#D1FA17';
            ctx.fillRect(x - sz * 0.5, y - sz * 0.5, sz, sz);
            ctx.fillStyle = 'rgba(54, 50, 214, 0.45)';
            ctx.fillRect(x - 1.1, y - 1.1, 2.2, 2.2);
          } else if (v > 0.34) {
            const sz = 4.6 + (v - 0.34) * 5.5;
            ctx.fillStyle = '#00D5E5';
            ctx.fillRect(x - sz * 0.5, y - sz * 0.5, sz, sz);
          } else {
            ctx.fillStyle = 'rgba(0, 213, 229, 0.76)';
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

      if (!state.motionPaused) timeSec += dt;
      drawHomeWave(timeSec);
      drawAboutDots(timeSec);

      if (!state.motionPaused) rafId = requestAnimationFrame(renderFrame);
      else rafId = null;
    }

    function start() {
      if (rafId !== null) cancelAnimationFrame(rafId);
      lastTs = 0;
      if (state.motionPaused) {
        drawHomeWave(timeSec);
        drawAboutDots(timeSec);
      } else {
        rafId = requestAnimationFrame(renderFrame);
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
      homeHero.addEventListener('pointerleave', () => { pointer.active = false; });
    }

    return { start, notifyLayoutChange };
  })();

  /* ------------------------------------------------------------------------
     16. Category Filters, Email Copy & Mail Compose, Live Clocks
     ------------------------------------------------------------------------ */
  function setupFilters() {
    document.querySelectorAll('[data-filter-group]').forEach((group) => {
      const groupName = group.getAttribute('data-filter-group');
      const container = groupName === 'home'
        ? document.getElementById('home-work-grid')
        : document.getElementById('work-strips-list');
      const counter = document.getElementById(`${groupName}-filter-counter`);
      if (!container || !counter) return;

      group.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        const selected = btn.getAttribute('data-filter');

        group.querySelectorAll('.filter-btn').forEach((b) => {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });

        const items = Array.from(container.children);
        let shown = 0;
        items.forEach((item) => {
          const match = selected === 'all' || item.getAttribute('data-category') === selected;
          item.hidden = !match;
          if (match) shown += 1;
        });

        counter.textContent = `SHOWING [${shown}] OF [${items.length}] ITEMS`;
        if (groupName === 'home') MosaicReveal.update();
      });
    });
  }

  function copyEmail(email, btn) {
    const finish = (ok) => {
      if (btn) {
        const orig = btn.dataset.origLabel || btn.textContent;
        btn.dataset.origLabel = orig;
        btn.textContent = ok ? 'Copied ✓' : 'Select Manually';
        window.setTimeout(() => { btn.textContent = orig; }, 1800);
      }
      showToast(ok ? `Copied ${email}` : 'Copy unavailable — select email directly');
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
      trayStr = `${now.toDateString().slice(0, 10)} ${timeStr.slice(0, 5)}`;
    }

    document.querySelectorAll('[data-live-clock]').forEach((el) => { el.textContent = timeStr; });
    const trayClock = document.getElementById('taskbar-clock');
    if (trayClock) trayClock.textContent = trayStr;
  }

  /* ------------------------------------------------------------------------
     17. Popovers, Start Menu, Mobile Menu Sheet & Boot Preloader
     ------------------------------------------------------------------------ */
  const startBtn = document.getElementById('start-btn');
  const startMenu = document.getElementById('start-menu');
  const privacyBtn = document.getElementById('privacy-btn');
  const privacyPopover = document.getElementById('privacy-popover');
  const appearanceBtn = document.getElementById('appearance-btn');
  const appearancePopover = document.getElementById('appearance-popover');
  const mobileMenuTrigger = document.getElementById('mobile-menu-trigger');
  const mobileMenuSheet = document.getElementById('mobile-menu-sheet');

  function hideWithViscosity(el) {
    if (!el || el.hidden) return;
    if (state.motionPaused) {
      el.hidden = true;
      el.classList.remove('is-closing');
      return;
    }
    el.classList.add('is-closing');
    window.setTimeout(() => {
      if (el.classList.contains('is-closing')) {
        el.hidden = true;
        el.classList.remove('is-closing');
      }
    }, 190);
  }

  function showWithViscosity(el) {
    if (!el) return;
    el.classList.remove('is-closing');
    el.hidden = false;
  }

  function setStartMenuOpen(open) {
    if (!startBtn || !startMenu) return;
    if (open) closeTrayPopovers();
    startBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) showWithViscosity(startMenu);
    else hideWithViscosity(startMenu);
  }

  function closeTrayPopovers() {
    if (privacyPopover) hideWithViscosity(privacyPopover);
    if (privacyBtn) privacyBtn.setAttribute('aria-expanded', 'false');
    if (appearancePopover) hideWithViscosity(appearancePopover);
    if (appearanceBtn) appearanceBtn.setAttribute('aria-expanded', 'false');
  }

  function closeAllPopovers() {
    setStartMenuOpen(false);
    closeTrayPopovers();
  }

  function setMobileMenuOpen(open) {
    if (!mobileMenuSheet || !mobileMenuTrigger) return;
    mobileMenuSheet.hidden = !open;
    mobileMenuTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function runBootPreloader() {
    const preloader = document.getElementById('crt-preloader');
    if (!preloader) {
      runTelemetryScramble();
      return;
    }

    if (state.motionPaused) {
      preloader.remove();
      return;
    }

    let finished = false;
    const finishBoot = () => {
      if (finished) return;
      finished = true;
      preloader.classList.add('is-done');
      window.setTimeout(() => preloader.remove(), 240);
      runTelemetryScramble();
    };

    preloader.addEventListener('click', finishBoot, { once: true });
    window.addEventListener('keydown', finishBoot, { once: true });

    window.setTimeout(() => {
      if (!finished) preloader.classList.add('is-opening');
    }, 280);
    window.setTimeout(finishBoot, 540);
  }

  /* ------------------------------------------------------------------------
     18. Global Event Wiring & Bootstrap
     ------------------------------------------------------------------------ */
  function bindEvents() {
    document.addEventListener('click', (e) => {
      // Close Work tab
      const closeTabBtn = e.target.closest('[data-close-work-tab]');
      if (closeTabBtn) {
        e.stopPropagation();
        closeWorkTab(closeTabBtn.getAttribute('data-close-work-tab'));
        return;
      }

      // Switch Work tab
      const tabBtn = e.target.closest('[data-work-tab]');
      if (tabBtn) {
        showWorkTab(tabBtn.getAttribute('data-work-tab'));
        return;
      }

      // Case Study TOC anchor jump (deterministic scroll inside #work-scroll-body)
      const jumpBtn = e.target.closest('[data-case-jump]');
      if (jumpBtn) {
        const targetEl = document.getElementById(jumpBtn.getAttribute('data-case-jump'));
        const body = document.getElementById('work-scroll-body');
        if (targetEl && body) {
          const bodyRect = body.getBoundingClientRect();
          const targetRect = targetEl.getBoundingClientRect();
          const dest = Math.max(0, body.scrollTop + (targetRect.top - bodyRect.top) - 14);
          SmoothScroll.scrollTo(body, dest);
        }
        return;
      }

      // Open Case Study inside Work window
      const caseBtn = e.target.closest('[data-open-case]');
      if (caseBtn) {
        openCaseStudy(caseBtn.getAttribute('data-open-case'));
        closeAllPopovers();
        setMobileMenuOpen(false);
        return;
      }

      // Open App Window
      const openBtn = e.target.closest('[data-open-app]');
      if (openBtn) {
        openWindow(openBtn.getAttribute('data-open-app'));
        closeAllPopovers();
        return;
      }

      // Start Menu Tile
      const startAppBtn = e.target.closest('[data-start-app]');
      if (startAppBtn) {
        openWindow(startAppBtn.getAttribute('data-start-app'));
        setStartMenuOpen(false);
        return;
      }

      // Mobile Sheet App Icon
      const mobAppBtn = e.target.closest('[data-mobile-app]');
      if (mobAppBtn) {
        openWindow(mobAppBtn.getAttribute('data-mobile-app'));
        setMobileMenuOpen(false);
        return;
      }

      // Window Controls
      const ctrlBtn = e.target.closest('[data-win-action]');
      if (ctrlBtn) {
        const act = ctrlBtn.getAttribute('data-win-action');
        const target = ctrlBtn.getAttribute('data-target');
        if (act === 'minimize') minimizeWindow(target);
        else if (act === 'maximize') toggleMaximizeWindow(target);
        else if (act === 'close') closeWindow(target);
        return;
      }

      // Copy Email
      const copyBtn = e.target.closest('[data-copy-email]');
      if (copyBtn) {
        copyEmail(copyBtn.getAttribute('data-copy-email'), copyBtn);
        setStartMenuOpen(false);
        return;
      }

      // Theme & Wallpaper Buttons
      const themeBtn = e.target.closest('[data-set-theme]');
      if (themeBtn) {
        setTheme(themeBtn.getAttribute('data-set-theme'));
        return;
      }
      const wpBtn = e.target.closest('[data-set-wallpaper]');
      if (wpBtn) {
        if (state.theme === 'blueprint') setTheme('light', { autoWallpaper: false, silent: true });
        setWallpaper(wpBtn.getAttribute('data-set-wallpaper'), true);
        return;
      }

      // Notification Dismiss / Click
      const dismissNotif = e.target.closest('[data-notif-dismiss]');
      if (dismissNotif) {
        e.stopPropagation();
        const nid = dismissNotif.getAttribute('data-notif-dismiss');
        const card = dismissNotif.closest('.notif-card');
        if (card) card.classList.add('is-dismissing');
        window.setTimeout(() => {
          state.dismissedNotifs.add(nid);
          renderNotifications();
        }, 180);
        return;
      }

      const notifCard = e.target.closest('[data-notif-open]');
      if (notifCard) {
        openWindow(notifCard.getAttribute('data-notif-open'));
        setNotifCenterOpen(false);
        return;
      }

      // Spotlight Item
      const spotItem = e.target.closest('[data-spot-idx]');
      if (spotItem) {
        const idx = Number(spotItem.getAttribute('data-spot-idx'));
        if (spotlightMatches[idx]) {
          setSpotlightOpen(false);
          spotlightMatches[idx].run();
        }
        return;
      }

      if (e.target.closest('[data-close-spotlight]')) {
        setSpotlightOpen(false);
        return;
      }

      if (e.target.closest('[data-close-popovers]')) {
        closeTrayPopovers();
        return;
      }

      if (e.target.closest('[data-close-mobile-menu]')) {
        setMobileMenuOpen(false);
        return;
      }

      // Outside click closes Start Menu / Tray Popovers
      if (startMenu && !startMenu.hidden && !e.target.closest('#start-menu') && !e.target.closest('#start-btn')) {
        setStartMenuOpen(false);
      }
      if (privacyPopover && !privacyPopover.hidden && !e.target.closest('#privacy-popover') && !e.target.closest('#privacy-btn')) {
        hideWithViscosity(privacyPopover);
        if (privacyBtn) privacyBtn.setAttribute('aria-expanded', 'false');
      }
      if (appearancePopover && !appearancePopover.hidden && !e.target.closest('#appearance-popover') && !e.target.closest('#appearance-btn')) {
        hideWithViscosity(appearancePopover);
        if (appearanceBtn) appearanceBtn.setAttribute('aria-expanded', 'false');
      }
    });

    startBtn?.addEventListener('click', () => setStartMenuOpen(startMenu.hidden || startMenu.classList.contains('is-closing')));

    document.getElementById('spotlight-btn')?.addEventListener('click', () => setSpotlightOpen(true));
    document.getElementById('mobile-open-spotlight')?.addEventListener('click', () => {
      setMobileMenuOpen(false);
      setSpotlightOpen(true);
    });

    privacyBtn?.addEventListener('click', () => {
      const opening = privacyPopover.hidden || privacyPopover.classList.contains('is-closing');
      closeAllPopovers();
      if (opening) showWithViscosity(privacyPopover);
      privacyBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
    });

    appearanceBtn?.addEventListener('click', () => {
      const opening = appearancePopover.hidden || appearancePopover.classList.contains('is-closing');
      closeAllPopovers();
      if (opening) showWithViscosity(appearancePopover);
      appearanceBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
    });

    notifBtn?.addEventListener('click', () => {
      setNotifCenterOpen(notifCenter.hidden || notifCenter.classList.contains('is-closing'));
    });
    document.getElementById('notif-close-btn')?.addEventListener('click', () => setNotifCenterOpen(false));
    notifRestoreBtn?.addEventListener('click', () => {
      state.dismissedNotifs.clear();
      renderNotifications();
      showToast('Notifications restored');
    });

    document.getElementById('start-tile-btn')?.addEventListener('click', () => {
      setStartMenuOpen(false);
      tileOpenWindows();
    });
    document.getElementById('start-reset-btn')?.addEventListener('click', () => {
      setStartMenuOpen(false);
      resetLayout();
    });
    document.getElementById('start-privacy-btn')?.addEventListener('click', () => {
      setStartMenuOpen(false);
      privacyPopover.hidden = false;
      privacyBtn?.setAttribute('aria-expanded', 'true');
    });
    document.getElementById('clear-prefs-btn')?.addEventListener('click', () => {
      try {
        window.localStorage.removeItem('ey-v2-theme');
        window.localStorage.removeItem('ey-v2-wallpaper');
      } catch (_) { /* noop */ }
      setTheme('light', { autoWallpaper: false });
      setWallpaper('meadow', false);
      closeTrayPopovers();
      showToast('Local preferences cleared');
    });

    mobileMenuTrigger?.addEventListener('click', () => setMobileMenuOpen(mobileMenuSheet.hidden));

    // Apple Mail Contact Compose Submit
    document.getElementById('mail-send-btn')?.addEventListener('click', () => {
      const subj = document.getElementById('mail-subject')?.value || 'Embedded / Video Systems Inquiry';
      const body = document.getElementById('mail-body')?.value || '';
      const mailto = `mailto:evan.xuyi1@gmail.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      showToast('Opening mail client for evan.xuyi1@gmail.com');
    });

    // Motion Toggle Switch
    const motionToggle = document.getElementById('motion-toggle-btn');
    const motionHint = document.getElementById('motion-status-hint');
    const syncMotionUI = () => {
      const live = !state.motionPaused;
      document.documentElement.classList.toggle('motion-paused', !live);
      if (motionToggle) {
        motionToggle.classList.toggle('is-on', live);
        motionToggle.setAttribute('aria-checked', live ? 'true' : 'false');
      }
      if (motionHint) {
        motionHint.textContent = live ? '60fps kinetic wave & inertial scroll' : 'Reduced motion active (static frames)';
      }
    };
    syncMotionUI();

    motionToggle?.addEventListener('click', () => {
      state.motionPaused = !state.motionPaused;
      syncMotionUI();
      CanvasEngine.start();
      MosaicReveal.update();
      showToast(state.motionPaused ? 'Reduced motion enabled' : 'Fluid physics live (60fps)');
    });

    // Spotlight Keyboard Controls
    spotlightInput?.addEventListener('input', () => renderSpotlightResults(spotlightInput.value));
    spotlightInput?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        spotlightIdx = Math.min(spotlightMatches.length - 1, spotlightIdx + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        spotlightIdx = Math.max(0, spotlightIdx - 1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (spotlightMatches[spotlightIdx]) {
          setSpotlightOpen(false);
          spotlightMatches[spotlightIdx].run();
        }
        return;
      } else {
        return;
      }
      spotlightResults.querySelectorAll('.spotlight-item').forEach((el, i) => {
        el.classList.toggle('is-selected', i === spotlightIdx);
      });
    });

    // Global Keyboard Shortcuts (Cmd/Ctrl+K for Spotlight, Esc to close overlays)
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen(spotlightOverlay.hidden);
        return;
      }
      if (e.key === 'Escape') {
        if (spotlightOverlay && !spotlightOverlay.hidden) setSpotlightOpen(false);
        else if (mobileMenuSheet && !mobileMenuSheet.hidden) setMobileMenuOpen(false);
        else if (notifCenter && !notifCenter.hidden) setNotifCenterOpen(false);
        else closeAllPopovers();
      }
    });

    window.addEventListener('resize', () => {
      Object.values(state.windows).forEach((w) => {
        if (!w.maximized && !isMobileViewport()) {
          const def = APP_MAP[w.id];
          const c = clampBounds(w.userMoved ? w.x : def.x, w.userMoved ? w.y : def.y, w.userMoved ? w.w : def.w, w.userMoved ? w.h : def.h);
          w.x = c.x;
          w.y = c.y;
          w.w = c.w;
          w.h = c.h;
          applyWindowRect(w.id, 1);
        }
      });
      CanvasEngine.notifyLayoutChange();
      Carousel3D.layout();
      MosaicReveal.update();
    });
  }

  function bootstrap() {
    renderHomeWorkGrid();
    renderHomeLedger();
    renderWorkStrips();
    renderArchiveLedger();
    renderProofMatrix();
    renderStartAndMobileGrids();
    renderStandupNodes();
    renderNotifications();
    renderWorkTabs();

    initWindows();
    setupFilters();
    SmoothScroll.init();
    Carousel3D.init();
    StudioPlayer.init();
    bindEvents();

    // Restore saved theme & wallpaper safely
    try {
      const savedTheme = window.localStorage.getItem('ey-v2-theme');
      const savedWp = window.localStorage.getItem('ey-v2-wallpaper');
      if (savedTheme) setTheme(savedTheme, { autoWallpaper: false, silent: true });
      if (savedWp) setWallpaper(savedWp, false);
    } catch (_) { /* noop */ }

    updateClocks();
    window.setInterval(updateClocks, 1000);
    CanvasEngine.start();
    MosaicReveal.init();
    runBootPreloader();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
