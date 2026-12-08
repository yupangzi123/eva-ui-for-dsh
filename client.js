window.__ModuleLoader__.load({
  id: 'dsh-eva-ui',
  factory(require) {
    const React = require('react')
    const { useCallback, useEffect, useRef, useState } = React
    const h = React.createElement

    /* ------------------------------------------------------------------ *
     * EVA-01 / NERV Cinematic Command Terminal (v1.0.0)
     * - Full-screen 60fps Canvas 3D A.T. Field & S2 Core Launch Sequence
     *   with armored Entry Plug blast shutters, 3D-angled cockpit wings,
     *   mouse parallax, live boot log & interactive launch trigger.
     * - Ambient 60fps perimeter Canvas (LCL particles + honeycomb pulses)
     *   + EVA-01 shoulder pylon HUD + Hero mecha centerpiece + MAGI rail.
     * - Zero external dependencies; clean teardown inside ctx.effect.
     * ------------------------------------------------------------------ */
    const CSS = `
/* ============ 00 · palette & semantic tokens ============ */
html body[data-dsh-eva] {
  --eva-font-display: "Songti SC", "Noto Serif SC", "Source Han Serif SC", "Hiragino Mincho ProN", "Times New Roman", Times, STSong, SimSun, serif;
  --eva-font-mono: "SF Mono", "JetBrains Mono", "Cascadia Mono", Menlo, Consolas, "Liberation Mono", "PingFang SC", monospace;
  --eva-paper: #ebe8f2;
  --eva-panel: #f5f3fa;
  --eva-panel2: #dfdaec;
  --eva-panel3: #faf9fd;
  --eva-ink: #141022;
  --eva-ink2: #383052;
  --eva-ink3: #574e73;
  --eva-accent: #1d8a27;
  --eva-accent-2: #6333c4;
  --eva-accent-3: #d96b00;
  --eva-accent-fill: #177220;
  --eva-accent-on: #f6fff6;
  --eva-warn-text: #8c4800;
  --eva-alert: #c91832;
  --eva-data: #0e6e86;
  --eva-ok: #1d8a27;
  --eva-tick: #6333c4;
  --eva-glow: none;
  --eva-glow-2: none;
  --eva-title-glow: none;
  --eva-hex-opacity: 0.1;
  --eva-line: color-mix(in srgb, var(--eva-ink) 16%, transparent);
  --eva-line-strong: color-mix(in srgb, var(--eva-ink) 36%, transparent);
  --eva-grad: linear-gradient(90deg, #6333c4, #1d8a27 54%, #d96b00);
  --dsw-font-family-brand: var(--eva-font-display);
  --dsw-radius-xs: 2px;
  --dsw-radius-sm: 3px;
  --dsw-radius-md: 4px;
  --dsw-radius-lg: 5px;
  --dsw-radius-xl: 5px;
  --dsw-radius-panel: 6px;
}

html body[data-dsh-eva][data-eva-variant="unit01"] {
  --eva-paper: #ebe8f2;
  --eva-panel: #f5f3fa;
  --eva-panel2: #dfdaec;
  --eva-panel3: #faf9fd;
  --eva-ink: #141022;
  --eva-ink2: #383052;
  --eva-ink3: #574e73;
  --eva-accent: #1d8a27;
  --eva-accent-2: #6333c4;
  --eva-accent-3: #d96b00;
  --eva-accent-fill: #177220;
  --eva-accent-on: #f6fff6;
  --eva-warn-text: #8c4800;
  --eva-alert: #c91832;
  --eva-data: #0e6e86;
  --eva-ok: #1d8a27;
  --eva-tick: #6333c4;
  --eva-grad: linear-gradient(90deg, #6333c4, #1d8a27 54%, #d96b00);
}

html body[data-dsh-eva][data-eva-variant="eoe"] {
  --eva-paper: #e8e4d9;
  --eva-panel: #f3f0e7;
  --eva-panel2: #dcd7ca;
  --eva-panel3: #faf8f2;
  --eva-ink: #14130f;
  --eva-ink2: #3b3830;
  --eva-ink3: #555149;
  --eva-accent: #c98700;
  --eva-accent-2: #8a5a00;
  --eva-accent-3: #c8130b;
  --eva-accent-fill: #8a5a00;
  --eva-accent-on: #fbf8f1;
  --eva-warn-text: #7a5000;
  --eva-alert: #c8130b;
  --eva-data: #0e6e86;
  --eva-ok: #2c7a46;
  --eva-tick: #0e6e86;
  --eva-grad: linear-gradient(90deg, #c98700, #e0a11c 55%, #c98700);
}

html body[data-dsh-eva][data-eva-variant="roe"] {
  --eva-paper: #e9e8f4;
  --eva-panel: #f4f3fb;
  --eva-panel2: #dedcf0;
  --eva-panel3: #faf9ff;
  --eva-ink: #131124;
  --eva-ink2: #383457;
  --eva-ink3: #565178;
  --eva-accent: #6a4bb5;
  --eva-accent-2: #c0348f;
  --eva-accent-3: #2f5fa8;
  --eva-accent-fill: #5c3fa6;
  --eva-accent-on: #fbf8f1;
  --eva-warn-text: #5a3f00;
  --eva-alert: #b01f43;
  --eva-data: #2f5fa8;
  --eva-ok: #2f7a5c;
  --eva-tick: #4b4682;
  --eva-grad: linear-gradient(90deg, #c0348f, #7a4ec4 52%, #2f5fa8);
}

html body[data-dsh-eva][data-eva-variant="eva05"] {
  --eva-paper: #ebe6d7;
  --eva-panel: #f4f0e4;
  --eva-panel2: #dfd8c4;
  --eva-panel3: #faf8f0;
  --eva-ink: #17140b;
  --eva-ink2: #403824;
  --eva-ink3: #61573c;
  --eva-accent: #9a6f00;
  --eva-accent-2: #b23a12;
  --eva-accent-3: #c98200;
  --eva-accent-fill: #7a5600;
  --eva-accent-on: #fbf8f1;
  --eva-warn-text: #6b4a00;
  --eva-alert: #b23a12;
  --eva-data: #6a6a12;
  --eva-ok: #5c7a1e;
  --eva-tick: #7a6b12;
  --eva-grad: linear-gradient(90deg, #9a6f00, #c98200 55%, #b23a12);
}

/* Dark theme base */
html body[data-dsh-eva][data-ds-dark-theme] {
  color-scheme: dark;
  --eva-paper: #05030b;
  --eva-panel: #0d081a;
  --eva-panel2: #160e2c;
  --eva-panel3: #211640;
  --eva-ink: #f3f1ff;
  --eva-ink2: #cdc6e8;
  --eva-ink3: #8e84b8;
  --eva-hex-opacity: 0.24;
  --eva-line: rgba(164, 132, 255, 0.2);
  --eva-line-strong: rgba(164, 132, 255, 0.42);
}

/* UNIT-01 — Flagship EVA-01 Test Type (Dark) */
html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="unit01"] {
  --eva-paper: #05030b;
  --eva-panel: #0d081a;
  --eva-panel2: #160e2c;
  --eva-panel3: #211640;
  --eva-ink: #f4f2ff;
  --eva-ink2: #cfc8ec;
  --eva-ink3: #8f84ba;
  --eva-line: rgba(155, 110, 255, 0.22);
  --eva-line-strong: rgba(155, 110, 255, 0.48);
  --eva-accent: #52ff3b;
  --eva-accent-2: #a066ff;
  --eva-accent-3: #ff8c1a;
  --eva-alert: #ff2442;
  --eva-data: #4be8ff;
  --eva-ok: #52ff3b;
  --eva-tick: #52ff3b;
  --eva-accent-fill: #42e62e;
  --eva-accent-on: #050c03;
  --eva-warn-text: #ff9e3b;
  --eva-glow: 0 0 12px rgba(82, 255, 59, 0.68), 0 0 28px rgba(82, 255, 59, 0.28);
  --eva-glow-2: 0 0 16px rgba(160, 102, 255, 0.6);
  --eva-title-glow: 0 0 18px rgba(82, 255, 59, 0.42), 0 0 44px rgba(160, 102, 255, 0.36);
  --eva-grad: linear-gradient(90deg, #a066ff 0%, #52ff3b 52%, #ff8c1a 100%);
}

html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="eoe"] {
  --eva-paper: #050505;
  --eva-panel: #0c0b09;
  --eva-panel2: #14120e;
  --eva-panel3: #1c1813;
  --eva-ink: #f4efe4;
  --eva-ink2: #cdc5b4;
  --eva-ink3: #8f897a;
  --eva-line: rgba(244, 239, 228, 0.14);
  --eva-line-strong: rgba(244, 239, 228, 0.36);
  --eva-accent: #ffac1e;
  --eva-accent-2: #ff6e14;
  --eva-accent-3: #3fd8ff;
  --eva-alert: #ff2e1f;
  --eva-data: #3fd8ff;
  --eva-ok: #5ef284;
  --eva-tick: #3fd8ff;
  --eva-accent-fill: #ffac1e;
  --eva-accent-on: #100d07;
  --eva-warn-text: #ffac1e;
  --eva-glow: 0 0 12px rgba(255, 172, 30, 0.6), 0 0 26px rgba(255, 118, 16, 0.28);
  --eva-glow-2: 0 0 14px rgba(63, 216, 255, 0.5);
  --eva-title-glow: 0 0 18px rgba(244, 239, 228, 0.36), 0 0 40px rgba(255, 172, 30, 0.26);
  --eva-grad: linear-gradient(90deg, #ffac1e, #ffd166 50%, #ff7a18);
}

html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="roe"] {
  --eva-paper: #040418;
  --eva-panel: #0a0a28;
  --eva-panel2: #12123d;
  --eva-panel3: #1a1a52;
  --eva-ink: #eef1ff;
  --eva-ink2: #c5caf0;
  --eva-ink3: #8c94c4;
  --eva-line: rgba(195, 200, 234, 0.18);
  --eva-line-strong: rgba(195, 200, 234, 0.4);
  --eva-accent: #b884ff;
  --eva-accent-2: #ff5ec4;
  --eva-accent-3: #4c82ff;
  --eva-alert: #ff2e63;
  --eva-data: #7cb2ff;
  --eva-ok: #7cff9b;
  --eva-tick: #eef1ff;
  --eva-accent-fill: #b884ff;
  --eva-accent-on: #090516;
  --eva-warn-text: #cfaeff;
  --eva-glow: 0 0 14px rgba(184, 132, 255, 0.65), 0 0 28px rgba(255, 94, 196, 0.3);
  --eva-glow-2: 0 0 14px rgba(255, 94, 196, 0.5);
  --eva-title-glow: 0 0 20px rgba(238, 241, 255, 0.36), 0 0 44px rgba(184, 132, 255, 0.32);
  --eva-grad: linear-gradient(90deg, #ff5ec4, #a46bff 52%, #4c82ff);
}

html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="eva05"] {
  --eva-paper: #090602;
  --eva-panel: #140f04;
  --eva-panel2: #1e1606;
  --eva-panel3: #281e09;
  --eva-ink: #f7eed6;
  --eva-ink2: #d6c8a6;
  --eva-ink3: #9e9174;
  --eva-line: rgba(230, 232, 138, 0.18);
  --eva-line-strong: rgba(230, 232, 138, 0.42);
  --eva-accent: #ffd44a;
  --eva-accent-2: #ff7a22;
  --eva-accent-3: #e6e88a;
  --eva-alert: #ff4e26;
  --eva-data: #e6e88a;
  --eva-ok: #c8e06a;
  --eva-tick: #e6e88a;
  --eva-accent-fill: #ffd44a;
  --eva-accent-on: #120d02;
  --eva-warn-text: #ffd44a;
  --eva-glow: 0 0 14px rgba(255, 212, 74, 0.62), 0 0 26px rgba(255, 132, 24, 0.32);
  --eva-glow-2: 0 0 14px rgba(255, 122, 34, 0.5);
  --eva-title-glow: 0 0 18px rgba(255, 224, 110, 0.52), 0 0 40px rgba(255, 120, 24, 0.32);
  --eva-grad: linear-gradient(90deg, #e6e88a, #ffd44a 45%, #ff6a18);
}

/* EMERGENCY / BERSERK RED ALERT OVERRIDE */
html body[data-dsh-eva][data-eva-alert="on"] {
  --eva-accent: #d81b14;
  --eva-accent-2: #ff5a2a;
  --eva-accent-3: #ff2a1f;
  --eva-accent-fill: #b8120c;
  --eva-accent-on: #fff6f5;
  --eva-tick: #d81b14;
  --eva-grad: linear-gradient(90deg, #d81b14, #ff4d2e 50%, #d81b14);
}
html body[data-dsh-eva][data-ds-dark-theme][data-eva-alert="on"] {
  --eva-paper: #0c0203;
  --eva-panel: #170406;
  --eva-panel2: #24070a;
  --eva-panel3: #300a0e;
  --eva-accent: #ff261b;
  --eva-accent-2: #ff6a2b;
  --eva-accent-3: #ff261b;
  --eva-accent-fill: #ff261b;
  --eva-accent-on: #140202;
  --eva-tick: #ff5c4d;
  --eva-glow: 0 0 16px rgba(255, 38, 27, 0.82), 0 0 34px rgba(255, 18, 12, 0.44);
  --eva-glow-2: 0 0 18px rgba(255, 80, 30, 0.6);
  --eva-title-glow: 0 0 20px rgba(255, 64, 48, 0.65), 0 0 46px rgba(255, 24, 16, 0.4);
  --eva-grad: linear-gradient(90deg, #ff261b, #ff6a38 50%, #ff261b);
}

/* ============ 01 · theme alias mapping ============ */
html body[data-dsh-eva] {
  --dsw-alias-bg-base: var(--eva-paper);
  --dsw-alias-bg-layer-1: var(--eva-panel);
  --dsw-alias-bg-layer-2: var(--eva-panel);
  --dsw-alias-bg-layer-3: var(--eva-panel3);
  --dsw-alias-bg-overlay: var(--eva-panel2);
  --dsw-alias-bg-module-platform: var(--eva-panel2);
  --dsw-alias-bg-multi-select: var(--eva-panel2);
  --dsw-alias-bg-skeleton: color-mix(in srgb, var(--eva-ink) 6%, transparent);
  --dsw-alias-bg-document-preview: var(--eva-panel);
  --dsw-alias-border-l1: var(--eva-line);
  --dsw-alias-border-l2: color-mix(in srgb, var(--eva-accent-2) 30%, var(--eva-line));
  --dsw-alias-border-l2-darkmode-thin: color-mix(in srgb, var(--eva-accent-2) 26%, var(--eva-line));
  --dsw-alias-border-l3: var(--eva-line-strong);
  --dsw-alias-border-l4: color-mix(in srgb, var(--eva-accent) 46%, var(--eva-line-strong));
  --dsw-alias-border-selected: var(--eva-accent);
  --dsw-alias-border-inverted: transparent;
  --dsw-alias-border-inverted2: transparent;
  --dsw-alias-label-primary: var(--eva-ink);
  --dsw-alias-label-primary-bluish: var(--eva-ink);
  --dsw-alias-label-secondary: var(--eva-ink2);
  --dsw-alias-label-tertiary: var(--eva-ink3);
  --dsw-alias-label-caption: var(--eva-ink3);
  --dsw-alias-label-dimmed: color-mix(in srgb, var(--eva-ink) 32%, transparent);
  --dsw-alias-label-primary-inverted: var(--eva-paper);
  --dsw-alias-label-primary-foreground: var(--eva-accent-on);
  --dsw-alias-label-on-color: var(--eva-accent-on);
  --dsw-alias-label-primary-dimmed: var(--eva-ink);
  --dsw-alias-label-shimmer: color-mix(in srgb, var(--eva-accent) 50%, transparent);
  --dsw-alias-brand-primary: var(--eva-accent-fill);
  --dsw-alias-brand-primary-invert: var(--eva-ink);
  --dsw-alias-brand-text: var(--eva-ink);
  --dsw-alias-button-primary-fill: var(--eva-accent-fill);
  --dsw-alias-button-primary-hover: color-mix(in srgb, var(--eva-accent-fill) 84%, var(--eva-ink));
  --dsw-alias-button-primary-dimmed: var(--eva-panel2);
  --dsw-alias-button-elevated-fill: var(--eva-panel3);
  --dsw-alias-button-floating-fill: var(--eva-panel3);
  --dsw-alias-button-floating-hover: var(--eva-panel2);
  --dsw-alias-button-ghost-active-fill: var(--eva-panel2);
  --dsw-alias-button-ghost-active-hover: var(--eva-panel3);
  --dsw-alias-button-ghost-active-border: var(--eva-accent);
  --dsw-alias-button-contrast-fill: var(--eva-ink);
  --dsw-alias-button-info-fill: var(--eva-accent-fill);
  --dsw-alias-button-info-hover: color-mix(in srgb, var(--eva-accent-fill) 84%, var(--eva-ink));
  --dsw-alias-card-fill: var(--eva-panel);
  --dsw-alias-card-fill-hover: var(--eva-panel3);
  --dsw-alias-card-tile-fill: var(--eva-panel);
  --dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--eva-accent) 13%, transparent);
  --dsw-alias-interactive-bg-active: color-mix(in srgb, var(--eva-accent) 20%, transparent);
  --dsw-alias-interactive-bg-hover-solid: var(--eva-panel2);
  --dsw-alias-interactive-bg-hover-danger: color-mix(in srgb, var(--eva-alert) 15%, transparent);
  --dsw-alias-interactive-bg-hover-accent: color-mix(in srgb, var(--eva-accent) 18%, transparent);
  --dsw-alias-link: var(--eva-data);
  --dsw-alias-markdown-code-block: var(--eva-panel);
  --dsw-alias-markdown-code-block-banner: var(--eva-panel2);
  --dsw-alias-markdown-inline-code: var(--eva-panel2);
  --dsw-alias-markdown-tag: var(--eva-panel2);
  --dsw-alias-markdown-citation: var(--eva-panel2);
  --dsw-alias-markdown-placeholder: var(--eva-panel2);
  --dsw-alias-markdown-code-segment-selected: var(--eva-panel3);
  --dsw-alias-markdown-code-segment-unselected: var(--eva-panel2);
  --dsw-alias-scrollbar-bg-l1: color-mix(in srgb, var(--eva-accent) 26%, transparent);
  --dsw-alias-scrollbar-bg-l2: color-mix(in srgb, var(--eva-accent) 26%, transparent);
  --dsw-alias-scrollbar-hover-l1: color-mix(in srgb, var(--eva-accent) 56%, transparent);
  --dsw-alias-scrollbar-hover-l2: color-mix(in srgb, var(--eva-accent) 56%, transparent);
  --dsw-alias-state-error-primary: var(--eva-alert);
  --dsw-alias-state-error-secondary: color-mix(in srgb, var(--eva-alert) 70%, var(--eva-paper));
  --dsw-alias-state-success-primary: var(--eva-ok);
  --dsw-alias-state-success-secondary: color-mix(in srgb, var(--eva-ok) 72%, var(--eva-paper));
  --dsw-alias-state-success-tertiary: color-mix(in srgb, var(--eva-ok) 14%, transparent);
  --dsw-alias-state-warn-primary: var(--eva-accent-3);
  --dsw-alias-state-warn-secondary: color-mix(in srgb, var(--eva-accent-3) 76%, var(--eva-paper));
  --dsw-alias-state-warn-tertiary: color-mix(in srgb, var(--eva-accent-3) 14%, transparent);
  --dsw-alias-state-warn-label: var(--eva-warn-text);
  --dsw-alias-state-done-primary: var(--eva-data);
  --dsw-alias-state-business-primary: var(--eva-data);
  --dsw-alias-state-business-tertiary: color-mix(in srgb, var(--eva-data) 14%, transparent);
  --dsw-alias-state-idle-primary: var(--eva-ink3);
  --dsw-alias-hovercard-bg: var(--eva-panel3);
  --dsw-alias-hovercard-label-primary: var(--eva-ink);
  --dsw-alias-hovercard-label-secondary: var(--eva-ink2);
  --dsw-alias-hovercard-label-tertiary: var(--eva-ink3);
  --dsw-alias-hovercard-state-done: var(--eva-data);
  --dsw-alias-hovercard-state-error: var(--eva-alert);
  --dsw-alias-toast-bg: var(--eva-panel3);
  --dsw-alias-toast-action: var(--eva-accent);
  --dsw-alias-settings-card-fill: var(--eva-panel);
  --dsw-alias-settings-card-stroke: var(--eva-line);
  --dsw-alias-switch-thumb: var(--eva-paper);
  --dsw-alias-chart-messages: var(--eva-accent);
  --dsw-alias-chart-system: var(--eva-accent-2);
  --dsw-alias-chart-tools: var(--eva-accent-3);
  --dsw-alias-bg-mask-1: rgba(0, 0, 0, 0.36);
  --dsw-alias-bg-mask-2: rgba(0, 0, 0, 0.2);
  --dsw-alias-bg-mask-3: rgba(0, 0, 0, 0.6);
  --dsw-alias-bg-mask-drop: color-mix(in srgb, var(--eva-paper) 82%, transparent);
  --dsw-alias-markdown-document-selection: color-mix(in srgb, var(--eva-accent) 34%, transparent);
  --dsw-alias-illustration-surface: var(--eva-panel2);
  --dsw-alias-illustration-background: var(--eva-panel);
  --dsw-alias-illustration-backing: var(--eva-line-strong);
  --dsw-alias-illustration-detail: var(--eva-line-strong);
  --dsw-alias-code-diff-added: color-mix(in srgb, var(--eva-ok) 14%, transparent);
  --dsw-alias-code-diff-deleted: color-mix(in srgb, var(--eva-alert) 14%, transparent);
  --dsw-static-amber-400: var(--eva-accent-3);
  --dsw-static-amber-500: var(--eva-accent-3);
  --dsw-static-amber-600: var(--eva-accent-3);
  --dsw-static-red-400: var(--eva-alert);
  --dsw-static-red-500: var(--eva-alert);
  --dsw-static-red-600: var(--eva-alert);
  --dsw-static-blue-450: var(--eva-data);
  --dsw-static-blue-500: var(--eva-data);
  --dsw-static-deepseek-500: var(--eva-accent-2);
  --dsw-static-green-500: var(--eva-ok);
  --dsw-static-green-400: var(--eva-ok);
  --dsw-static-violet-400: var(--eva-accent-2);
  --dsw-static-violet-600: var(--eva-accent-2);
  --dsw-specific-sidebar-fill: linear-gradient(180deg, color-mix(in srgb, var(--eva-accent-2) 14%, var(--eva-panel)), var(--eva-panel));
  --dsw-specific-sidebar-tint: transparent;
  --dsw-specific-sidebar-wash-top: transparent;
  --dsw-specific-sidebar-wash-bottom: transparent;
  --dsw-specific-sidebar-wash-top-clear: transparent;
  --dsw-specific-sidebar-wash-bottom-clear: transparent;
  --dsw-specific-sidebar-glass-fill: color-mix(in srgb, var(--eva-paper) 64%, transparent);
  --dsw-specific-sidebar-glass-hover: color-mix(in srgb, var(--eva-paper) 34%, transparent);
  --dsw-specific-sidebar-glass-collapsed-fill: transparent;
  --dsw-specific-sidebar-nav-item-active: color-mix(in srgb, var(--eva-accent-2) 22%, var(--eva-panel2));
  --dsw-specific-sidebar-nav-item-active-accent: color-mix(in srgb, var(--eva-accent) 28%, transparent);
  --dsw-specific-bubble: color-mix(in srgb, var(--eva-accent-2) 14%, var(--eva-panel));
  --dsw-specific-bubble-highlight: color-mix(in srgb, var(--eva-accent) 22%, var(--eva-panel));
  --dsw-specific-menu: color-mix(in srgb, var(--eva-panel3) 96%, transparent);
  --dsw-specific-input-major: var(--eva-panel);
  --dsw-specific-selector: var(--eva-panel2);
  --dsw-specific-tip: var(--eva-panel2);
  --dsw-specific-login-input: var(--eva-panel2);
  --dsw-specific-file-upload-track: var(--eva-panel2);
  background-color: var(--eva-paper);
  color: var(--eva-ink);
}

/* ============ 02 · type, selection, focus, controls ============ */
html body[data-dsh-eva] ::selection {
  background: var(--eva-accent-fill);
  color: var(--eva-accent-on);
}
html body[data-dsh-eva] :focus-visible {
  outline-color: var(--eva-accent);
}
html body[data-dsh-eva] ::-webkit-scrollbar-thumb {
  border-radius: 0;
}
html body[data-dsh-eva] :where(input, textarea, [contenteditable="true"]) {
  caret-color: var(--eva-accent);
}
html body[data-dsh-eva] :where(a) {
  text-underline-offset: 3px;
  text-decoration-thickness: 1px;
}
html body[data-dsh-eva] :where(code, kbd, samp, pre) {
  font-variant-ligatures: none;
}
html body[data-dsh-eva] :where(kbd) {
  border: 1px solid var(--eva-accent);
  border-bottom-width: 2px;
  border-radius: 2px;
  padding: 0 5px;
  background: var(--eva-panel2);
  font-family: var(--eva-font-mono);
  font-size: 0.86em;
  letter-spacing: 0.05em;
}
html body[data-dsh-eva] :where(hr) {
  border: 0;
  height: 2px;
  background: linear-gradient(
    90deg,
    var(--eva-accent) 0 28px,
    transparent 28px 34px,
    var(--eva-accent-2) 34px calc(100% - 34px),
    transparent calc(100% - 34px) calc(100% - 28px),
    var(--eva-accent-3) calc(100% - 28px) 100%
  );
}

/* ============ 03 · host surfaces (EVA-01 ENTRY PLUG console & NERV dossier) ============ */
html body[data-dsh-eva] [data-composer-card] {
  position: relative;
  --eva-corner: var(--eva-accent);
  --eva-tick-line: color-mix(in srgb, var(--eva-accent-2) 78%, transparent);
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 72%, var(--eva-line-strong));
  border-radius: 3px;
  background-color: var(--eva-panel);
  background-image:
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    repeating-linear-gradient(135deg, color-mix(in srgb, var(--eva-accent) 76%, transparent) 0 6px, color-mix(in srgb, var(--eva-accent-2) 42%, transparent) 6px 12px),
    repeating-linear-gradient(90deg, var(--eva-tick-line) 0 2px, transparent 2px 6px, var(--eva-tick-line) 6px 8px, transparent 8px 44px),
    linear-gradient(160deg, color-mix(in srgb, var(--eva-accent-2) 16%, transparent) 0%, transparent 45%, color-mix(in srgb, var(--eva-accent) 8%, transparent) 100%);
  background-size:
    18px 2.5px, 2.5px 18px,
    18px 2.5px, 2.5px 18px,
    18px 2.5px, 2.5px 18px,
    18px 2.5px, 2.5px 18px,
    calc(100% - 38px) 4px,
    calc(100% - 42px) 3px,
    100% 100%;
  background-position:
    left top, left top,
    right top, right top,
    left bottom, left bottom,
    right bottom, right bottom,
    center top,
    center bottom,
    center center;
  background-repeat: no-repeat;
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--eva-accent) 30%, transparent),
    inset 0 0 0 1px color-mix(in srgb, var(--eva-accent-2) 30%, transparent),
    0 0 28px color-mix(in srgb, var(--eva-accent-2) 18%, transparent),
    0 12px 34px rgba(0, 0, 0, 0.42);
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}
html body[data-dsh-eva] [data-composer-card]::before {
  content: "EVA-01 // ENTRY PLUG · LCL LINK";
  position: absolute;
  top: -17px;
  left: 8px;
  padding: 1px 11px 1px 8px;
  background: var(--eva-panel2);
  border: 1px solid color-mix(in srgb, var(--eva-accent) 75%, var(--eva-accent-2));
  border-bottom: 0;
  font-family: var(--eva-font-mono);
  font-size: 8.5px;
  font-weight: 800;
  letter-spacing: 0.2em;
  color: var(--eva-accent);
  pointer-events: none;
  line-height: 1.4;
  clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 100%, 0 100%);
}
html body[data-dsh-eva] [data-composer-card]::after {
  content: "SYNC 400% // MAGI-OK";
  position: absolute;
  top: -16px;
  right: 10px;
  padding: 1px 6px;
  font-family: var(--eva-font-mono);
  font-size: 8px;
  font-weight: 800;
  letter-spacing: 0.18em;
  color: var(--eva-accent-3);
  opacity: 0.9;
  pointer-events: none;
  line-height: 1.4;
}
html body[data-dsh-eva] [data-composer-card]:focus-within {
  --eva-tick-line: var(--eva-accent);
  border-color: var(--eva-accent);
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--eva-accent) 50%, transparent),
    0 0 0 1px color-mix(in srgb, var(--eva-accent) 36%, transparent),
    0 0 34px color-mix(in srgb, var(--eva-accent) 34%, transparent),
    0 14px 38px rgba(0, 0, 0, 0.48);
}
html body[data-dsh-eva] [data-composer-card]:focus-within::before {
  background: var(--eva-accent-fill);
  color: var(--eva-accent-on);
  border-color: var(--eva-accent);
  box-shadow: var(--eva-glow);
}

html body[data-dsh-eva] [data-conversation-scroll] {
  scrollbar-color: color-mix(in srgb, var(--eva-accent) 44%, transparent) transparent;
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(h1, h2, h3, h4, h5, h6) {
  font-family: var(--eva-font-display);
  font-weight: 900;
  letter-spacing: -0.01em;
  color: var(--eva-ink);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] h1 {
  padding-bottom: 7px;
  border-bottom: 2px solid transparent;
  border-image: var(--eva-grad) 1;
  text-shadow: var(--eva-title-glow);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] h2 {
  padding: 4px 12px;
  border-left: 4px solid var(--eva-accent);
  border-top: 1px solid color-mix(in srgb, var(--eva-accent-2) 38%, transparent);
  background: linear-gradient(90deg, color-mix(in srgb, var(--eva-accent-2) 20%, transparent), color-mix(in srgb, var(--eva-accent) 9%, transparent) 42%, transparent 82%);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] h3 {
  font-size: 1.04em;
  letter-spacing: 0.04em;
  padding-left: 9px;
  border-left: 2.5px solid var(--eva-accent-3);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] blockquote {
  position: relative;
  border: 1px solid color-mix(in srgb, var(--eva-alert) 42%, var(--eva-line));
  border-left: 5px solid var(--eva-alert);
  padding: 8px 14px;
  background:
    repeating-linear-gradient(
      135deg,
      color-mix(in srgb, var(--eva-alert) 8%, transparent) 0 8px,
      transparent 8px 16px
    ),
    color-mix(in srgb, var(--eva-panel2) 76%, transparent);
  color: var(--eva-ink2);
  font-style: normal;
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :not(pre) > code {
  border: 1px solid color-mix(in srgb, var(--eva-accent) 42%, var(--eva-line));
  border-radius: 2px;
  padding: 0.08em 0.36em;
  font-size: 0.91em;
  font-family: var(--eva-font-mono);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] pre {
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 52%, var(--eva-line-strong));
  border-left: 3.5px solid var(--eva-accent);
  border-radius: 2px;
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--eva-accent) 20%, transparent),
    0 4px 20px rgba(0, 0, 0, 0.32);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(table) {
  border-collapse: collapse;
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 56%, var(--eva-line-strong));
  font-variant-numeric: tabular-nums;
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(th) {
  font-family: var(--eva-font-mono);
  font-size: 0.8em;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--eva-ink);
  background: color-mix(in srgb, var(--eva-accent-2) 24%, var(--eva-panel2));
  border-color: var(--eva-line-strong);
  border-bottom: 2px solid var(--eva-accent);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(td) {
  border-color: var(--eva-line);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(tbody tr:nth-child(even)) {
  background: color-mix(in srgb, var(--eva-accent-2) 8%, transparent);
}
html body[data-dsh-eva] [data-chat-flow] [data-message-bubble] {
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 58%, var(--eva-line));
  border-left: 4px solid var(--eva-accent);
  border-radius: 2px 5px 5px 2px;
  background: linear-gradient(135deg, color-mix(in srgb, var(--eva-accent-2) 20%, var(--eva-panel)), color-mix(in srgb, var(--eva-accent) 7%, var(--eva-panel)));
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--eva-accent) 24%, transparent),
    0 3px 16px rgba(0, 0, 0, 0.26);
}
html body[data-dsh-eva] [data-chat-flow] [data-message-bubble]:focus-visible {
  outline: 1px solid var(--eva-accent);
  outline-offset: 2px;
}

/* ============ 04 · live ambient HUD overlay (60fps Canvas + EVA-01 Pylons + Honeycomb) ============ */
html body[data-dsh-eva] .eva-hud {
  position: fixed;
  inset: 0;
  z-index: 30;
  pointer-events: none;
  overflow: hidden;
  font-family: var(--eva-font-mono);
  color: var(--eva-ink);
  contain: layout paint;
}
html body[data-dsh-eva] .eva-hud__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  transition: opacity 0.25s ease;
}
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__canvas,
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__scan,
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__grain,
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__sweep,
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__vignette,
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__halftone {
  opacity: 0;
}
html body[data-dsh-eva] .eva-hud__aura {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
}
html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="unit01"] .eva-hud__aura {
  opacity: 1;
  background:
    radial-gradient(50% 60% at 0% 8%, rgba(132, 62, 245, 0.26) 0%, transparent 70%),
    radial-gradient(48% 58% at 100% 92%, rgba(82, 255, 59, 0.16) 0%, transparent 70%),
    radial-gradient(38% 44% at 100% 6%, rgba(255, 140, 26, 0.12) 0%, transparent 68%);
}
html body[data-dsh-eva] .eva-hud__hex {
  position: absolute;
  inset: 0;
  opacity: var(--eva-hex-opacity);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath d='M28 0L56 16.33V49L28 65.33L0 49V16.33Z M28 98L56 81.67V49 M0 49V81.67L28 98' fill='none' stroke='%2352ff3b' stroke-opacity='0.8' stroke-width='1'/%3E%3C/svg%3E");
  background-size: 46px 80px;
  mask-image: radial-gradient(90% 82% at 50% 48%, transparent 44%, rgba(0, 0, 0, 0.56) 72%, #000 100%);
  transition: opacity 0.28s ease;
}
html body[data-dsh-eva][data-eva-variant="eoe"] .eva-hud__hex {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath d='M28 0L56 16.33V49L28 65.33L0 49V16.33Z M28 98L56 81.67V49 M0 49V81.67L28 98' fill='none' stroke='%23ffac1e' stroke-opacity='0.8' stroke-width='1'/%3E%3C/svg%3E");
}
html body[data-dsh-eva][data-eva-variant="roe"] .eva-hud__hex {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath d='M28 0L56 16.33V49L28 65.33L0 49V16.33Z M28 98L56 81.67V49 M0 49V81.67L28 98' fill='none' stroke='%23b884ff' stroke-opacity='0.84' stroke-width='1'/%3E%3C/svg%3E");
}
html body[data-dsh-eva][data-eva-variant="eva05"] .eva-hud__hex {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath d='M28 0L56 16.33V49L28 65.33L0 49V16.33Z M28 98L56 81.67V49 M0 49V81.67L28 98' fill='none' stroke='%23ffd44a' stroke-opacity='0.82' stroke-width='1'/%3E%3C/svg%3E");
}
html body[data-dsh-eva][data-eva-alert="on"] .eva-hud__hex {
  opacity: 0.34;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath d='M28 0L56 16.33V49L28 65.33L0 49V16.33Z M28 98L56 81.67V49 M0 49V81.67L28 98' fill='none' stroke='%23ff261b' stroke-opacity='0.95' stroke-width='1.2'/%3E%3C/svg%3E");
}
html body[data-dsh-eva] .eva-hud__pylon {
  position: absolute;
  top: 40px;
  bottom: 44px;
  width: 7px;
  opacity: 0.9;
}
html body[data-dsh-eva] .eva-hud__pylon--left {
  left: 0;
  background: linear-gradient(
    to bottom,
    var(--eva-accent-2) 0 18%,
    var(--eva-accent) 18% 32%,
    transparent 32% 35%,
    var(--eva-accent-2) 35% 74%,
    var(--eva-accent-3) 74% 86%,
    var(--eva-accent) 86% 100%
  );
  clip-path: polygon(0 0, 100% 10px, 100% calc(100% - 10px), 0 100%);
}
html body[data-dsh-eva] .eva-hud__pylon--right {
  right: 0;
  background: linear-gradient(
    to bottom,
    var(--eva-accent-3) 0 14%,
    var(--eva-accent) 14% 28%,
    transparent 28% 31%,
    var(--eva-accent-2) 31% 76%,
    var(--eva-accent) 76% 100%
  );
  clip-path: polygon(0 10px, 100% 0, 100% 100%, 0 calc(100% - 10px));
}
html body[data-dsh-eva][data-ds-dark-theme] .eva-hud__pylon {
  box-shadow: var(--eva-glow);
}
html body[data-dsh-eva] .eva-hud__scan {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.22) 0,
    rgba(0, 0, 0, 0.22) 1px,
    transparent 1px,
    transparent 3px
  );
  opacity: 0.06;
  mask-image: linear-gradient(to bottom, #000 0 76%, transparent 95%);
  transition: opacity 0.2s ease;
}
html body[data-dsh-eva][data-ds-dark-theme] .eva-hud__scan { opacity: 0.12; }
html body[data-dsh-eva] .eva-hud__grain {
  position: absolute;
  inset: 0;
  opacity: 0.035;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E");
  transition: opacity 0.2s ease;
}
html body[data-dsh-eva] .eva-hud__vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(130% 100% at 50% 45%, transparent 60%, rgba(0, 0, 0, 0.16) 100%);
  transition: opacity 0.2s ease;
}
html body[data-dsh-eva][data-ds-dark-theme] .eva-hud__vignette {
  background: radial-gradient(130% 100% at 50% 45%, transparent 50%, rgba(0, 0, 0, 0.42) 100%);
}
html body[data-dsh-eva][data-eva-alert="on"] .eva-hud__vignette {
  background: radial-gradient(120% 95% at 50% 48%, transparent 45%, rgba(255, 24, 16, 0.36) 100%);
  animation: eva-alert-vignette 1.8s ease-in-out infinite;
}
html body[data-dsh-eva] .eva-hud__halftone {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.28s ease;
}
html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="eva05"] .eva-hud__halftone {
  opacity: 0.36;
  background:
    radial-gradient(circle at 2px 2px, rgba(255, 196, 48, 0.55) 1.3px, transparent 1.7px) 0 0 / 12px 12px,
    radial-gradient(circle at 8px 8px, rgba(255, 108, 28, 0.44) 1.3px, transparent 1.7px) 0 0 / 12px 12px;
  mask-image: radial-gradient(108% 92% at 50% 50%, transparent 54%, #000 100%);
}
html body[data-dsh-eva] .eva-hud__sweep {
  position: absolute;
  left: 0;
  right: 0;
  height: 22vh;
  background: linear-gradient(to bottom, transparent, color-mix(in srgb, var(--eva-accent) 11%, transparent), transparent);
  animation: eva-sweep 14s linear infinite;
  opacity: 0.42;
  mask-image: linear-gradient(to bottom, #000 0 72%, transparent 94%);
  transition: opacity 0.2s ease;
}
html body[data-dsh-eva] .eva-hud__frame {
  position: absolute;
  inset: 5px 5px 34px 5px;
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 38%, var(--eva-line));
}
html body[data-dsh-eva] .eva-hud__topbar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--eva-grad);
  opacity: 0.95;
}
html body[data-dsh-eva][data-eva-alert="on"] .eva-hud__topbar {
  height: 6px;
  background: repeating-linear-gradient(135deg, #ff261b 0 12px, #090202 12px 24px);
  box-shadow: 0 0 20px rgba(255, 38, 27, 0.78);
}
html body[data-dsh-eva] .eva-hud__top-ticks {
  position: absolute;
  top: 4px;
  left: 38px;
  right: 38px;
  height: 7px;
  opacity: 0.6;
  background:
    repeating-linear-gradient(90deg, var(--eva-tick) 0 2px, transparent 2px 6px, var(--eva-tick) 6px 8px, transparent 8px 80px) left top / 100% 3px no-repeat,
    repeating-linear-gradient(90deg, transparent 0 3px, var(--eva-accent-3) 3px 5px, transparent 5px 80px) left 4px / 100% 3px no-repeat;
}
html body[data-dsh-eva][data-ds-dark-theme] .eva-hud__top-ticks {
  opacity: 0.88;
  filter: drop-shadow(0 0 4px color-mix(in srgb, var(--eva-tick) 78%, transparent));
}
html body[data-dsh-eva] .eva-hud__corner {
  position: absolute;
  width: 26px;
  height: 26px;
  color: var(--eva-accent);
  opacity: 0.95;
}
html body[data-dsh-eva][data-ds-dark-theme] .eva-hud__corner {
  filter: drop-shadow(0 0 7px color-mix(in srgb, var(--eva-accent) 80%, transparent));
}
html body[data-dsh-eva] .eva-hud__corner--tl { top: 8px; left: 10px; border-top: 2.5px solid currentColor; border-left: 2.5px solid currentColor; }
html body[data-dsh-eva] .eva-hud__corner--tr { top: 8px; right: 10px; border-top: 2.5px solid currentColor; border-right: 2.5px solid currentColor; }
html body[data-dsh-eva] .eva-hud__corner--bl { left: 10px; bottom: 37px; border-bottom: 2.5px solid currentColor; border-left: 2.5px solid currentColor; }
html body[data-dsh-eva] .eva-hud__corner--br { right: 10px; bottom: 37px; border-bottom: 2.5px solid currentColor; border-right: 2.5px solid currentColor; }
html body[data-dsh-eva] .eva-hud__ruler {
  position: absolute;
  top: 54px;
  bottom: 62px;
  left: 8px;
  width: 11px;
  opacity: 0.62;
  background:
    repeating-linear-gradient(to bottom, color-mix(in srgb, var(--eva-tick) 66%, transparent) 0 1px, transparent 1px 8px) left / 5px 100% no-repeat,
    repeating-linear-gradient(to bottom, var(--eva-accent) 0 1.5px, transparent 1.5px 40px) left / 11px 100% no-repeat;
}
html body[data-dsh-eva] .eva-hud__ruler--right {
  left: auto;
  right: 8px;
  background:
    repeating-linear-gradient(to bottom, color-mix(in srgb, var(--eva-tick) 66%, transparent) 0 1px, transparent 1px 8px) right / 5px 100% no-repeat,
    repeating-linear-gradient(to bottom, var(--eva-accent) 0 1.5px, transparent 1.5px 40px) right / 11px 100% no-repeat;
}
html body[data-dsh-eva] .eva-hud__telemetry {
  position: absolute;
  right: 22px;
  bottom: 46px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  font-size: 8.5px;
  font-weight: 800;
  letter-spacing: 0.22em;
  color: var(--eva-ink3);
  opacity: 0.82;
}
html body[data-dsh-eva] .eva-hud__telemetry-accent {
  color: var(--eva-accent);
  text-shadow: var(--eva-glow);
}

/* ============ 05 · CINEMATIC 3D CANVAS EVA-01 LAUNCH STAGE (inspired by jarvis_start_up) ============ */
html body[data-dsh-eva] .eva-boot {
  position: fixed;
  inset: 0;
  z-index: 80;
  pointer-events: auto;
  overflow: hidden;
  background: #04020a;
  color: #f4f2ff;
  font-family: var(--eva-font-mono);
  user-select: none;
  transition: opacity 0.55s cubic-bezier(0.22, 0.8, 0.2, 1), transform 0.55s cubic-bezier(0.22, 0.8, 0.2, 1);
}
html body[data-dsh-eva] .eva-boot.is-exiting {
  opacity: 0;
  transform: scale(1.03);
  pointer-events: none;
}
html body[data-dsh-eva] .eva-boot__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
/* Armored Entry Plug blast shutters parting on launch */
html body[data-dsh-eva] .eva-boot__shutter {
  position: absolute;
  left: 0;
  right: 0;
  height: 50%;
  z-index: 30;
  background:
    repeating-linear-gradient(135deg, rgba(82, 255, 59, 0.08) 0 14px, transparent 14px 28px),
    linear-gradient(180deg, #0b0618, #04020a);
  pointer-events: none;
}
html body[data-dsh-eva] .eva-boot__shutter--top {
  top: 0;
  border-bottom: 2px solid var(--eva-accent);
  box-shadow: 0 4px 24px color-mix(in srgb, var(--eva-accent) 65%, transparent);
  animation: eva-shutter-top 0.85s cubic-bezier(0.75, 0, 0.2, 1) 0.12s forwards;
}
html body[data-dsh-eva] .eva-boot__shutter--bot {
  bottom: 0;
  border-top: 2px solid var(--eva-accent);
  box-shadow: 0 -4px 24px color-mix(in srgb, var(--eva-accent) 65%, transparent);
  animation: eva-shutter-bot 0.85s cubic-bezier(0.75, 0, 0.2, 1) 0.12s forwards;
}
/* Top & bottom hazard caution trim */
html body[data-dsh-eva] .eva-boot__hazard-top,
html body[data-dsh-eva] .eva-boot__hazard-bot {
  position: absolute;
  left: 0;
  right: 0;
  height: 6px;
  z-index: 10;
  background: repeating-linear-gradient(135deg, var(--eva-accent) 0 12px, #05030b 12px 22px, var(--eva-accent-3) 22px 28px, #05030b 28px 38px);
  opacity: 0.92;
}
html body[data-dsh-eva] .eva-boot__hazard-top { top: 0; }
html body[data-dsh-eva] .eva-boot__hazard-bot { bottom: 0; }

/* Boot header bar */
html body[data-dsh-eva] .eva-boot__top {
  position: absolute;
  top: 18px;
  left: 26px;
  right: 26px;
  z-index: 12;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
html body[data-dsh-eva] .eva-boot__brand {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
html body[data-dsh-eva] .eva-boot__brand b {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.34em;
  color: #f4f2ff;
  text-shadow: var(--eva-glow-2);
}
html body[data-dsh-eva] .eva-boot__brand span {
  font-size: 9.5px;
  letter-spacing: 0.24em;
  color: var(--eva-accent);
}
html body[data-dsh-eva] .eva-boot__stats {
  display: flex;
  align-items: center;
  gap: 18px;
}
html body[data-dsh-eva] .eva-boot__stat {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}
html body[data-dsh-eva] .eva-boot__stat b {
  font-size: 8.5px;
  letter-spacing: 0.24em;
  color: rgba(207, 200, 236, 0.65);
}
html body[data-dsh-eva] .eva-boot__stat i {
  font-style: normal;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.14em;
  color: var(--eva-accent);
  text-shadow: var(--eva-glow);
}
html body[data-dsh-eva] .eva-boot__skip {
  -webkit-appearance: none;
  appearance: none;
  padding: 5px 14px;
  border: 1px solid var(--eva-accent);
  background: color-mix(in srgb, var(--eva-accent) 16%, rgba(8, 4, 20, 0.78));
  color: var(--eva-accent);
  font: inherit;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.24em;
  cursor: pointer;
  clip-path: polygon(0 0, calc(100% - 7px) 0, 100% 100%, 0 100%);
  transition: background-color 0.14s ease, color 0.14s ease, box-shadow 0.14s ease;
}
html body[data-dsh-eva] .eva-boot__skip:hover {
  background: var(--eva-accent-fill);
  color: var(--eva-accent-on);
  box-shadow: var(--eva-glow);
}

/* 3D Perspective Entry Plug Cockpit Wing Panels */
html body[data-dsh-eva] .eva-boot__wing {
  position: absolute;
  top: 50%;
  z-index: 10;
  width: 236px;
  padding: 14px 16px;
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 58%, transparent);
  background: linear-gradient(160deg, rgba(18, 11, 38, 0.72), rgba(7, 4, 16, 0.82));
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--eva-accent) 30%, transparent),
    0 12px 34px rgba(0, 0, 0, 0.55);
  pointer-events: none;
  animation: eva-wing-in 0.75s cubic-bezier(0.22, 0.8, 0.2, 1) 0.35s both;
}
html body[data-dsh-eva] .eva-boot__wing--left {
  left: clamp(18px, 3vw, 48px);
  transform: translateY(-54%) perspective(900px) rotateY(16deg);
  border-left: 3px solid var(--eva-accent);
}
html body[data-dsh-eva] .eva-boot__wing--right {
  right: clamp(18px, 3vw, 48px);
  transform: translateY(-54%) perspective(900px) rotateY(-16deg);
  border-right: 3px solid var(--eva-accent-3);
}
html body[data-dsh-eva] .eva-boot__wing-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid color-mix(in srgb, var(--eva-accent-2) 40%, transparent);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.2em;
  color: var(--eva-accent);
}
html body[data-dsh-eva] .eva-boot__tel-row {
  margin-bottom: 10px;
}
html body[data-dsh-eva] .eva-boot__tel-meta {
  display: flex;
  justify-content: space-between;
  font-size: 8.5px;
  letter-spacing: 0.16em;
  color: rgba(235, 230, 255, 0.82);
  margin-bottom: 4px;
}
html body[data-dsh-eva] .eva-boot__tel-meta i {
  font-style: normal;
  color: var(--eva-accent-3);
  font-weight: 800;
}
html body[data-dsh-eva] .eva-boot__tel-track {
  height: 4px;
  background: rgba(160, 102, 255, 0.18);
  overflow: hidden;
}
html body[data-dsh-eva] .eva-boot__tel-fill {
  height: 100%;
  background: var(--eva-grad);
  box-shadow: var(--eva-glow);
  transition: width 0.25s ease-out;
}
html body[data-dsh-eva] .eva-boot__eq {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  align-items: end;
  gap: 3px;
  height: 22px;
  margin-top: 10px;
}
html body[data-dsh-eva] .eva-boot__eq span {
  display: block;
  background: var(--eva-accent);
  box-shadow: var(--eva-glow);
  animation: eva-eq 1.1s ease-in-out infinite alternate;
}
html body[data-dsh-eva] .eva-boot__eq span:nth-child(odd) { background: var(--eva-accent-2); animation-duration: 0.85s; }
html body[data-dsh-eva] .eva-boot__eq span:nth-child(3n) { animation-delay: 0.2s; }
html body[data-dsh-eva] .eva-boot__eq span:nth-child(4n) { animation-delay: 0.45s; }

/* Right wing MAGI Matrix cells */
html body[data-dsh-eva] .eva-boot__matrix {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin-bottom: 12px;
}
html body[data-dsh-eva] .eva-boot__mcell {
  padding: 5px 4px;
  text-align: center;
  font-size: 8.5px;
  font-weight: 800;
  letter-spacing: 0.12em;
  border: 1px solid rgba(160, 102, 255, 0.32);
  color: rgba(207, 200, 236, 0.55);
  background: rgba(12, 7, 26, 0.6);
  transition: border-color 0.25s ease, color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease;
}
html body[data-dsh-eva] .eva-boot__mcell.is-lit {
  border-color: var(--eva-accent);
  color: var(--eva-accent);
  background: color-mix(in srgb, var(--eva-accent) 16%, rgba(12, 7, 26, 0.8));
  box-shadow: var(--eva-glow);
}
html body[data-dsh-eva] .eva-boot__hexcode {
  font-size: 8.5px;
  line-height: 1.55;
  letter-spacing: 0.14em;
  color: rgba(207, 200, 236, 0.72);
  text-align: right;
}

/* Center Dramatic Title Overlay (sits cleanly below the 3D A.T. Field Core) */
html body[data-dsh-eva] .eva-boot__center {
  position: absolute;
  left: 50%;
  bottom: 13vh;
  transform: translateX(-50%);
  z-index: 12;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: min(92vw, 760px);
  pointer-events: none;
}
html body[data-dsh-eva] .eva-boot__ep {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.42em;
  color: var(--eva-accent-3);
  margin-bottom: 6px;
}
html body[data-dsh-eva] .eva-boot__title {
  font-family: var(--eva-font-display);
  font-weight: 900;
  font-size: clamp(34px, 5.4vw, 68px);
  line-height: 0.96;
  letter-spacing: 0.14em;
  color: #f6f4ff;
  transform: scaleX(0.84);
  text-shadow: var(--eva-title-glow);
}
html body[data-dsh-eva] .eva-boot__phase {
  margin-top: 8px;
  font-size: clamp(11px, 1.1vw, 14px);
  font-weight: 800;
  letter-spacing: 0.34em;
  color: var(--eva-accent);
  text-shadow: var(--eva-glow);
}
html body[data-dsh-eva] .eva-boot__sub {
  margin-top: 5px;
  font-size: 11px;
  letter-spacing: 0.22em;
  color: rgba(215, 208, 240, 0.8);
}
html body[data-dsh-eva] .eva-boot__enter {
  margin-top: 14px;
  pointer-events: auto;
  -webkit-appearance: none;
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 22px;
  border: 1px solid var(--eva-accent);
  background: color-mix(in srgb, var(--eva-accent) 18%, rgba(8, 4, 20, 0.82));
  color: var(--eva-accent);
  font: inherit;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.28em;
  cursor: pointer;
  clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
  box-shadow: var(--eva-glow);
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s ease;
}
html body[data-dsh-eva] .eva-boot__enter:hover {
  background: var(--eva-accent-fill);
  color: var(--eva-accent-on);
  transform: translateY(-1px);
}

/* Bottom boot telemetry log + calibrated progress bar */
html body[data-dsh-eva] .eva-boot__bottom {
  position: absolute;
  left: 26px;
  right: 26px;
  bottom: 18px;
  z-index: 12;
  display: grid;
  grid-template-columns: 260px 1fr 220px;
  align-items: end;
  gap: 20px;
  pointer-events: none;
}
html body[data-dsh-eva] .eva-boot__log {
  font-size: 8.5px;
  line-height: 1.55;
  letter-spacing: 0.14em;
  color: rgba(207, 200, 236, 0.72);
}
html body[data-dsh-eva] .eva-boot__log b {
  color: var(--eva-accent);
}
html body[data-dsh-eva] .eva-boot__pmeta {
  display: flex;
  justify-content: space-between;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.22em;
  color: var(--eva-ink2);
  margin-bottom: 6px;
}
html body[data-dsh-eva] .eva-boot__ptrack {
  position: relative;
  height: 5px;
  background: rgba(160, 102, 255, 0.2);
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 55%, transparent);
}
html body[data-dsh-eva] .eva-boot__pfill {
  height: 100%;
  background: var(--eva-grad);
  box-shadow: var(--eva-glow);
  transition: width 0.12s linear;
}
html body[data-dsh-eva] .eva-boot__foot {
  text-align: right;
  font-size: 8.5px;
  line-height: 1.6;
  letter-spacing: 0.2em;
  color: rgba(207, 200, 236, 0.68);
}
html body[data-dsh-eva] .eva-boot__foot b {
  color: var(--eva-accent-3);
}

/* ============ 06 · bottom MAGI operations rail ============ */
html body[data-dsh-eva] .eva-bar {
  box-sizing: border-box;
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  padding: 2px 10px 0;
  overflow: hidden;
  background: linear-gradient(90deg, color-mix(in srgb, var(--eva-accent-2) 16%, var(--eva-paper)), var(--eva-paper) 36%, color-mix(in srgb, var(--eva-accent) 8%, var(--eva-paper)));
  border-top: 1px solid color-mix(in srgb, var(--eva-accent-2) 52%, var(--eva-line-strong));
  font-family: var(--eva-font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--eva-ink2);
  font-variant-numeric: tabular-nums;
  user-select: none;
}
html body[data-dsh-eva] .eva-bar::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 2.5px;
  background: var(--eva-grad);
  opacity: 0.96;
}
html body[data-dsh-eva] .eva-bar__slot {
  -webkit-appearance: none;
  appearance: none;
  position: relative;
  z-index: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 21px;
  margin: 0;
  padding: 0 22px 0 8px;
  cursor: pointer;
  color: var(--eva-accent-on);
  background: transparent;
  border: 0;
  border-radius: 0;
  font: inherit;
  font-weight: 800;
  font-size: 10px;
  letter-spacing: 0.16em;
  transition: filter 0.14s ease;
}
html body[data-dsh-eva] .eva-bar__slot::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--eva-accent-fill);
  clip-path: polygon(0 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
}
html body[data-dsh-eva] .eva-bar__slot::after {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 16px;
  z-index: -1;
  background: repeating-linear-gradient(-45deg, color-mix(in srgb, var(--eva-accent-on) 30%, transparent) 0 3px, transparent 3px 6px);
  clip-path: polygon(4px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
}
html body[data-dsh-eva][data-eva-pulse] .eva-bar::before { animation: eva-charge 0.62s cubic-bezier(0.22, 0.78, 0.2, 1) both; }
html body[data-dsh-eva][data-eva-pulse] .eva-bar__slot { animation: eva-pulse 0.5s ease-out both; }
html body[data-dsh-eva] .eva-bar__slot:hover { filter: brightness(1.14); }
html body[data-dsh-eva] .eva-bar__slot:focus-visible { outline: 2px solid var(--eva-ink); outline-offset: 1px; }
html body[data-dsh-eva] .eva-bar__slot-next { margin-left: 2px; opacity: 0.72; font-size: 9px; line-height: 1; }
html body[data-dsh-eva] .eva-bar__slot-dot { width: 5px; height: 5px; background: currentColor; transform: rotate(45deg); }
html body[data-dsh-eva] .eva-bar__org { color: var(--eva-ink); font-weight: 800; letter-spacing: 0.24em; }
html body[data-dsh-eva] .eva-bar__sep { width: 1px; height: 12px; background: var(--eva-line-strong); }
html body[data-dsh-eva] .eva-bar__magi { display: inline-flex; align-items: center; gap: 4px; }
html body[data-dsh-eva] .eva-bar__cell {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 19px;
  padding: 0 5px;
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 55%, var(--eva-line-strong));
  border-radius: 2px;
  background: var(--eva-panel);
  font-size: 8.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--eva-ink2);
}
html body[data-dsh-eva] .eva-bar__cell-bar {
  width: 8px;
  height: 4px;
  background: var(--eva-accent);
  box-shadow: var(--eva-glow);
  animation: eva-led 3.4s ease-in-out infinite;
}
html body[data-dsh-eva] .eva-bar__cell:nth-child(2) .eva-bar__cell-bar { animation-delay: 0.5s; }
html body[data-dsh-eva] .eva-bar__cell:nth-child(3) .eva-bar__cell-bar { animation-delay: 1s; }
html body[data-dsh-eva] .eva-bar__wave {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 19px;
  padding: 0 6px;
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 55%, var(--eva-line-strong));
  border-radius: 2px;
  background: var(--eva-panel);
  overflow: hidden;
}
html body[data-dsh-eva] .eva-bar__wave-svg { display: block; width: 54px; height: 13px; overflow: hidden; }
html body[data-dsh-eva] .eva-bar__wave-path {
  fill: none;
  stroke: var(--eva-accent);
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: drop-shadow(0 0 3px color-mix(in srgb, var(--eva-accent) 75%, transparent));
  animation: eva-wave-scroll 2.3s linear infinite;
}
html body[data-dsh-eva] .eva-bar__wave-path--sub {
  stroke: var(--eva-accent-2);
  stroke-width: 1.1;
  opacity: 0.78;
  animation: eva-wave-scroll 3.3s linear infinite reverse;
}
html body[data-dsh-eva][data-eva-alert="on"] .eva-bar__wave-path { animation-duration: 0.72s; }
html body[data-dsh-eva] .eva-bar__btn {
  -webkit-appearance: none;
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 19px;
  margin: 0;
  padding: 0 6px;
  cursor: pointer;
  border: 1px solid var(--eva-line-strong);
  border-radius: 2px;
  background: var(--eva-panel);
  color: var(--eva-ink2);
  font: inherit;
  font-size: 8.5px;
  font-weight: 800;
  letter-spacing: 0.14em;
  transition: border-color 0.14s ease, color 0.14s ease, background-color 0.14s ease, box-shadow 0.14s ease;
}
html body[data-dsh-eva] .eva-bar__btn:hover { border-color: var(--eva-accent); color: var(--eva-ink); background: var(--eva-panel2); }
html body[data-dsh-eva] .eva-bar__btn[aria-pressed="true"] { border-color: color-mix(in srgb, var(--eva-accent) 82%, transparent); color: var(--eva-ink); }
html body[data-dsh-eva] .eva-bar__btn--alert { border-color: color-mix(in srgb, var(--eva-alert) 62%, var(--eva-line-strong)); color: var(--eva-alert); }
html body[data-dsh-eva] .eva-bar__btn--alert[aria-pressed="true"] {
  background: var(--eva-alert);
  border-color: var(--eva-alert);
  color: #fff6f5;
  box-shadow: 0 0 14px rgba(255, 38, 27, 0.72);
  animation: eva-led 1.1s ease-in-out infinite;
}
html body[data-dsh-eva] .eva-bar__btn:focus-visible { outline: 1.5px solid var(--eva-accent); outline-offset: 1px; }
html body[data-dsh-eva] .eva-bar__btn-dot { width: 4px; height: 4px; border-radius: 1px; background: var(--eva-ink3); }
html body[data-dsh-eva] .eva-bar__btn[aria-pressed="true"] .eva-bar__btn-dot { background: var(--eva-accent); box-shadow: var(--eva-glow); }
html body[data-dsh-eva] .eva-bar__btn--alert[aria-pressed="true"] .eva-bar__btn-dot { background: #fff6f5; box-shadow: none; }
html body[data-dsh-eva] .eva-bar__spacer { flex: 1 1 auto; min-width: 8px; }
html body[data-dsh-eva] .eva-bar__meter { display: inline-flex; align-items: center; gap: 5px; }
html body[data-dsh-eva] .eva-bar__label { color: var(--eva-ink3); font-size: 8.5px; letter-spacing: 0.2em; white-space: nowrap; }
html body[data-dsh-eva] .eva-bar__active { color: var(--eva-accent); font-weight: 800; letter-spacing: 0.12em; text-shadow: var(--eva-glow); }
html body[data-dsh-eva] .eva-bar__clock { color: var(--eva-ink); font-weight: 700; letter-spacing: 0.12em; }
html body[data-dsh-eva] .eva-bar__zone { color: var(--eva-ink3); letter-spacing: 0.1em; }

/* ============ 07 · EVA-01 brand mark, Hero EVA-01 centerpiece & wordmark ============ */
html body[data-dsh-eva] .eva-mark {
  display: block;
  filter: drop-shadow(0 0 6px color-mix(in srgb, var(--eva-accent) 55%, transparent));
}
html body[data-dsh-eva] .eva-mark__armor {
  fill: color-mix(in srgb, var(--eva-accent-2) 32%, var(--eva-panel));
  stroke: var(--eva-accent-2);
  stroke-width: 1.4;
  stroke-linejoin: miter;
}
html body[data-dsh-eva] .eva-mark__horn { fill: var(--eva-accent-2); stroke: var(--eva-accent); stroke-width: 0.9; }
html body[data-dsh-eva] .eva-mark__eye { fill: var(--eva-accent); filter: drop-shadow(0 0 5px var(--eva-accent)); }
html body[data-dsh-eva] .eva-mark__pylon { fill: var(--eva-accent-3); }
html body[data-dsh-eva] .eva-mark__core { fill: var(--eva-alert); }
html body[data-dsh-eva] .eva-hero-wrap {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
html body[data-dsh-eva] .eva-hero-crest {
  display: block;
  filter:
    drop-shadow(0 0 12px color-mix(in srgb, var(--eva-accent-2) 60%, transparent))
    drop-shadow(0 0 22px color-mix(in srgb, var(--eva-accent) 38%, transparent));
}
html body[data-dsh-eva] .eva-hero-crest__ring-outer {
  fill: none;
  stroke: var(--eva-accent-2);
  stroke-width: 1.2;
  stroke-dasharray: 8 4;
  opacity: 0.9;
  transform-origin: 48px 48px;
  animation: eva-spin-cw 20s linear infinite;
}
html body[data-dsh-eva] .eva-hero-crest__ring-mid {
  fill: none;
  stroke: var(--eva-accent);
  stroke-width: 1.1;
  opacity: 0.78;
  transform-origin: 48px 48px;
  animation: eva-spin-ccw 14s linear infinite;
}
html body[data-dsh-eva] .eva-hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 12px;
  border: 1px solid color-mix(in srgb, var(--eva-accent) 68%, var(--eva-accent-2));
  background: color-mix(in srgb, var(--eva-accent-2) 26%, var(--eva-panel));
  font-family: var(--eva-font-mono);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.24em;
  color: var(--eva-accent);
  text-shadow: var(--eva-glow);
  clip-path: polygon(7px 0, 100% 0, calc(100% - 7px) 100%, 0 100%);
  white-space: nowrap;
}
html body[data-dsh-eva] .eva-wordmark { display: flex; flex-direction: column; gap: 1px; min-width: 0; line-height: 1.15; }
html body[data-dsh-eva] .eva-wordmark__main {
  font-family: var(--eva-font-mono);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.16em;
  color: var(--eva-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
html body[data-dsh-eva] .eva-wordmark__sub {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--eva-font-mono);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--eva-accent);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
html body[data-dsh-eva] .eva-wordmark__sub::before {
  content: "";
  width: 5px;
  height: 5px;
  flex: none;
  background: var(--eva-accent);
  box-shadow: var(--eva-glow);
}

/* ============ 08 · keyframes & responsive ============ */
@keyframes eva-sweep { 0% { transform: translateY(-26vh); } 100% { transform: translateY(112vh); } }
@keyframes eva-charge { 0% { transform: translateX(-100%); } 100% { transform: translateX(0); } }
@keyframes eva-pulse { 0% { filter: brightness(1.6); } 100% { filter: brightness(1); } }
@keyframes eva-led { 0%, 100% { opacity: 1; } 50% { opacity: 0.32; } }
@keyframes eva-alert-vignette { 0%, 100% { opacity: 0.9; } 50% { opacity: 0.36; } }
@keyframes eva-spin-cw { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
@keyframes eva-spin-ccw { 0% { transform: rotate(360deg); } 100% { transform: rotate(0deg); } }
@keyframes eva-wave-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-36px); } }
@keyframes eva-shutter-top { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-102%); opacity: 0.2; } }
@keyframes eva-shutter-bot { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(102%); opacity: 0.2; } }
@keyframes eva-wing-in { 0% { opacity: 0; } 100% { opacity: 1; } }
@keyframes eva-eq { 0% { height: 22%; } 100% { height: 96%; } }

@media (max-width: 1120px) {
  html body[data-dsh-eva] .eva-bar__wave { display: none; }
  html body[data-dsh-eva] .eva-boot__wing { display: none; }
}
@media (max-width: 960px) {
  html body[data-dsh-eva] .eva-bar__magi,
  html body[data-dsh-eva] .eva-hud__telemetry { display: none; }
  html body[data-dsh-eva] .eva-boot__bottom { grid-template-columns: 1fr; }
  html body[data-dsh-eva] .eva-boot__log,
  html body[data-dsh-eva] .eva-boot__foot { display: none; }
}
@media (max-width: 820px) {
  html body[data-dsh-eva] .eva-hud__ruler,
  html body[data-dsh-eva] .eva-hud__pylon,
  html body[data-dsh-eva] .eva-hud__top-ticks { display: none; }
  html body[data-dsh-eva] .eva-bar__meter--active { display: none; }
  html body[data-dsh-eva] [data-composer-card]::after { display: none; }
  html body[data-dsh-eva] .eva-boot__stats { display: none; }
}
@media (max-width: 620px) {
  html body[data-dsh-eva] .eva-bar { gap: 6px; padding: 2px 8px 0; }
  html body[data-dsh-eva] .eva-bar__sep,
  html body[data-dsh-eva] .eva-bar__label,
  html body[data-dsh-eva] .eva-bar__zone,
  html body[data-dsh-eva] .eva-bar__btn--card { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  html body[data-dsh-eva] .eva-hud__sweep,
  html body[data-dsh-eva] .eva-bar__wave-path,
  html body[data-dsh-eva] .eva-bar__wave-path--sub,
  html body[data-dsh-eva] .eva-hero-crest__ring-outer,
  html body[data-dsh-eva] .eva-hero-crest__ring-mid,
  html body[data-dsh-eva] .eva-hud__vignette,
  html body[data-dsh-eva] .eva-bar__cell-bar,
  html body[data-dsh-eva] .eva-bar__btn--alert,
  html body[data-dsh-eva] .eva-boot__eq span { animation: none; }
  html body[data-dsh-eva] .eva-boot__shutter { display: none; }
  html body[data-dsh-eva] [data-composer-card] { transition: none; }
}
`

    /* ------------------------------------------------------------------ *
     * Shared state & RGB palette table for 60fps 3D Canvas engines.
     * ------------------------------------------------------------------ */
    const VARIANTS = [
      {
        id: 'unit01',
        label: 'UNIT-01',
        pattern: 'EVA-01 // TEST TYPE',
        source: '初号機 · 起動',
        sub: '汎用人型決戦対話端末・初号機起動',
        c1: [82, 255, 59],     // Neon fluorescent green
        c2: [160, 102, 255],   // Royal EVA-01 purple
        c3: [255, 140, 26],    // Shoulder pylon orange
      },
      {
        id: 'eoe',
        label: 'EOE',
        pattern: 'PATTERN: AMBER',
        source: 'TV · 第壱話',
        sub: '汎用対話端末、起動',
        c1: [255, 172, 30],
        c2: [63, 216, 255],
        c3: [255, 59, 36],
      },
      {
        id: 'roe',
        label: 'ROE',
        pattern: 'PATTERN: VIOLET',
        source: '新劇場版 · 序',
        sub: '汎用対話端末、再構築',
        c1: [184, 132, 255],
        c2: [255, 94, 196],
        c3: [76, 130, 255],
      },
      {
        id: 'eva05',
        label: 'EVA-05',
        pattern: 'PATTERN: GOLD',
        source: '破 · 局地限用',
        sub: 'PROVISIONAL UNIT · ONLINE',
        c1: [255, 212, 74],
        c2: [255, 122, 34],
        c3: [230, 232, 138],
      },
    ]

    const STORAGE_KEY = 'dsh-eva-ui/variant-v2'
    const CRT_KEY = 'dsh-eva-ui/crt'
    const INTRO_KEY = 'dsh-eva-ui/intro-v3'
    const VARIANT_EVENT = 'dsh-eva-ui:variant'
    const CRT_EVENT = 'dsh-eva-ui:crt'
    const ALERT_EVENT = 'dsh-eva-ui:alert'
    const CARD_EVENT = 'dsh-eva-ui:card'

    let alertActive = false
    let pulseTimer = 0

    function isVariant(id) { return VARIANTS.some(v => v.id === id) }
    function getVariantInfo(id) { return VARIANTS.find(v => v.id === id) || VARIANTS[0] }
    function rgb(arr, a) { return 'rgba(' + arr[0] + ',' + arr[1] + ',' + arr[2] + ',' + a + ')' }

    function readVariant() {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY)
        if (isVariant(stored)) return stored
      } catch (e) {}
      return 'unit01'
    }

    function readCrt() {
      try { return window.localStorage.getItem(CRT_KEY) === 'off' ? 'off' : 'on' }
      catch (e) { return 'on' }
    }

    function applyVariant(id) {
      const next = isVariant(id) ? id : 'unit01'
      const body = document.body
      if (body) {
        body.setAttribute('data-eva-variant', next)
        body.setAttribute('data-eva-pulse', '')
        window.clearTimeout(pulseTimer)
        pulseTimer = window.setTimeout(() => body.removeAttribute('data-eva-pulse'), 640)
      }
      try { window.localStorage.setItem(STORAGE_KEY, next) } catch (e) {}
      window.dispatchEvent(new CustomEvent(VARIANT_EVENT, { detail: next }))
    }

    function applyCrt(mode) {
      const next = mode === 'off' ? 'off' : 'on'
      const body = document.body
      if (body) body.setAttribute('data-eva-crt', next)
      try { window.localStorage.setItem(CRT_KEY, next) } catch (e) {}
      window.dispatchEvent(new CustomEvent(CRT_EVENT, { detail: next }))
    }

    function applyAlert(on) {
      alertActive = Boolean(on)
      const body = document.body
      if (body) {
        if (alertActive) body.setAttribute('data-eva-alert', 'on')
        else body.removeAttribute('data-eva-alert')
      }
      window.dispatchEvent(new CustomEvent(ALERT_EVENT, { detail: alertActive }))
    }

    function triggerTitleCard() {
      window.dispatchEvent(new CustomEvent(CARD_EVENT))
    }

    function useVariant() {
      const [variant, setVariant] = useState(readVariant)
      useEffect(() => {
        const sync = () => setVariant(readVariant())
        window.addEventListener(VARIANT_EVENT, sync)
        return () => window.removeEventListener(VARIANT_EVENT, sync)
      }, [])
      const cycle = useCallback(() => {
        const current = readVariant()
        const index = VARIANTS.findIndex(v => v.id === current)
        applyVariant(VARIANTS[(index + 1) % VARIANTS.length].id)
      }, [])
      return [variant, cycle]
    }

    function useCrt() {
      const [crt, setCrt] = useState(readCrt)
      useEffect(() => {
        const sync = () => setCrt(readCrt())
        window.addEventListener(CRT_EVENT, sync)
        return () => window.removeEventListener(CRT_EVENT, sync)
      }, [])
      const toggle = useCallback(() => applyCrt(readCrt() === 'off' ? 'on' : 'off'), [])
      return [crt, toggle]
    }

    function useAlert() {
      const [alert, setAlert] = useState(() => alertActive)
      useEffect(() => {
        const sync = () => setAlert(alertActive)
        window.addEventListener(ALERT_EVENT, sync)
        return () => window.removeEventListener(ALERT_EVENT, sync)
      }, [])
      const toggle = useCallback(() => applyAlert(!alertActive), [])
      return [alert, toggle]
    }

    function useClock() {
      const [now, setNow] = useState(() => new Date())
      useEffect(() => {
        const timer = window.setInterval(() => setNow(new Date()), 1000)
        return () => window.clearInterval(timer)
      }, [])
      return now
    }

    function prefersReducedMotion() {
      return typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }

    function pad(value) { return String(value).padStart(2, '0') }

    function formatElapsed(ms) {
      const total = Math.max(0, Math.floor(ms / 1000))
      const hh = Math.floor(total / 3600)
      const mm = Math.floor((total % 3600) / 60)
      const ss = total % 60
      return hh > 0 ? pad(hh) + ':' + pad(mm) + ':' + pad(ss) : pad(mm) + ':' + pad(ss)
    }

    /* ------------------------------------------------------------------ *
     * 3D Projection Math helpers for Canvas engines.
     * ------------------------------------------------------------------ */
    function project3D(x, y, z, cx, cy, fov) {
      const scale = fov / (fov + z)
      return { x: cx + x * scale, y: cy + y * scale, s: scale }
    }

    function rot3D(x, y, z, rx, ry, rz) {
      let y1 = y * Math.cos(rx) - z * Math.sin(rx)
      let z1 = y * Math.sin(rx) + z * Math.cos(rx)
      let x2 = x * Math.cos(ry) + z1 * Math.sin(ry)
      let z2 = -x * Math.sin(ry) + z1 * Math.cos(ry)
      let x3 = x2 * Math.cos(rz) - y1 * Math.sin(rz)
      let y3 = x2 * Math.sin(rz) + y1 * Math.cos(rz)
      return { x: x3, y: y3, z: z2 }
    }

    /* ------------------------------------------------------------------ *
     * Cinematic 60fps 3D Canvas Launch Sequence (EvaBootStage).
     * ------------------------------------------------------------------ */
    const BOOT_PHASES = [
      { at: 0, label: '[ 01 / 04 ] ENTRY PLUG INSERTION', en: 'LCL FILLING · NEURAL LINK', zh: '插入栓注入 · 神经接续初始化中' },
      { at: 28, label: '[ 02 / 04 ] MAGI TRI-CORE VOTE', en: 'MAGI CONSENSUS 3 / 3', zh: 'MELCHIOR · BALTHASAR · CASPER 全票通过' },
      { at: 58, label: '[ 03 / 04 ] A.T. FIELD CALIBRATION', en: 'SYNCHRO RATIO 400%', zh: 'A.T.立场中和 · 初号机同步率临界突破' },
      { at: 82, label: '[ 04 / 04 ] LAUNCH READY', en: 'EVANGELION UNIT-01 ONLINE', zh: '汎用人型決戦対話端末 · 初号機起動完了' },
    ]

    function EvaBootStage(props) {
      const { variant, alert, onDone } = props
      const canvasRef = useRef(null)
      const [pct, setPct] = useState(0)
      const [exiting, setExiting] = useState(false)
      const [hexTick, setHexTick] = useState(0)
      const exitRef = useRef(false)
      const reduced = prefersReducedMotion()
      const info = getVariantInfo(variant)

      const finish = useCallback(() => {
        if (exitRef.current) return
        exitRef.current = true
        setExiting(true)
        window.setTimeout(() => onDone(), 540)
      }, [onDone])

      // Progress timeline (6.4s total, or 2.2s in reduced-motion)
      useEffect(() => {
        const duration = reduced ? 2200 : 6400
        const start = Date.now()
        const timer = window.setInterval(() => {
          const p = Math.min(100, Math.round(((Date.now() - start) / duration) * 100))
          setPct(p)
          setHexTick(t => t + 1)
          if (p >= 100) {
            window.clearInterval(timer)
            finish()
          }
        }, 70)
        return () => window.clearInterval(timer)
      }, [reduced, finish])

      // Keyboard: Enter / Space / Esc enters immediately
      useEffect(() => {
        const onKey = (ev) => {
          if (ev.key === 'Escape' || ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault()
            finish()
          }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [finish])

      // 60fps 3D Canvas renderer: Fibonacci S2 neural sphere + 3D A.T. Field octagons + 360° dial + LCL particles
      useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas || typeof canvas.getContext !== 'function') return undefined
        const ctx = canvas.getContext('2d')
        if (!ctx) return undefined

        let raf = 0
        let w = 0
        let hh = 0
        let mx = 0
        let my = 0
        const start = performance.now()

        // Generate 58 Fibonacci sphere nodes for the 3D S2 Core / MAGI neural lattice
        const nodes = []
        const N = 58
        const golden = Math.PI * (3 - Math.sqrt(5))
        for (let i = 0; i < N; i++) {
          const y = 1 - (i / (N - 1)) * 2
          const r = Math.sqrt(Math.max(0, 1 - y * y))
          const theta = golden * i
          nodes.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r })
        }

        // Generate 85 floating 3D LCL bio-luminescent particles
        const particles = []
        for (let i = 0; i < 85; i++) {
          particles.push({
            x: (Math.random() - 0.5) * 2,
            y: (Math.random() - 0.5) * 2,
            z: Math.random(),
            vy: 0.0005 + Math.random() * 0.0014,
            size: 1 + Math.random() * 2.2,
            kind: i % 3,
          })
        }

        function resize() {
          const dpr = Math.min(window.devicePixelRatio || 1, 2)
          w = window.innerWidth || 1280
          hh = window.innerHeight || 720
          canvas.width = Math.floor(w * dpr)
          canvas.height = Math.floor(hh * dpr)
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        }
        resize()
        window.addEventListener('resize', resize)

        const onMove = (ev) => {
          mx = ((ev.clientX / (w || 1)) - 0.5) * 2
          my = ((ev.clientY / (hh || 1)) - 0.5) * 2
        }
        window.addEventListener('mousemove', onMove, { passive: true })

        function draw(now) {
          const t = (now - start) * 0.001
          const v = getVariantInfo(variant)
          const c1 = alert ? [255, 38, 27] : v.c1
          const c2 = alert ? [255, 106, 43] : v.c2
          const c3 = alert ? [255, 38, 27] : v.c3

          ctx.clearRect(0, 0, w, hh)

          // Deep Central Dogma radial backdrop
          const cx = w * 0.5 + mx * 16
          const cy = hh * 0.42 + my * 10
          const baseR = Math.min(w, hh) * 0.23

          const bgGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, hh) * 0.65)
          bgGrad.addColorStop(0, rgb(c2, 0.24))
          bgGrad.addColorStop(0.4, rgb(c1, 0.06))
          bgGrad.addColorStop(1, 'rgba(4,2,10,0.98)')
          ctx.fillStyle = bgGrad
          ctx.fillRect(0, 0, w, hh)

          // Perspective grid lines
          ctx.strokeStyle = rgb(c2, 0.08)
          ctx.lineWidth = 1
          const step = 48
          for (let gx = (w * 0.5) % step; gx < w; gx += step) {
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, hh); ctx.stroke()
          }
          for (let gy = (hh * 0.5) % step; gy < hh; gy += step) {
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke()
          }

          // Floating 3D LCL particles
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i]
            p.y -= p.vy
            if (p.y < -1.1) p.y = 1.1
            const px = w * 0.5 + (p.x * w * 0.55) + mx * (1 - p.z) * 24
            const py = hh * 0.5 + (p.y * hh * 0.55) + my * (1 - p.z) * 18
            const col = p.kind === 0 ? c1 : (p.kind === 1 ? c2 : c3)
            ctx.fillStyle = rgb(col, 0.25 + (1 - p.z) * 0.5)
            ctx.beginPath()
            ctx.arc(px, py, p.size * (0.6 + (1 - p.z) * 0.7), 0, Math.PI * 2)
            ctx.fill()
          }

          // Curved helmet / Entry Plug visor horizon arcs
          ctx.strokeStyle = rgb(c2, 0.22)
          ctx.lineWidth = 1.2
          ctx.beginPath(); ctx.arc(cx, cy, baseR * 1.95, -0.58, 0.58); ctx.stroke()
          ctx.beginPath(); ctx.arc(cx, cy, baseR * 1.95, Math.PI - 0.58, Math.PI + 0.58); ctx.stroke()

          // Outer 360° calibrated precision targeting dial
          const dialR = baseR * 1.22
          ctx.strokeStyle = rgb(c1, 0.42)
          ctx.lineWidth = 1.2
          ctx.beginPath(); ctx.arc(cx, cy, dialR, 0, Math.PI * 2); ctx.stroke()

          // Rotating radar sweep sector
          const sweepA = t * 0.9
          const sweepGrad = ctx.createRadialGradient(cx, cy, dialR * 0.3, cx, cy, dialR)
          sweepGrad.addColorStop(0, rgb(c1, 0))
          sweepGrad.addColorStop(1, rgb(c1, 0.2))
          ctx.fillStyle = sweepGrad
          ctx.beginPath()
          ctx.moveTo(cx, cy)
          ctx.arc(cx, cy, dialR, sweepA, sweepA + 0.65)
          ctx.closePath()
          ctx.fill()

          // Degree ticks around dial
          for (let i = 0; i < 72; i++) {
            const a = (i / 72) * Math.PI * 2 + t * 0.08
            const major = i % 6 === 0
            const r0 = dialR - (major ? 10 : 5)
            ctx.strokeStyle = major ? rgb(c3, 0.85) : rgb(c1, 0.38)
            ctx.lineWidth = major ? 1.5 : 1
            ctx.beginPath()
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0)
            ctx.lineTo(cx + Math.cos(a) * dialR, cy + Math.sin(a) * dialR)
            ctx.stroke()
          }

          // Two tilted 3D octagonal A.T. Field rings
          for (let ring = 0; ring < 2; ring++) {
            const rr = baseR * (ring === 0 ? 1.06 : 0.88)
            const rx = (ring === 0 ? 0.52 : -0.46) + my * 0.18
            const ry = t * (ring === 0 ? 0.45 : -0.62) + mx * 0.25
            const rz = t * (ring === 0 ? 0.22 : -0.3)
            ctx.strokeStyle = ring === 0 ? rgb(c2, 0.82) : rgb(c1, 0.86)
            ctx.lineWidth = ring === 0 ? 1.8 : 1.5
            ctx.beginPath()
            for (let k = 0; k <= 8; k++) {
              const ang = (k / 8) * Math.PI * 2
              const pt = rot3D(Math.cos(ang) * rr, Math.sin(ang) * rr, 0, rx, ry, rz)
              const pr = project3D(pt.x, pt.y, pt.z, cx, cy, 540)
              if (k === 0) ctx.moveTo(pr.x, pr.y)
              else ctx.lineTo(pr.x, pr.y)
            }
            ctx.stroke()
          }

          // 3D Fibonacci S2 Core / MAGI Neural Lattice
          const sphereR = baseR * 0.56
          const projNodes = []
          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i]
            const pulse = 1 + Math.sin(t * 2.4 + i * 0.35) * 0.05
            const pt = rot3D(n.x * sphereR * pulse, n.y * sphereR * pulse, n.z * sphereR * pulse, 0.35 + my * 0.25, t * 0.55 + mx * 0.3, t * 0.18)
            projNodes.push({ ...project3D(pt.x, pt.y, pt.z, cx, cy, 520), z: pt.z })
          }

          // Synaptic connections between nearby 3D nodes
          ctx.lineWidth = 0.8
          for (let i = 0; i < projNodes.length; i++) {
            const a = projNodes[i]
            for (let j = i + 1; j < projNodes.length; j++) {
              const b = projNodes[j]
              const dx = a.x - b.x
              const dy = a.y - b.y
              const dist = dx * dx + dy * dy
              if (dist < sphereR * sphereR * 0.34) {
                const alpha = (1 - dist / (sphereR * sphereR * 0.34)) * 0.42
                ctx.strokeStyle = (i + j) % 3 === 0 ? rgb(c2, alpha) : rgb(c1, alpha)
                ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
              }
            }
          }

          // Glowing lattice nodes
          for (let i = 0; i < projNodes.length; i++) {
            const p = projNodes[i]
            ctx.fillStyle = i % 4 === 0 ? rgb(c3, 0.9) : rgb(c1, 0.85)
            ctx.beginPath()
            ctx.arc(p.x, p.y, Math.max(1.2, 2.2 * p.s), 0, Math.PI * 2)
            ctx.fill()
          }

          // Radiant S2 Energy Core at center
          const coreGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, sphereR * 0.55)
          coreGlow.addColorStop(0, 'rgba(255,255,255,0.95)')
          coreGlow.addColorStop(0.28, rgb(c1, 0.72))
          coreGlow.addColorStop(0.65, rgb(c2, 0.28))
          coreGlow.addColorStop(1, 'rgba(0,0,0,0)')
          ctx.fillStyle = coreGlow
          ctx.beginPath()
          ctx.arc(cx, cy, sphereR * 0.55, 0, Math.PI * 2)
          ctx.fill()

          if (!reduced) raf = window.requestAnimationFrame(draw)
        }

        raf = window.requestAnimationFrame(draw)
        return () => {
          window.cancelAnimationFrame(raf)
          window.removeEventListener('resize', resize)
          window.removeEventListener('mousemove', onMove)
        }
      }, [variant, alert, reduced])

      let phase = BOOT_PHASES[0]
      for (let i = 0; i < BOOT_PHASES.length; i++) {
        if (pct >= BOOT_PHASES[i].at) phase = BOOT_PHASES[i]
      }
      const litCells = Math.min(6, Math.floor((pct / 100) * 7))
      const syncVal = (pct * 4).toFixed(1)
      const hexA = ((0x01FA + hexTick * 17) & 0xFFFF).toString(16).toUpperCase().padStart(4, '0')
      const hexB = ((0x3C0E + hexTick * 31) & 0xFFFF).toString(16).toUpperCase().padStart(4, '0')

      return h('div', {
        className: exiting ? 'eva-boot is-exiting' : 'eva-boot',
        role: 'dialog',
        'aria-label': 'EVA-01 Entry Plug launch sequence',
        onClick: finish,
      },
      h('canvas', { className: 'eva-boot__canvas', ref: canvasRef, 'aria-hidden': true }),
      h('div', { className: 'eva-boot__shutter eva-boot__shutter--top', 'aria-hidden': true }),
      h('div', { className: 'eva-boot__shutter eva-boot__shutter--bot', 'aria-hidden': true }),
      h('div', { className: 'eva-boot__hazard-top', 'aria-hidden': true }),
      h('div', { className: 'eva-boot__hazard-bot', 'aria-hidden': true }),

      /* Top Telemetry Header */
      h('header', { className: 'eva-boot__top' },
        h('div', { className: 'eva-boot__brand' },
          h('b', null, 'NERV // CENTRAL DOGMA'),
          h('span', null, info.pattern + ' · TOKYO-3')),
        h('div', { className: 'eva-boot__stats' },
          h('span', { className: 'eva-boot__stat' }, h('b', null, 'SYNC'), h('i', null, syncVal + '%')),
          h('span', { className: 'eva-boot__stat' }, h('b', null, 'LCL'), h('i', null, Math.min(100, pct + 12) + '%')),
          h('span', { className: 'eva-boot__stat' }, h('b', null, 'MAGI'), h('i', null, pct >= 30 ? '3/3 OK' : 'VOTING')),
          h('button', {
            type: 'button',
            className: 'eva-boot__skip',
            onClick: (e) => { e.stopPropagation(); finish() },
          }, 'SKIP'))),

      /* Left 3D Perspective Wing: Entry Plug Telemetry */
      h('aside', { className: 'eva-boot__wing eva-boot__wing--left', 'aria-hidden': true },
        h('div', { className: 'eva-boot__wing-head' },
          h('span', null, 'UNIT-01 TELEMETRY'),
          h('span', null, 'PLUG-01')),
        h('div', { className: 'eva-boot__tel-row' },
          h('div', { className: 'eva-boot__tel-meta' }, h('span', null, 'LCL PRESSURE'), h('i', null, Math.min(100, pct + 14) + '%')),
          h('div', { className: 'eva-boot__tel-track' }, h('div', { className: 'eva-boot__tel-fill', style: { width: Math.min(100, pct + 14) + '%' } }))),
        h('div', { className: 'eva-boot__tel-row' },
          h('div', { className: 'eva-boot__tel-meta' }, h('span', null, 'SYNCHRO RATIO'), h('i', null, syncVal + '%')),
          h('div', { className: 'eva-boot__tel-track' }, h('div', { className: 'eva-boot__tel-fill', style: { width: pct + '%' } }))),
        h('div', { className: 'eva-boot__tel-row' },
          h('div', { className: 'eva-boot__tel-meta' }, h('span', null, 'S2 CORE OUTPUT'), h('i', null, (pct * 0.042).toFixed(2) + ' GW')),
          h('div', { className: 'eva-boot__tel-track' }, h('div', { className: 'eva-boot__tel-fill', style: { width: Math.min(100, pct + 6) + '%' } }))),
        h('div', { className: 'eva-boot__eq' },
          Array.from({ length: 12 }, (_, idx) => h('span', { key: idx })))),

      /* Right 3D Perspective Wing: MAGI Consensus Matrix */
      h('aside', { className: 'eva-boot__wing eva-boot__wing--right', 'aria-hidden': true },
        h('div', { className: 'eva-boot__wing-head' },
          h('span', null, 'MAGI CONSENSUS'),
          h('span', null, 'TRI-CORE')),
        h('div', { className: 'eva-boot__matrix' },
          ['MEL-1', 'BAL-2', 'CAS-3', 'A.T.F', 'LCL', 'S2'].map((name, idx) =>
            h('div', {
              key: name,
              className: idx < litCells ? 'eva-boot__mcell is-lit' : 'eva-boot__mcell',
            }, name))),
        h('div', { className: 'eva-boot__hexcode' },
          '0x' + hexA + ' · PATTERN GREEN',
          h('br'),
          '0x' + hexB + ' · NODES 58/58')),

      /* Center Dramatic Title & Launch Trigger */
      h('main', { className: 'eva-boot__center' },
        h('div', { className: 'eva-boot__ep' }, '第壱話 // EPISODE:01 · ' + info.label),
        h('div', { className: 'eva-boot__title' }, 'DEEPSEEK HARNESS'),
        h('div', { className: 'eva-boot__phase' }, phase.en),
        h('div', { className: 'eva-boot__sub' }, phase.zh),
        h('button', {
          type: 'button',
          className: 'eva-boot__enter',
          onClick: (e) => { e.stopPropagation(); finish() },
        }, 'LAUNCH TERMINAL // ENTER')),

      /* Bottom Boot Log & Calibrated Progress Bar */
      h('footer', { className: 'eva-boot__bottom' },
        h('div', { className: 'eva-boot__log' },
          h('div', null, '> ENTRY PLUG ', h('b', null, 'LOCKED')),
          h('div', null, '> MAGI-01/02/03 ', h('b', null, pct >= 30 ? 'ACCEPTED' : 'CHECKING')),
          h('div', null, '> A.T. FIELD ', h('b', null, pct >= 60 ? 'CALIBRATED' : 'LOCKING'))),
        h('div', null,
          h('div', { className: 'eva-boot__pmeta' },
            h('span', null, phase.label),
            h('span', null, pct + '%')),
          h('div', { className: 'eva-boot__ptrack' },
            h('div', { className: 'eva-boot__pfill', style: { width: pct + '%' } }))),
        h('div', { className: 'eva-boot__foot' },
          h('div', null, 'PILOT ID : ', h('b', null, 'UNIT-01')),
          h('div', null, 'NERV HQ · DEEPSEEK HARNESS'))))
    }

    /* ------------------------------------------------------------------ *
     * Artwork: EVA-01 Horned Mecha Crest (Sidebar + 96px Hero Centerpiece).
     * ------------------------------------------------------------------ */
    function Unit01Crest(props) {
      const size = props.size || 24
      return h('svg', {
        className: props.className ? 'eva-mark ' + props.className : 'eva-mark',
        width: size,
        height: size,
        style: { width: size + 'px', height: size + 'px' },
        viewBox: '0 0 32 32',
        fill: 'none',
        'aria-hidden': true,
        focusable: false,
      },
      h('polygon', { className: 'eva-mark__horn', points: '16,1.2 18.2,11 16,13 13.8,11' }),
      h('path', { className: 'eva-mark__armor', d: 'M16 7.5 26 12.2 24.4 22.8 16 29.5 7.6 22.8 6 12.2Z' }),
      h('polygon', { className: 'eva-mark__pylon', points: '16,12.8 18,14.8 16,16.5 14,14.8' }),
      h('polygon', { className: 'eva-mark__eye', points: '8.6,15.8 14.8,17.8 9.8,19.4' }),
      h('polygon', { className: 'eva-mark__eye', points: '23.4,15.8 17.2,17.8 22.2,19.4' }),
      h('polygon', { className: 'eva-mark__core', points: '16,22.4 18.6,25 16,27.2 13.4,25' }))
    }

    function HeroUnit01(props) {
      const size = props.size ? Math.max(props.size, 84) : 92
      return h('span', { className: 'eva-hero-wrap' },
        h('svg', {
          className: props.className ? 'eva-hero-crest ' + props.className : 'eva-hero-crest',
          width: size,
          height: size,
          style: { width: size + 'px', height: size + 'px' },
          viewBox: '0 0 96 96',
          fill: 'none',
          'aria-hidden': true,
          focusable: false,
        },
        h('polygon', {
          className: 'eva-hero-crest__ring-outer',
          points: '48,3 79.8,16.2 93,48 79.8,79.8 48,93 16.2,79.8 3,48 16.2,16.2',
        }),
        h('polygon', {
          className: 'eva-hero-crest__ring-mid',
          points: '48,12 73.5,22.5 84,48 73.5,73.5 48,84 22.5,73.5 12,48 22.5,22.5',
        }),
        h('polygon', { className: 'eva-mark__pylon', points: '15,30 23,22 27,50 18,53', opacity: '0.84' }),
        h('polygon', { className: 'eva-mark__pylon', points: '81,30 73,22 69,50 78,53', opacity: '0.84' }),
        h('polygon', { className: 'eva-mark__horn', points: '48,7 53.5,32 48,37 42.5,32' }),
        h('path', { className: 'eva-mark__armor', d: 'M48 24 72 36 68 65 48 82 28 65 24 36Z' }),
        h('polygon', { className: 'eva-mark__pylon', points: '48,37 53,42 48,46.5 43,42' }),
        h('polygon', { className: 'eva-mark__eye', points: '29,46 45,51 32,55.5' }),
        h('polygon', { className: 'eva-mark__eye', points: '67,46 51,51 64,55.5' }),
        h('path', { d: 'M34 64L48 74L62 64', stroke: 'var(--eva-accent)', 'stroke-width': '1.4', opacity: '0.88' }),
        h('polygon', { className: 'eva-mark__core', points: '48,62 53.5,68 48,73 42.5,68' })),
        h('span', { className: 'eva-hero-tag', 'aria-hidden': true }, 'EVANGELION UNIT-01 // TEST TYPE · MAGI ONLINE'))
    }

    /* ------------------------------------------------------------------ *
     * Shell overlay: live ambient 60fps Canvas (perimeter LCL particles +
     * corner A.T. Field reticle), EVA-01 pylons, honeycomb & Boot Stage.
     * ------------------------------------------------------------------ */
    function EvaHud() {
      const [variant] = useVariant()
      const [alert] = useAlert()
      const [crt] = useCrt()
      const ambientRef = useRef(null)
      const reduced = prefersReducedMotion()
      const [booting, setBooting] = useState(() => {
        try {
          if (window.sessionStorage.getItem(INTRO_KEY)) return 0
          window.sessionStorage.setItem(INTRO_KEY, '1')
        } catch (e) {
          return 1
        }
        return 1
      })

      const finishBoot = useCallback(() => setBooting(0), [])

      useEffect(() => {
        const replay = () => setBooting(b => b + 1)
        window.addEventListener(CARD_EVENT, replay)
        return () => window.removeEventListener(CARD_EVENT, replay)
      }, [])

      useEffect(() => {
        const onKey = (ev) => {
          if (ev.key === 'Escape' && !booting && alertActive) applyAlert(false)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [booting])

      // Lightweight live ambient perimeter Canvas (runs only when not booting and FX/CRT is on)
      useEffect(() => {
        if (booting || crt === 'off' || reduced) return undefined
        const canvas = ambientRef.current
        if (!canvas || typeof canvas.getContext !== 'function') return undefined
        const ctx = canvas.getContext('2d')
        if (!ctx) return undefined

        let raf = 0
        let w = 0
        let hh = 0
        const start = performance.now()

        // 42 perimeter LCL particles (kept strictly in outer margins so center text stays crystal clear)
        const motes = []
        for (let i = 0; i < 42; i++) {
          const leftSide = i % 2 === 0
          motes.push({
            x: leftSide ? Math.random() * 0.16 : 0.84 + Math.random() * 0.16,
            y: Math.random(),
            vy: 0.00025 + Math.random() * 0.00055,
            r: 1 + Math.random() * 1.8,
            kind: i % 3,
          })
        }

        function resize() {
          const dpr = Math.min(window.devicePixelRatio || 1, 2)
          w = window.innerWidth || 1280
          hh = window.innerHeight || 720
          canvas.width = Math.floor(w * dpr)
          canvas.height = Math.floor(hh * dpr)
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        }
        resize()
        window.addEventListener('resize', resize)

        function frame(now) {
          if (document.hidden) {
            raf = window.requestAnimationFrame(frame)
            return
          }
          const t = (now - start) * 0.001
          const v = getVariantInfo(variant)
          const c1 = alert ? [255, 38, 27] : v.c1
          const c2 = alert ? [255, 106, 43] : v.c2
          const c3 = alert ? [255, 38, 27] : v.c3

          ctx.clearRect(0, 0, w, hh)

          // Perimeter floating LCL energy motes
          for (let i = 0; i < motes.length; i++) {
            const m = motes[i]
            m.y -= m.vy
            if (m.y < -0.05) m.y = 1.05
            const col = m.kind === 0 ? c1 : (m.kind === 1 ? c2 : c3)
            const px = m.x * w
            const py = m.y * hh
            ctx.fillStyle = rgb(col, 0.42)
            ctx.beginPath()
            ctx.arc(px, py, m.r, 0, Math.PI * 2)
            ctx.fill()
          }

          // Bottom-right rotating A.T. Field holographic octagon reticle (subtle & crisp)
          if (w > 960) {
            const rx = w - 82
            const ry = hh - 102
            for (let k = 0; k < 2; k++) {
              const rad = k === 0 ? 48 : 34
              const rot = t * (k === 0 ? 0.35 : -0.52)
              ctx.strokeStyle = k === 0 ? rgb(c2, 0.36) : rgb(c1, 0.34)
              ctx.lineWidth = 1.1
              ctx.beginPath()
              for (let s = 0; s <= 8; s++) {
                const a = (s / 8) * Math.PI * 2 + rot
                const x = rx + Math.cos(a) * rad
                const y = ry + Math.sin(a) * rad
                if (s === 0) ctx.moveTo(x, y)
                else ctx.lineTo(x, y)
              }
              ctx.stroke()
            }
          }

          raf = window.requestAnimationFrame(frame)
        }

        raf = window.requestAnimationFrame(frame)
        return () => {
          window.cancelAnimationFrame(raf)
          window.removeEventListener('resize', resize)
        }
      }, [booting, crt, variant, alert, reduced])

      const variantInfo = getVariantInfo(variant)

      return h('div', { className: 'eva-hud' },
        h('div', { className: 'eva-hud__aura' }),
        h('div', { className: 'eva-hud__hex' }),
        h('canvas', { className: 'eva-hud__canvas', ref: ambientRef, 'aria-hidden': true }),
        h('div', { className: 'eva-hud__halftone' }),
        h('div', { className: 'eva-hud__scan' }),
        h('div', { className: 'eva-hud__grain' }),
        h('div', { className: 'eva-hud__sweep' }),
        h('div', { className: 'eva-hud__vignette' }),
        h('div', { className: 'eva-hud__topbar' }),
        h('div', { className: 'eva-hud__frame' }),
        h('div', { className: 'eva-hud__pylon eva-hud__pylon--left', 'aria-hidden': true }),
        h('div', { className: 'eva-hud__pylon eva-hud__pylon--right', 'aria-hidden': true }),
        h('div', { className: 'eva-hud__top-ticks', 'aria-hidden': true }),
        h('span', { className: 'eva-hud__corner eva-hud__corner--tl' }),
        h('span', { className: 'eva-hud__corner eva-hud__corner--tr' }),
        h('span', { className: 'eva-hud__corner eva-hud__corner--bl' }),
        h('span', { className: 'eva-hud__corner eva-hud__corner--br' }),
        h('div', { className: 'eva-hud__ruler', 'aria-hidden': true }),
        h('div', { className: 'eva-hud__ruler eva-hud__ruler--right', 'aria-hidden': true }),
        h('div', { className: 'eva-hud__telemetry', 'aria-hidden': true },
          h('span', { className: 'eva-hud__telemetry-accent' },
            alert ? 'EMERGENCY // BERSERK' : variantInfo.pattern),
          h('span', null, 'NERV · TOKYO-3 // MAGI-01')),
        booting ? h(EvaBootStage, { key: booting, variant, alert, onDone: finishBoot }) : null)
    }

    /* ------------------------------------------------------------------ *
     * Bottom MAGI operations rail.
     * ------------------------------------------------------------------ */
    function EvaBar() {
      const [variant, cycle] = useVariant()
      const [crt, toggleCrt] = useCrt()
      const [alert, toggleAlert] = useAlert()
      const now = useClock()
      const mountedAt = useRef(Date.now())
      const info = getVariantInfo(variant)
      const clock = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds())
      const active = formatElapsed(now.getTime() - mountedAt.current)
      const offset = -now.getTimezoneOffset()
      const zone = 'GMT' + (offset >= 0 ? '+' : '-') + Math.floor(Math.abs(offset) / 60)
        + (Math.abs(offset) % 60 ? ':' + pad(Math.abs(offset) % 60) : '')

      return h('div', { className: 'eva-bar' },
        h('span', { className: 'eva-bar__label' }, 'UNIT'),
        h('button', {
          type: 'button',
          className: 'eva-bar__slot',
          onClick: cycle,
          title: 'Palette: UNIT-01 \u2192 EOE \u2192 ROE \u2192 EVA-05',
          'aria-label': 'Palette ' + info.label + '; press to cycle UNIT-01, EOE, ROE, EVA-05',
        },
        h('span', { className: 'eva-bar__slot-dot', 'aria-hidden': true }),
        h('span', null, info.label),
        h('span', { className: 'eva-bar__slot-next', 'aria-hidden': true }, '\u25B8')),
        h('span', { className: 'eva-bar__sep', 'aria-hidden': true }),
        h('span', { className: 'eva-bar__org' }, 'NERV'),
        h('span', { className: 'eva-bar__sep', 'aria-hidden': true }),
        h('span', { className: 'eva-bar__magi', 'aria-label': 'MAGI tri-core online' },
          h('span', { className: 'eva-bar__cell', title: 'MAGI-01 MELCHIOR' },
            h('span', null, 'M-1'),
            h('span', { className: 'eva-bar__cell-bar', 'aria-hidden': true })),
          h('span', { className: 'eva-bar__cell', title: 'MAGI-02 BALTHASAR' },
            h('span', null, 'B-2'),
            h('span', { className: 'eva-bar__cell-bar', 'aria-hidden': true })),
          h('span', { className: 'eva-bar__cell', title: 'MAGI-03 CASPER' },
            h('span', null, 'C-3'),
            h('span', { className: 'eva-bar__cell-bar', 'aria-hidden': true }))),
        h('span', { className: 'eva-bar__wave', title: 'Synchro waveform telemetry', 'aria-hidden': true },
          h('span', { className: 'eva-bar__label' }, 'SYNC'),
          h('svg', { className: 'eva-bar__wave-svg', viewBox: '0 0 72 16', preserveAspectRatio: 'none' },
            h('path', {
              className: 'eva-bar__wave-path eva-bar__wave-path--sub',
              d: 'M0 8 Q9 2 18 8 T36 8 T54 8 T72 8 T90 8 T108 8',
            }),
            h('path', {
              className: 'eva-bar__wave-path',
              d: 'M0 8 L6 8 L9 2 L13 14 L17 5 L21 10 L26 8 L36 8 L42 8 L45 2 L49 14 L53 5 L57 10 L62 8 L72 8 L78 8 L81 2 L85 14 L89 5 L93 10 L98 8 L108 8',
            }))),
        h('button', {
          type: 'button',
          className: 'eva-bar__btn',
          onClick: toggleCrt,
          'aria-pressed': crt === 'on',
          title: 'Toggle live Canvas FX, scanlines and vignette',
          'aria-label': 'FX optics ' + (crt === 'on' ? 'enabled' : 'disabled'),
        },
        h('span', { className: 'eva-bar__btn-dot', 'aria-hidden': true }),
        h('span', null, 'FX')),
        h('button', {
          type: 'button',
          className: 'eva-bar__btn eva-bar__btn--card',
          onClick: triggerTitleCard,
          title: 'Replay 3D EVA-01 Launch Sequence',
          'aria-label': 'Replay 3D EVA-01 Launch Sequence',
        }, 'LAUNCH'),
        h('button', {
          type: 'button',
          className: 'eva-bar__btn eva-bar__btn--alert',
          onClick: toggleAlert,
          'aria-pressed': alert,
          title: 'Toggle NERV Emergency / Berserk Red Alert (Esc to exit)',
          'aria-label': 'Emergency alert mode ' + (alert ? 'active' : 'inactive'),
        },
        h('span', { className: 'eva-bar__btn-dot', 'aria-hidden': true }),
        h('span', null, 'ALERT')),
        h('span', { className: 'eva-bar__spacer' }),
        h('span', { className: 'eva-bar__meter eva-bar__meter--active', title: 'Session active duration' },
          h('span', { className: 'eva-bar__label' }, 'ACTIVE'),
          h('span', { className: 'eva-bar__active' }, active)),
        h('span', { className: 'eva-bar__sep', 'aria-hidden': true }),
        h('span', { className: 'eva-bar__meter' },
          h('span', { className: 'eva-bar__label' }, 'LOCAL'),
          h('span', { className: 'eva-bar__clock' }, clock),
          h('span', { className: 'eva-bar__zone' }, zone)))
    }

    /* ------------------------------------------------------------------ *
     * Seats in host chrome.
     * ------------------------------------------------------------------ */
    function SidebarMark(props) { return h(Unit01Crest, { size: props.size || 24 }) }

    function SidebarName() {
      return h('span', { className: 'eva-wordmark' },
        h('span', { className: 'eva-wordmark__main' }, 'EVA-01 · HARNESS'),
        h('span', { className: 'eva-wordmark__sub' }, '初号機 // TEST TYPE-01'))
    }

    function HeroMark(props) {
      return h(HeroUnit01, { size: props.size ? Math.max(props.size, 84) : 92, className: props.className })
    }

    /* ------------------------------------------------------------------ *
     * Client entry.
     * ------------------------------------------------------------------ */
    function apply(ctx) {
      ctx.effect(() => {
        const style = document.createElement('style')
        style.dataset.plugin = 'dsh-eva-ui'
        style.dataset.pluginCss = 'dsh-eva-ui/skin.css'
        style.textContent = CSS
        document.head.appendChild(style)

        const body = document.body
        const previousSkin = body.getAttribute('data-dsh-eva')
        const previousVariant = body.getAttribute('data-eva-variant')
        const previousCrt = body.getAttribute('data-eva-crt')
        const previousAlert = body.getAttribute('data-eva-alert')
        body.setAttribute('data-dsh-eva', '')
        body.setAttribute('data-eva-variant', readVariant())
        body.setAttribute('data-eva-crt', readCrt())
        if (alertActive) body.setAttribute('data-eva-alert', 'on')

        return () => {
          style.remove()
          window.clearTimeout(pulseTimer)
          alertActive = false
          body.removeAttribute('data-eva-pulse')
          if (previousSkin === null) body.removeAttribute('data-dsh-eva')
          else body.setAttribute('data-dsh-eva', previousSkin)
          if (previousVariant === null) body.removeAttribute('data-eva-variant')
          else body.setAttribute('data-eva-variant', previousVariant)
          if (previousCrt === null) body.removeAttribute('data-eva-crt')
          else body.setAttribute('data-eva-crt', previousCrt)
          if (previousAlert === null) body.removeAttribute('data-eva-alert')
          else body.setAttribute('data-eva-alert', previousAlert)
        }
      }, 'eva: skin stylesheet and body state')

      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'eva-hud',
        order: -10,
      }, EvaHud))

      ctx.slots.inject('shell.bottom', () => ctx.slots.register({
        name: 'shell.bottom',
      }, EvaBar))

      ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.register({
        name: 'sidebar.brand.mark',
      }, SidebarMark))

      ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register({
        name: 'sidebar.brand.name',
      }, SidebarName))

      ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register({
        name: 'conversation.hero.brand.mark',
      }, HeroMark))
    }

    return {
      inject: ['slots'],
      apply,
    }
  },
})
