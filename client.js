window.__ModuleLoader__.load({
  id: 'dsh-eva-ui',
  factory(require) {
    const React = require('react')
    const { useCallback, useEffect, useRef, useState } = React
    const h = React.createElement

    /* ------------------------------------------------------------------ *
     * EVA-01 / NERV Command Terminal stylesheet (v0.3.0).
     * Scoped strictly to body[data-dsh-eva]. Recolors host via --dsw-alias-*
     * tokens and styles host surfaces only through public data-* hooks.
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
  --eva-hex-opacity: 0.09;
  --eva-line: color-mix(in srgb, var(--eva-ink) 16%, transparent);
  --eva-line-strong: color-mix(in srgb, var(--eva-ink) 34%, transparent);
  --eva-grad: linear-gradient(90deg, #6333c4, #1d8a27 54%, #d96b00);
  --dsw-font-family-brand: var(--eva-font-display);
  --dsw-radius-xs: 2px;
  --dsw-radius-sm: 3px;
  --dsw-radius-md: 4px;
  --dsw-radius-lg: 5px;
  --dsw-radius-xl: 5px;
  --dsw-radius-panel: 6px;
}

/* UNIT-01 — Flagship EVA-01 Test Type (Light) */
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

/* EOE — TV series: amber phosphor, crimson alert, cyan telemetry ticks */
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

/* ROE — Rebuild NERV HQ: violet plates, magenta→violet→cobalt separation */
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

/* EVA-05 — provisional unit: amber-gold readout, burnt orange alert, halftone */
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
  --eva-paper: #06040d;
  --eva-panel: #0e091c;
  --eva-panel2: #170f2e;
  --eva-panel3: #221742;
  --eva-ink: #f3f1ff;
  --eva-ink2: #cbc4e6;
  --eva-ink3: #8c82b3;
  --eva-hex-opacity: 0.22;
  --eva-line: rgba(164, 132, 255, 0.18);
  --eva-line-strong: rgba(164, 132, 255, 0.38);
}

/* UNIT-01 — Flagship EVA-01 Test Type (Dark): obsidian-purple armor, fluorescent neon green, pylon orange */
html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="unit01"] {
  --eva-paper: #06040d;
  --eva-panel: #0e091c;
  --eva-panel2: #170f2e;
  --eva-panel3: #221742;
  --eva-ink: #f3f1ff;
  --eva-ink2: #cbc4e6;
  --eva-ink3: #8d82b5;
  --eva-line: rgba(154, 114, 255, 0.2);
  --eva-line-strong: rgba(154, 114, 255, 0.44);
  --eva-accent: #52ff3b;
  --eva-accent-2: #9b64ff;
  --eva-accent-3: #ff8c1a;
  --eva-alert: #ff2442;
  --eva-data: #4be8ff;
  --eva-ok: #52ff3b;
  --eva-tick: #52ff3b;
  --eva-accent-fill: #42e62e;
  --eva-accent-on: #060d04;
  --eva-warn-text: #ff9e3b;
  --eva-glow: 0 0 10px rgba(82, 255, 59, 0.62), 0 0 24px rgba(82, 255, 59, 0.26);
  --eva-glow-2: 0 0 14px rgba(155, 100, 255, 0.55);
  --eva-title-glow: 0 0 16px rgba(82, 255, 59, 0.34), 0 0 40px rgba(155, 100, 255, 0.32);
  --eva-grad: linear-gradient(90deg, #9b64ff 0%, #52ff3b 52%, #ff8c1a 100%);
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
  --eva-line-strong: rgba(244, 239, 228, 0.34);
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
  --eva-glow: 0 0 10px rgba(255, 172, 30, 0.55), 0 0 22px rgba(255, 118, 16, 0.24);
  --eva-glow-2: 0 0 12px rgba(63, 216, 255, 0.45);
  --eva-title-glow: 0 0 16px rgba(244, 239, 228, 0.32), 0 0 38px rgba(255, 172, 30, 0.22);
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
  --eva-line-strong: rgba(195, 200, 234, 0.38);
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
  --eva-glow: 0 0 12px rgba(184, 132, 255, 0.6), 0 0 26px rgba(255, 94, 196, 0.26);
  --eva-glow-2: 0 0 12px rgba(255, 94, 196, 0.45);
  --eva-title-glow: 0 0 18px rgba(238, 241, 255, 0.34), 0 0 40px rgba(184, 132, 255, 0.28);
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
  --eva-line-strong: rgba(230, 232, 138, 0.4);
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
  --eva-glow: 0 0 12px rgba(255, 212, 74, 0.58), 0 0 24px rgba(255, 132, 24, 0.28);
  --eva-glow-2: 0 0 12px rgba(255, 122, 34, 0.45);
  --eva-title-glow: 0 0 16px rgba(255, 224, 110, 0.5), 0 0 36px rgba(255, 120, 24, 0.28);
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
  --eva-glow: 0 0 14px rgba(255, 38, 27, 0.78), 0 0 30px rgba(255, 18, 12, 0.4);
  --eva-glow-2: 0 0 16px rgba(255, 80, 30, 0.55);
  --eva-title-glow: 0 0 18px rgba(255, 64, 48, 0.6), 0 0 44px rgba(255, 24, 16, 0.36);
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
  --dsw-alias-border-l2: color-mix(in srgb, var(--eva-accent-2) 28%, var(--eva-line));
  --dsw-alias-border-l2-darkmode-thin: color-mix(in srgb, var(--eva-accent-2) 24%, var(--eva-line));
  --dsw-alias-border-l3: var(--eva-line-strong);
  --dsw-alias-border-l4: color-mix(in srgb, var(--eva-accent) 44%, var(--eva-line-strong));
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
  --dsw-alias-label-shimmer: color-mix(in srgb, var(--eva-accent) 48%, transparent);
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
  --dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--eva-accent) 12%, transparent);
  --dsw-alias-interactive-bg-active: color-mix(in srgb, var(--eva-accent) 18%, transparent);
  --dsw-alias-interactive-bg-hover-solid: var(--eva-panel2);
  --dsw-alias-interactive-bg-hover-danger: color-mix(in srgb, var(--eva-alert) 14%, transparent);
  --dsw-alias-interactive-bg-hover-accent: color-mix(in srgb, var(--eva-accent) 16%, transparent);
  --dsw-alias-link: var(--eva-data);
  --dsw-alias-markdown-code-block: var(--eva-panel);
  --dsw-alias-markdown-code-block-banner: var(--eva-panel2);
  --dsw-alias-markdown-inline-code: var(--eva-panel2);
  --dsw-alias-markdown-tag: var(--eva-panel2);
  --dsw-alias-markdown-citation: var(--eva-panel2);
  --dsw-alias-markdown-placeholder: var(--eva-panel2);
  --dsw-alias-markdown-code-segment-selected: var(--eva-panel3);
  --dsw-alias-markdown-code-segment-unselected: var(--eva-panel2);
  --dsw-alias-scrollbar-bg-l1: color-mix(in srgb, var(--eva-accent) 24%, transparent);
  --dsw-alias-scrollbar-bg-l2: color-mix(in srgb, var(--eva-accent) 24%, transparent);
  --dsw-alias-scrollbar-hover-l1: color-mix(in srgb, var(--eva-accent) 52%, transparent);
  --dsw-alias-scrollbar-hover-l2: color-mix(in srgb, var(--eva-accent) 52%, transparent);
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
  --dsw-alias-markdown-document-selection: color-mix(in srgb, var(--eva-accent) 32%, transparent);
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
  --dsw-specific-sidebar-fill: linear-gradient(180deg, color-mix(in srgb, var(--eva-accent-2) 10%, var(--eva-panel)), var(--eva-panel));
  --dsw-specific-sidebar-tint: transparent;
  --dsw-specific-sidebar-wash-top: transparent;
  --dsw-specific-sidebar-wash-bottom: transparent;
  --dsw-specific-sidebar-wash-top-clear: transparent;
  --dsw-specific-sidebar-wash-bottom-clear: transparent;
  --dsw-specific-sidebar-glass-fill: color-mix(in srgb, var(--eva-paper) 64%, transparent);
  --dsw-specific-sidebar-glass-hover: color-mix(in srgb, var(--eva-paper) 34%, transparent);
  --dsw-specific-sidebar-glass-collapsed-fill: transparent;
  --dsw-specific-sidebar-nav-item-active: color-mix(in srgb, var(--eva-accent-2) 18%, var(--eva-panel2));
  --dsw-specific-sidebar-nav-item-active-accent: color-mix(in srgb, var(--eva-accent) 26%, transparent);
  --dsw-specific-bubble: color-mix(in srgb, var(--eva-accent-2) 12%, var(--eva-panel));
  --dsw-specific-bubble-highlight: color-mix(in srgb, var(--eva-accent) 20%, var(--eva-panel));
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
  --eva-tick-line: color-mix(in srgb, var(--eva-accent-2) 72%, transparent);
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 62%, var(--eva-line-strong));
  border-radius: 3px;
  background-color: var(--eva-panel);
  /* EVA-01 cockpit armor plating: 4 neon L-brackets + top pylon hazard stripe + bottom calibration ticks + subtle purple sheen */
  background-image:
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    repeating-linear-gradient(135deg, color-mix(in srgb, var(--eva-accent) 68%, transparent) 0 6px, color-mix(in srgb, var(--eva-accent-2) 36%, transparent) 6px 12px),
    repeating-linear-gradient(90deg, var(--eva-tick-line) 0 2px, transparent 2px 6px, var(--eva-tick-line) 6px 8px, transparent 8px 44px),
    linear-gradient(160deg, color-mix(in srgb, var(--eva-accent-2) 12%, transparent) 0%, transparent 45%, color-mix(in srgb, var(--eva-accent) 6%, transparent) 100%);
  background-size:
    16px 2.5px, 2.5px 16px,
    16px 2.5px, 2.5px 16px,
    16px 2.5px, 2.5px 16px,
    16px 2.5px, 2.5px 16px,
    calc(100% - 34px) 3.5px,
    calc(100% - 40px) 3px,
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
    inset 0 1px 0 color-mix(in srgb, var(--eva-accent) 26%, transparent),
    inset 0 0 0 1px color-mix(in srgb, var(--eva-accent-2) 26%, transparent),
    0 0 24px color-mix(in srgb, var(--eva-accent-2) 14%, transparent),
    0 10px 30px rgba(0, 0, 0, 0.36);
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}
html body[data-dsh-eva] [data-composer-card]::before {
  content: "EVA-01 // ENTRY PLUG · LCL LINK";
  position: absolute;
  top: -16px;
  left: 8px;
  padding: 1px 10px 1px 8px;
  background: var(--eva-panel2);
  border: 1px solid color-mix(in srgb, var(--eva-accent) 70%, var(--eva-accent-2));
  border-bottom: 0;
  font-family: var(--eva-font-mono);
  font-size: 8.5px;
  font-weight: 800;
  letter-spacing: 0.2em;
  color: var(--eva-accent);
  pointer-events: none;
  line-height: 1.35;
  clip-path: polygon(0 0, calc(100% - 7px) 0, 100% 100%, 0 100%);
}
html body[data-dsh-eva] [data-composer-card]::after {
  content: "TEST TYPE // MAGI-OK";
  position: absolute;
  top: -15px;
  right: 10px;
  padding: 1px 6px;
  font-family: var(--eva-font-mono);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--eva-accent-3);
  opacity: 0.85;
  pointer-events: none;
  line-height: 1.35;
}
html body[data-dsh-eva] [data-composer-card]:focus-within {
  --eva-tick-line: var(--eva-accent);
  border-color: var(--eva-accent);
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--eva-accent) 44%, transparent),
    0 0 0 1px color-mix(in srgb, var(--eva-accent) 30%, transparent),
    0 0 28px color-mix(in srgb, var(--eva-accent) 28%, transparent),
    0 12px 34px rgba(0, 0, 0, 0.42);
}
html body[data-dsh-eva] [data-composer-card]:focus-within::before {
  background: var(--eva-accent-fill);
  color: var(--eva-accent-on);
  border-color: var(--eva-accent);
  box-shadow: var(--eva-glow);
}

html body[data-dsh-eva] [data-conversation-scroll] {
  scrollbar-color: color-mix(in srgb, var(--eva-accent) 42%, transparent) transparent;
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
  border-top: 1px solid color-mix(in srgb, var(--eva-accent-2) 34%, transparent);
  background: linear-gradient(90deg, color-mix(in srgb, var(--eva-accent-2) 18%, transparent), color-mix(in srgb, var(--eva-accent) 8%, transparent) 42%, transparent 82%);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] h3 {
  font-size: 1.04em;
  letter-spacing: 0.04em;
  padding-left: 9px;
  border-left: 2.5px solid var(--eva-accent-3);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] blockquote {
  position: relative;
  border: 1px solid color-mix(in srgb, var(--eva-alert) 38%, var(--eva-line));
  border-left: 5px solid var(--eva-alert);
  padding: 8px 14px;
  background:
    repeating-linear-gradient(
      135deg,
      color-mix(in srgb, var(--eva-alert) 7%, transparent) 0 8px,
      transparent 8px 16px
    ),
    color-mix(in srgb, var(--eva-panel2) 74%, transparent);
  color: var(--eva-ink2);
  font-style: normal;
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :not(pre) > code {
  border: 1px solid color-mix(in srgb, var(--eva-accent) 38%, var(--eva-line));
  border-radius: 2px;
  padding: 0.08em 0.36em;
  font-size: 0.91em;
  font-family: var(--eva-font-mono);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] pre {
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 48%, var(--eva-line-strong));
  border-left: 3.5px solid var(--eva-accent);
  border-radius: 2px;
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--eva-accent) 18%, transparent),
    0 4px 18px rgba(0, 0, 0, 0.28);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(table) {
  border-collapse: collapse;
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 52%, var(--eva-line-strong));
  font-variant-numeric: tabular-nums;
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(th) {
  font-family: var(--eva-font-mono);
  font-size: 0.8em;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--eva-ink);
  background: color-mix(in srgb, var(--eva-accent-2) 22%, var(--eva-panel2));
  border-color: var(--eva-line-strong);
  border-bottom: 2px solid var(--eva-accent);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(td) {
  border-color: var(--eva-line);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(tbody tr:nth-child(even)) {
  background: color-mix(in srgb, var(--eva-accent-2) 7%, transparent);
}
html body[data-dsh-eva] [data-chat-flow] [data-message-bubble] {
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 55%, var(--eva-line));
  border-left: 4px solid var(--eva-accent);
  border-radius: 2px 5px 5px 2px;
  background: linear-gradient(135deg, color-mix(in srgb, var(--eva-accent-2) 18%, var(--eva-panel)), color-mix(in srgb, var(--eva-accent) 6%, var(--eva-panel)));
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--eva-accent) 22%, transparent),
    0 3px 14px rgba(0, 0, 0, 0.22);
}
html body[data-dsh-eva] [data-chat-flow] [data-message-bubble]:focus-visible {
  outline: 1px solid var(--eva-accent);
  outline-offset: 2px;
}

/* ============ 04 · shell overlay chrome (EVA-01 Pylons, Honeycomb, Watermark, Rulers) ============ */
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
/* Ambient EVA-01 purple-green perimeter energy aura */
html body[data-dsh-eva] .eva-hud__aura {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
}
html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="unit01"] .eva-hud__aura {
  opacity: 1;
  background:
    radial-gradient(48% 58% at 0% 10%, rgba(124, 58, 237, 0.22) 0%, transparent 72%),
    radial-gradient(46% 56% at 100% 90%, rgba(82, 255, 59, 0.13) 0%, transparent 72%),
    radial-gradient(36% 42% at 100% 6%, rgba(255, 140, 26, 0.1) 0%, transparent 70%);
}
/* NERV Central Dogma honeycomb hex grid around the screen perimeter */
html body[data-dsh-eva] .eva-hud__hex {
  position: absolute;
  inset: 0;
  opacity: var(--eva-hex-opacity);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath d='M28 0L56 16.33V49L28 65.33L0 49V16.33Z M28 98L56 81.67V49 M0 49V81.67L28 98' fill='none' stroke='%2352ff3b' stroke-opacity='0.78' stroke-width='1'/%3E%3C/svg%3E");
  background-size: 46px 80px;
  mask-image: radial-gradient(92% 84% at 50% 48%, transparent 46%, rgba(0, 0, 0, 0.55) 74%, #000 100%);
  transition: opacity 0.28s ease;
}
html body[data-dsh-eva][data-eva-variant="eoe"] .eva-hud__hex {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath d='M28 0L56 16.33V49L28 65.33L0 49V16.33Z M28 98L56 81.67V49 M0 49V81.67L28 98' fill='none' stroke='%23ffac1e' stroke-opacity='0.78' stroke-width='1'/%3E%3C/svg%3E");
}
html body[data-dsh-eva][data-eva-variant="roe"] .eva-hud__hex {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath d='M28 0L56 16.33V49L28 65.33L0 49V16.33Z M28 98L56 81.67V49 M0 49V81.67L28 98' fill='none' stroke='%23b884ff' stroke-opacity='0.82' stroke-width='1'/%3E%3C/svg%3E");
}
html body[data-dsh-eva][data-eva-variant="eva05"] .eva-hud__hex {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath d='M28 0L56 16.33V49L28 65.33L0 49V16.33Z M28 98L56 81.67V49 M0 49V81.67L28 98' fill='none' stroke='%23ffd44a' stroke-opacity='0.8' stroke-width='1'/%3E%3C/svg%3E");
}
html body[data-dsh-eva][data-eva-alert="on"] .eva-hud__hex {
  opacity: 0.32;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath d='M28 0L56 16.33V49L28 65.33L0 49V16.33Z M28 98L56 81.67V49 M0 49V81.67L28 98' fill='none' stroke='%23ff261b' stroke-opacity='0.95' stroke-width='1.2'/%3E%3C/svg%3E");
}
/* EVA-01 Shoulder Pylon Armor Conduits (left & right outer vertical accents) */
html body[data-dsh-eva] .eva-hud__pylon {
  position: absolute;
  top: 44px;
  bottom: 46px;
  width: 6px;
  opacity: 0.85;
}
html body[data-dsh-eva] .eva-hud__pylon--left {
  left: 0;
  background: linear-gradient(
    to bottom,
    var(--eva-accent-2) 0 18%,
    var(--eva-accent) 18% 32%,
    transparent 32% 36%,
    var(--eva-accent-2) 36% 74%,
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
    transparent 28% 32%,
    var(--eva-accent-2) 32% 76%,
    var(--eva-accent) 76% 100%
  );
  clip-path: polygon(0 10px, 100% 0, 100% 100%, 0 calc(100% - 10px));
}
html body[data-dsh-eva][data-ds-dark-theme] .eva-hud__pylon {
  box-shadow: var(--eva-glow);
}
/* Bottom-right EVA-01 Horned Silhouette + A.T. Field Tactical Watermark */
html body[data-dsh-eva] .eva-hud__unit01-bg {
  position: absolute;
  right: 18px;
  bottom: 44px;
  width: 148px;
  height: 148px;
  opacity: 0.14;
  transition: opacity 0.28s ease;
}
html body[data-dsh-eva][data-ds-dark-theme] .eva-hud__unit01-bg {
  opacity: 0.24;
  filter: drop-shadow(0 0 10px color-mix(in srgb, var(--eva-accent) 36%, transparent));
}
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__scan,
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__grain,
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__sweep,
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__vignette,
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__halftone {
  opacity: 0;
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
  opacity: 0.07;
  mask-image: linear-gradient(to bottom, #000 0 74%, transparent 94%);
  transition: opacity 0.2s ease;
}
html body[data-dsh-eva][data-ds-dark-theme] .eva-hud__scan {
  opacity: 0.13;
}
html body[data-dsh-eva] .eva-hud__grain {
  position: absolute;
  inset: 0;
  opacity: 0.04;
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
  background: radial-gradient(130% 100% at 50% 45%, transparent 52%, rgba(0, 0, 0, 0.4) 100%);
}
html body[data-dsh-eva][data-eva-alert="on"] .eva-hud__vignette {
  background: radial-gradient(120% 95% at 50% 48%, transparent 46%, rgba(255, 24, 16, 0.32) 100%);
  animation: eva-alert-vignette 2s ease-in-out infinite;
}
html body[data-dsh-eva] .eva-hud__halftone {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.28s ease;
}
html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="eva05"] .eva-hud__halftone {
  opacity: 0.34;
  background:
    radial-gradient(circle at 2px 2px, rgba(255, 196, 48, 0.52) 1.3px, transparent 1.7px) 0 0 / 12px 12px,
    radial-gradient(circle at 8px 8px, rgba(255, 108, 28, 0.42) 1.3px, transparent 1.7px) 0 0 / 12px 12px;
  mask-image: radial-gradient(108% 92% at 50% 50%, transparent 54%, #000 100%);
}
html body[data-dsh-eva] .eva-hud__sweep {
  position: absolute;
  left: 0;
  right: 0;
  height: 22vh;
  background: linear-gradient(to bottom, transparent, color-mix(in srgb, var(--eva-accent) 10%, transparent), transparent);
  animation: eva-sweep 15s linear infinite;
  opacity: 0.4;
  mask-image: linear-gradient(to bottom, #000 0 70%, transparent 94%);
  transition: opacity 0.2s ease;
}
html body[data-dsh-eva] .eva-hud__frame {
  position: absolute;
  inset: 5px 5px 34px 5px;
  border: 1px solid color-mix(in srgb, var(--eva-accent-2) 34%, var(--eva-line));
}
/* Top subtle EVA-01 tri-color energy bar */
html body[data-dsh-eva] .eva-hud__topbar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2.5px;
  background: var(--eva-grad);
  opacity: 0.92;
}
html body[data-dsh-eva][data-eva-alert="on"] .eva-hud__topbar {
  height: 6px;
  background: repeating-linear-gradient(135deg, #ff261b 0 12px, #090202 12px 24px);
  box-shadow: 0 0 18px rgba(255, 38, 27, 0.72);
}
/* Top double-tick calibration strip */
html body[data-dsh-eva] .eva-hud__top-ticks {
  position: absolute;
  top: 4px;
  left: 36px;
  right: 36px;
  height: 7px;
  opacity: 0.56;
  background:
    repeating-linear-gradient(
      90deg,
      var(--eva-tick) 0 2px,
      transparent 2px 6px,
      var(--eva-tick) 6px 8px,
      transparent 8px 80px
    ) left top / 100% 3px no-repeat,
    repeating-linear-gradient(
      90deg,
      transparent 0 3px,
      var(--eva-accent-3) 3px 5px,
      transparent 5px 80px
    ) left 4px / 100% 3px no-repeat;
}
html body[data-dsh-eva][data-ds-dark-theme] .eva-hud__top-ticks {
  opacity: 0.84;
  filter: drop-shadow(0 0 4px color-mix(in srgb, var(--eva-tick) 75%, transparent));
}
html body[data-dsh-eva] .eva-hud__corner {
  position: absolute;
  width: 24px;
  height: 24px;
  color: var(--eva-accent);
  opacity: 0.92;
}
html body[data-dsh-eva][data-ds-dark-theme] .eva-hud__corner {
  filter: drop-shadow(0 0 6px color-mix(in srgb, var(--eva-accent) 75%, transparent));
}
html body[data-dsh-eva] .eva-hud__corner--tl {
  top: 8px;
  left: 10px;
  border-top: 2.5px solid currentColor;
  border-left: 2.5px solid currentColor;
}
html body[data-dsh-eva] .eva-hud__corner--tr {
  top: 8px;
  right: 10px;
  border-top: 2.5px solid currentColor;
  border-right: 2.5px solid currentColor;
}
html body[data-dsh-eva] .eva-hud__corner--bl {
  left: 10px;
  bottom: 37px;
  border-bottom: 2.5px solid currentColor;
  border-left: 2.5px solid currentColor;
}
html body[data-dsh-eva] .eva-hud__corner--br {
  right: 10px;
  bottom: 37px;
  border-bottom: 2.5px solid currentColor;
  border-right: 2.5px solid currentColor;
}
html body[data-dsh-eva] .eva-hud__ruler {
  position: absolute;
  top: 56px;
  bottom: 64px;
  left: 7px;
  width: 11px;
  opacity: 0.58;
  background:
    repeating-linear-gradient(to bottom, color-mix(in srgb, var(--eva-tick) 62%, transparent) 0 1px, transparent 1px 8px) left / 5px 100% no-repeat,
    repeating-linear-gradient(to bottom, var(--eva-accent) 0 1.5px, transparent 1.5px 40px) left / 11px 100% no-repeat;
}
html body[data-dsh-eva] .eva-hud__ruler--right {
  left: auto;
  right: 7px;
  background:
    repeating-linear-gradient(to bottom, color-mix(in srgb, var(--eva-tick) 62%, transparent) 0 1px, transparent 1px 8px) right / 5px 100% no-repeat,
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
  opacity: 0.78;
}
html body[data-dsh-eva] .eva-hud__telemetry-accent {
  color: var(--eva-accent);
  text-shadow: var(--eva-glow);
}

/* ============ 05 · EVA-01 launch & Entry Plug boot screen (6.0s, click/Esc to enter) ============ */
html body[data-dsh-eva] .eva-card {
  position: fixed;
  inset: 0;
  z-index: 60;
  pointer-events: auto;
  cursor: pointer;
  display: grid;
  align-content: center;
  justify-content: start;
  padding: clamp(28px, 6.5vw, 108px);
  background:
    radial-gradient(62% 72% at 82% 50%, color-mix(in srgb, var(--eva-accent-2) 26%, transparent) 0%, transparent 72%),
    radial-gradient(46% 52% at 15% 18%, color-mix(in srgb, var(--eva-accent) 12%, transparent) 0%, transparent 70%),
    var(--eva-paper);
  overflow: hidden;
  animation: eva-card 6s cubic-bezier(0.22, 0.78, 0.2, 1) both;
}
html body[data-dsh-eva] .eva-card__hex {
  position: absolute;
  inset: 0;
  opacity: 0.22;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath d='M28 0L56 16.33V49L28 65.33L0 49V16.33Z M28 98L56 81.67V49 M0 49V81.67L28 98' fill='none' stroke='%2352ff3b' stroke-opacity='0.6' stroke-width='1'/%3E%3C/svg%3E");
  background-size: 52px 90px;
  mask-image: radial-gradient(95% 90% at 78% 50%, #000 0%, rgba(0, 0, 0, 0.35) 55%, transparent 92%);
  pointer-events: none;
}
html body[data-dsh-eva] .eva-card__bar-top,
html body[data-dsh-eva] .eva-card__bar {
  position: absolute;
  left: 0;
  width: 100%;
  height: 12px;
  background: repeating-linear-gradient(
    135deg,
    var(--eva-accent) 0 14px,
    var(--eva-paper) 14px 26px,
    var(--eva-accent-3) 26px 32px,
    var(--eva-paper) 32px 44px
  );
  opacity: 0.94;
}
html body[data-dsh-eva] .eva-card__bar-top { top: 0; }
html body[data-dsh-eva] .eva-card__bar { bottom: 0; }

/* Right-side EVA-01 Horned Mecha Crest + A.T. Field Octagon Lock */
html body[data-dsh-eva] .eva-card__mecha {
  position: absolute;
  right: clamp(-30px, 4vw, 72px);
  top: 50%;
  width: clamp(260px, 40vw, 520px);
  height: clamp(260px, 40vw, 520px);
  transform: translateY(-50%);
  pointer-events: none;
  opacity: 0.92;
}
html body[data-dsh-eva] .eva-card__atfield-outer {
  transform-origin: 120px 120px;
  animation: eva-spin-cw 24s linear infinite;
}
html body[data-dsh-eva] .eva-card__atfield-inner {
  transform-origin: 120px 120px;
  animation: eva-spin-ccw 15s linear infinite;
}
html body[data-dsh-eva] .eva-card__eye-flare {
  filter: drop-shadow(0 0 8px var(--eva-accent)) drop-shadow(0 0 18px var(--eva-accent));
  animation: eva-eye-ignite 0.85s ease-out 0.28s both;
}

/* Boot diagnostics strip */
html body[data-dsh-eva] .eva-card__boot {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px 10px;
  margin-bottom: clamp(12px, 1.8vw, 20px);
  font-family: var(--eva-font-mono);
  font-size: clamp(9px, 0.82vw, 11px);
  font-weight: 800;
  letter-spacing: 0.18em;
}
html body[data-dsh-eva] .eva-card__magi-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border: 1px solid var(--eva-accent-2);
  background: color-mix(in srgb, var(--eva-accent-2) 20%, transparent);
  color: var(--eva-ink);
  animation: eva-chip-in 0.35s ease-out both;
}
html body[data-dsh-eva] .eva-card__magi-chip:nth-child(1) { animation-delay: 0.12s; }
html body[data-dsh-eva] .eva-card__magi-chip:nth-child(2) { animation-delay: 0.3s; }
html body[data-dsh-eva] .eva-card__magi-chip:nth-child(3) { animation-delay: 0.48s; }
html body[data-dsh-eva] .eva-card__magi-chip--ok {
  border-color: var(--eva-accent);
  background: color-mix(in srgb, var(--eva-accent) 18%, transparent);
  color: var(--eva-accent);
  box-shadow: var(--eva-glow);
  animation-delay: 0.68s;
}
/* Synchro charge progress bar */
html body[data-dsh-eva] .eva-card__charge {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 10px;
  width: clamp(240px, 38vw, 480px);
  margin-bottom: clamp(16px, 2.2vw, 26px);
  font-family: var(--eva-font-mono);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.22em;
  color: var(--eva-accent);
}
html body[data-dsh-eva] .eva-card__charge-track {
  position: relative;
  flex: 1 1 auto;
  height: 6px;
  border: 1px solid color-mix(in srgb, var(--eva-accent) 60%, var(--eva-accent-2));
  background: color-mix(in srgb, var(--eva-panel2) 70%, transparent);
  overflow: hidden;
}
html body[data-dsh-eva] .eva-card__charge-fill {
  position: absolute;
  inset: 0;
  background: var(--eva-grad);
  box-shadow: var(--eva-glow);
  transform-origin: left center;
  animation: eva-rule 1.15s cubic-bezier(0.22, 0.85, 0.25, 1) 0.45s both;
}

html body[data-dsh-eva] .eva-card__top {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 10px;
  animation: eva-line 0.6s cubic-bezier(0.22, 0.78, 0.2, 1) 0.5s both;
}
html body[data-dsh-eva] .eva-card__no {
  font-family: var(--eva-font-display);
  font-weight: 900;
  font-size: clamp(20px, 2.4vw, 34px);
  letter-spacing: 0.14em;
  color: var(--eva-ink);
  transform: scaleX(0.8);
  transform-origin: left center;
  text-shadow: var(--eva-title-glow);
}
html body[data-dsh-eva] .eva-card__ep {
  font-family: var(--eva-font-mono);
  font-size: clamp(10px, 0.92vw, 14px);
  font-weight: 800;
  letter-spacing: 0.34em;
  color: var(--eva-accent-3);
}
html body[data-dsh-eva] .eva-card__rule {
  position: relative;
  z-index: 2;
  width: clamp(240px, 40vw, 560px);
  height: 3px;
  background: var(--eva-grad);
  margin-bottom: clamp(16px, 2.4vw, 30px);
  transform-origin: left center;
  animation: eva-rule 0.75s cubic-bezier(0.2, 0.9, 0.2, 1) 0.55s both;
}
html body[data-dsh-eva] .eva-card__rule::after {
  content: "";
  position: absolute;
  right: 0;
  top: -3px;
  width: 9px;
  height: 9px;
  background: var(--eva-accent);
  box-shadow: var(--eva-glow);
}
html body[data-dsh-eva] .eva-card__title {
  position: relative;
  z-index: 2;
  display: grid;
  gap: 0.01em;
  font-family: var(--eva-font-display);
  font-weight: 900;
  font-size: clamp(54px, 12.2vw, 172px);
  line-height: 0.86;
  letter-spacing: -0.025em;
  color: var(--eva-ink);
  transform: scaleX(0.78);
  transform-origin: left center;
  text-shadow: var(--eva-title-glow);
}
html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="eva05"] .eva-card__title {
  color: rgba(255, 232, 140, 0.24);
  -webkit-text-stroke: 2px rgba(255, 244, 184, 0.92);
  text-shadow: 0 0 14px rgba(255, 210, 72, 0.6);
}
html body[data-dsh-eva] .eva-card__title > span {
  display: block;
  animation: eva-line 0.72s cubic-bezier(0.22, 0.78, 0.2, 1) 0.7s both;
}
html body[data-dsh-eva] .eva-card__title > span:nth-child(2) {
  animation-delay: 0.88s;
}
html body[data-dsh-eva] .eva-card__sub {
  position: relative;
  z-index: 2;
  margin-top: clamp(12px, 1.6vw, 22px);
  font-family: var(--eva-font-display);
  font-weight: 700;
  font-size: clamp(17px, 2.3vw, 32px);
  letter-spacing: 0.08em;
  color: var(--eva-ink2);
  transform: scaleX(0.8);
  transform-origin: left center;
  animation: eva-line 0.72s cubic-bezier(0.22, 0.78, 0.2, 1) 1.05s both;
}
html body[data-dsh-eva] .eva-card__foot {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  gap: 10px 26px;
  margin-top: clamp(20px, 2.8vw, 34px);
  font-family: var(--eva-font-mono);
  font-size: clamp(9px, 0.8vw, 12px);
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: var(--eva-ink3);
  animation: eva-line 0.6s ease-out 1.2s both;
}
html body[data-dsh-eva] .eva-card__foot > span:first-child {
  color: var(--eva-accent);
  font-weight: 800;
}
html body[data-dsh-eva] .eva-card__enter {
  position: absolute;
  z-index: 3;
  right: clamp(20px, 3.2vw, 48px);
  bottom: 26px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 16px 5px 12px;
  border: 1px solid var(--eva-accent);
  background: color-mix(in srgb, var(--eva-accent) 16%, var(--eva-paper));
  color: var(--eva-accent);
  font-family: var(--eva-font-mono);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.22em;
  clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 100%, 0 100%);
  box-shadow: var(--eva-glow);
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
  background: linear-gradient(90deg, color-mix(in srgb, var(--eva-accent-2) 14%, var(--eva-paper)), var(--eva-paper) 34%, color-mix(in srgb, var(--eva-accent) 7%, var(--eva-paper)));
  border-top: 1px solid color-mix(in srgb, var(--eva-accent-2) 48%, var(--eva-line-strong));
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
  opacity: 0.95;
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
  background: repeating-linear-gradient(
    -45deg,
    color-mix(in srgb, var(--eva-accent-on) 30%, transparent) 0 3px,
    transparent 3px 6px
  );
  clip-path: polygon(4px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
}
html body[data-dsh-eva][data-eva-pulse] .eva-bar::before {
  animation: eva-charge 0.62s cubic-bezier(0.22, 0.78, 0.2, 1) both;
}
html body[data-dsh-eva][data-eva-pulse] .eva-bar__slot {
  animation: eva-pulse 0.5s ease-out both;
}
html body[data-dsh-eva] .eva-bar__slot:hover {
  filter: brightness(1.14);
}
html body[data-dsh-eva] .eva-bar__slot:focus-visible {
  outline: 2px solid var(--eva-ink);
  outline-offset: 1px;
}
html body[data-dsh-eva] .eva-bar__slot-next {
  margin-left: 2px;
  opacity: 0.7;
  font-size: 9px;
  line-height: 1;
}
html body[data-dsh-eva] .eva-bar__slot-dot {
  width: 5px;
  height: 5px;
  background: currentColor;
  transform: rotate(45deg);
}
html body[data-dsh-eva] .eva-bar__org {
  color: var(--eva-ink);
  font-weight: 800;
  letter-spacing: 0.24em;
}
html body[data-dsh-eva] .eva-bar__sep {
  width: 1px;
  height: 12px;
  background: var(--eva-line-strong);
}
html body[data-dsh-eva] .eva-bar__magi {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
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
html body[data-dsh-eva] .eva-bar__wave-svg {
  display: block;
  width: 54px;
  height: 13px;
  overflow: hidden;
}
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
html body[data-dsh-eva][data-eva-alert="on"] .eva-bar__wave-path {
  animation-duration: 0.72s;
}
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
html body[data-dsh-eva] .eva-bar__btn:hover {
  border-color: var(--eva-accent);
  color: var(--eva-ink);
  background: var(--eva-panel2);
}
html body[data-dsh-eva] .eva-bar__btn[aria-pressed="true"] {
  border-color: color-mix(in srgb, var(--eva-accent) 82%, transparent);
  color: var(--eva-ink);
}
html body[data-dsh-eva] .eva-bar__btn--alert {
  border-color: color-mix(in srgb, var(--eva-alert) 60%, var(--eva-line-strong));
  color: var(--eva-alert);
}
html body[data-dsh-eva] .eva-bar__btn--alert[aria-pressed="true"] {
  background: var(--eva-alert);
  border-color: var(--eva-alert);
  color: #fff6f5;
  box-shadow: 0 0 14px rgba(255, 38, 27, 0.72);
  animation: eva-led 1.1s ease-in-out infinite;
}
html body[data-dsh-eva] .eva-bar__btn:focus-visible {
  outline: 1.5px solid var(--eva-accent);
  outline-offset: 1px;
}
html body[data-dsh-eva] .eva-bar__btn-dot {
  width: 4px;
  height: 4px;
  border-radius: 1px;
  background: var(--eva-ink3);
}
html body[data-dsh-eva] .eva-bar__btn[aria-pressed="true"] .eva-bar__btn-dot {
  background: var(--eva-accent);
  box-shadow: var(--eva-glow);
}
html body[data-dsh-eva] .eva-bar__btn--alert[aria-pressed="true"] .eva-bar__btn-dot {
  background: #fff6f5;
  box-shadow: none;
}
html body[data-dsh-eva] .eva-bar__spacer {
  flex: 1 1 auto;
  min-width: 8px;
}
html body[data-dsh-eva] .eva-bar__meter {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
html body[data-dsh-eva] .eva-bar__label {
  color: var(--eva-ink3);
  font-size: 8.5px;
  letter-spacing: 0.2em;
  white-space: nowrap;
}
html body[data-dsh-eva] .eva-bar__active {
  color: var(--eva-accent);
  font-weight: 800;
  letter-spacing: 0.12em;
  text-shadow: var(--eva-glow);
}
html body[data-dsh-eva] .eva-bar__clock {
  color: var(--eva-ink);
  font-weight: 700;
  letter-spacing: 0.12em;
}
html body[data-dsh-eva] .eva-bar__zone {
  color: var(--eva-ink3);
  letter-spacing: 0.1em;
}

/* ============ 07 · EVA-01 brand mark, Hero EVA-01 centerpiece & wordmark ============ */
html body[data-dsh-eva] .eva-mark {
  display: block;
  filter: drop-shadow(0 0 6px color-mix(in srgb, var(--eva-accent) 50%, transparent));
}
html body[data-dsh-eva] .eva-mark__armor {
  fill: color-mix(in srgb, var(--eva-accent-2) 28%, var(--eva-panel));
  stroke: var(--eva-accent-2);
  stroke-width: 1.4;
  stroke-linejoin: miter;
}
html body[data-dsh-eva] .eva-mark__horn {
  fill: var(--eva-accent-2);
  stroke: var(--eva-accent);
  stroke-width: 0.9;
}
html body[data-dsh-eva] .eva-mark__eye {
  fill: var(--eva-accent);
  filter: drop-shadow(0 0 4px var(--eva-accent));
}
html body[data-dsh-eva] .eva-mark__pylon {
  fill: var(--eva-accent-3);
}
html body[data-dsh-eva] .eva-mark__core {
  fill: var(--eva-alert);
}
/* Hero EVA-01 Centerpiece Emblem */
html body[data-dsh-eva] .eva-hero-wrap {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
html body[data-dsh-eva] .eva-hero-crest {
  display: block;
  filter:
    drop-shadow(0 0 10px color-mix(in srgb, var(--eva-accent-2) 55%, transparent))
    drop-shadow(0 0 18px color-mix(in srgb, var(--eva-accent) 34%, transparent));
}
html body[data-dsh-eva] .eva-hero-crest__ring-outer {
  fill: none;
  stroke: var(--eva-accent-2);
  stroke-width: 1.1;
  stroke-dasharray: 8 4;
  opacity: 0.85;
  transform-origin: 40px 40px;
  animation: eva-spin-cw 22s linear infinite;
}
html body[data-dsh-eva] .eva-hero-crest__ring-mid {
  fill: none;
  stroke: var(--eva-accent);
  stroke-width: 1.1;
  opacity: 0.72;
  transform-origin: 40px 40px;
  animation: eva-spin-ccw 15s linear infinite;
}
html body[data-dsh-eva] .eva-hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 10px;
  border: 1px solid color-mix(in srgb, var(--eva-accent) 60%, var(--eva-accent-2));
  background: color-mix(in srgb, var(--eva-accent-2) 22%, var(--eva-panel));
  font-family: var(--eva-font-mono);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.24em;
  color: var(--eva-accent);
  text-shadow: var(--eva-glow);
  clip-path: polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%);
  white-space: nowrap;
}
html body[data-dsh-eva] .eva-wordmark {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  line-height: 1.15;
}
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

/* ============ 08 · motion and responsive ============ */
@keyframes eva-sweep {
  0% { transform: translateY(-26vh); }
  100% { transform: translateY(112vh); }
}
@keyframes eva-charge {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(0); }
}
@keyframes eva-pulse {
  0% { filter: brightness(1.6); }
  100% { filter: brightness(1); }
}
@keyframes eva-led {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.32; }
}
@keyframes eva-alert-vignette {
  0%, 100% { opacity: 0.9; }
  50% { opacity: 0.36; }
}
@keyframes eva-spin-cw {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes eva-spin-ccw {
  0% { transform: rotate(360deg); }
  100% { transform: rotate(0deg); }
}
@keyframes eva-wave-scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-36px); }
}
@keyframes eva-chip-in {
  0% { opacity: 0; transform: translateX(-8px); }
  100% { opacity: 1; transform: translateX(0); }
}
@keyframes eva-eye-ignite {
  0% { opacity: 0; transform: scaleY(0.1); }
  40% { opacity: 1; transform: scaleY(1.35); }
  100% { opacity: 1; transform: scaleY(1); }
}
/* 6.0s cinematic launch card: crisp entrance (0-5%), generous readable hold (5-90%), smooth exit (90-100%) */
@keyframes eva-card {
  0% { opacity: 0; }
  5% { opacity: 1; }
  90% { opacity: 1; }
  100% { opacity: 0; visibility: hidden; }
}
@keyframes eva-rule {
  0% { transform: scaleX(0); }
  100% { transform: scaleX(1); }
}
@keyframes eva-line {
  0% { opacity: 0; transform: translateY(0.16em); }
  100% { opacity: 1; transform: translateY(0); }
}
@media (max-width: 1120px) {
  html body[data-dsh-eva] .eva-bar__wave { display: none; }
}
@media (max-width: 960px) {
  html body[data-dsh-eva] .eva-bar__magi,
  html body[data-dsh-eva] .eva-hud__telemetry,
  html body[data-dsh-eva] .eva-hud__unit01-bg { display: none; }
}
@media (max-width: 820px) {
  html body[data-dsh-eva] .eva-hud__ruler,
  html body[data-dsh-eva] .eva-hud__pylon,
  html body[data-dsh-eva] .eva-hud__top-ticks { display: none; }
  html body[data-dsh-eva] .eva-bar__meter--active { display: none; }
  html body[data-dsh-eva] [data-composer-card]::after { display: none; }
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
  html body[data-dsh-eva] .eva-card__atfield-outer,
  html body[data-dsh-eva] .eva-card__atfield-inner,
  html body[data-dsh-eva] .eva-hud__vignette,
  html body[data-dsh-eva] .eva-bar__cell-bar,
  html body[data-dsh-eva] .eva-bar__btn--alert { animation: none; }
  html body[data-dsh-eva] .eva-card { animation-duration: 2.6s; }
  html body[data-dsh-eva] .eva-card__rule,
  html body[data-dsh-eva] .eva-card__charge-fill,
  html body[data-dsh-eva] .eva-card__top,
  html body[data-dsh-eva] .eva-card__title > span,
  html body[data-dsh-eva] .eva-card__sub,
  html body[data-dsh-eva] .eva-card__foot,
  html body[data-dsh-eva] .eva-card__magi-chip,
  html body[data-dsh-eva] .eva-card__eye-flare { animation-duration: 0.01s; animation-delay: 0s; }
  html body[data-dsh-eva] [data-composer-card] { transition: none; }
}
`

    /* ------------------------------------------------------------------ *
     * Shared state: UNIT-01 flagship default + EOE / ROE / EVA-05 cycle.
     * ------------------------------------------------------------------ */
    const VARIANTS = [
      { id: 'unit01', label: 'UNIT-01', pattern: 'EVA-01 // TEST TYPE', source: '初号機 · 起動', sub: '汎用人型決戦対話端末・初号機起動' },
      { id: 'eoe', label: 'EOE', pattern: 'PATTERN: AMBER', source: 'TV · 第壱話', sub: '汎用対話端末、起動' },
      { id: 'roe', label: 'ROE', pattern: 'PATTERN: VIOLET', source: '新劇場版 · 序', sub: '汎用対話端末、再構築' },
      { id: 'eva05', label: 'EVA-05', pattern: 'PATTERN: GOLD', source: '破 · 局地限用', sub: 'PROVISIONAL UNIT · ONLINE' },
    ]
    const STORAGE_KEY = 'dsh-eva-ui/variant-v2'
    const CRT_KEY = 'dsh-eva-ui/crt'
    const INTRO_KEY = 'dsh-eva-ui/intro-v2'
    const VARIANT_EVENT = 'dsh-eva-ui:variant'
    const CRT_EVENT = 'dsh-eva-ui:crt'
    const ALERT_EVENT = 'dsh-eva-ui:alert'
    const CARD_EVENT = 'dsh-eva-ui:card'

    let alertActive = false
    let pulseTimer = 0

    function isVariant(id) {
      return VARIANTS.some(v => v.id === id)
    }

    function readVariant() {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY)
        if (isVariant(stored)) return stored
      } catch (error) {
        // Blocked storage falls back to flagship UNIT-01 palette.
      }
      return 'unit01'
    }

    function readCrt() {
      try {
        return window.localStorage.getItem(CRT_KEY) === 'off' ? 'off' : 'on'
      } catch (error) {
        return 'on'
      }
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
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch (error) {
        // Persistence is cosmetic.
      }
      window.dispatchEvent(new CustomEvent(VARIANT_EVENT, { detail: next }))
    }

    function applyCrt(mode) {
      const next = mode === 'off' ? 'off' : 'on'
      const body = document.body
      if (body) body.setAttribute('data-eva-crt', next)
      try {
        window.localStorage.setItem(CRT_KEY, next)
      } catch (error) {
        // Ignore storage restrictions.
      }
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
      const toggle = useCallback(() => {
        applyCrt(readCrt() === 'off' ? 'on' : 'off')
      }, [])
      return [crt, toggle]
    }

    function useAlert() {
      const [alert, setAlert] = useState(() => alertActive)
      useEffect(() => {
        const sync = () => setAlert(alertActive)
        window.addEventListener(ALERT_EVENT, sync)
        return () => window.removeEventListener(ALERT_EVENT, sync)
      }, [])
      const toggle = useCallback(() => {
        applyAlert(!alertActive)
      }, [])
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

    function pad(value) {
      return String(value).padStart(2, '0')
    }

    function formatElapsed(ms) {
      const total = Math.max(0, Math.floor(ms / 1000))
      const hh = Math.floor(total / 3600)
      const mm = Math.floor((total % 3600) / 60)
      const ss = total % 60
      return hh > 0 ? pad(hh) + ':' + pad(mm) + ':' + pad(ss) : pad(mm) + ':' + pad(ss)
    }

    /* ------------------------------------------------------------------ *
     * Artwork: EVA-01 Horned Mecha Crest (Sidebar, Hero Centerpiece & Boot).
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
      /* Center horn */
      h('polygon', { className: 'eva-mark__horn', points: '16,1.2 18.2,11 16,13 13.8,11' }),
      /* Side armor crest + cheek plates */
      h('path', { className: 'eva-mark__armor', d: 'M16 7.5 26 12.2 24.4 22.8 16 29.5 7.6 22.8 6 12.2Z' }),
      /* Forehead pylon accent */
      h('polygon', { className: 'eva-mark__pylon', points: '16,12.8 18,14.8 16,16.5 14,14.8' }),
      /* Iconic glowing twin slit eyes */
      h('polygon', { className: 'eva-mark__eye', points: '8.6,15.8 14.8,17.8 9.8,19.4' }),
      h('polygon', { className: 'eva-mark__eye', points: '23.4,15.8 17.2,17.8 22.2,19.4' }),
      /* Chin vent / crimson core */
      h('polygon', { className: 'eva-mark__core', points: '16,22.4 18.6,25 16,27.2 13.4,25' }))
    }

    function HeroUnit01(props) {
      const size = props.size ? Math.max(props.size, 64) : 72
      return h('span', { className: 'eva-hero-wrap' },
        h('svg', {
          className: props.className ? 'eva-hero-crest ' + props.className : 'eva-hero-crest',
          width: size,
          height: size,
          style: { width: size + 'px', height: size + 'px' },
          viewBox: '0 0 80 80',
          fill: 'none',
          'aria-hidden': true,
          focusable: false,
        },
        /* Outer rotating A.T. Field octagon */
        h('polygon', {
          className: 'eva-hero-crest__ring-outer',
          points: '40,3 66.2,13.8 77,40 66.2,66.2 40,77 13.8,66.2 3,40 13.8,13.8',
        }),
        /* Counter-rotating inner octagon */
        h('polygon', {
          className: 'eva-hero-crest__ring-mid',
          points: '40,10 61.2,18.8 70,40 61.2,61.2 40,70 18.8,61.2 10,40 18.8,18.8',
        }),
        /* Shoulder pylon wing accents */
        h('polygon', { className: 'eva-mark__pylon', points: '13,26 19,20 22,42 15,44', opacity: '0.78' }),
        h('polygon', { className: 'eva-mark__pylon', points: '67,26 61,20 58,42 65,44', opacity: '0.78' }),
        /* EVA-01 Horned Mecha Head */
        h('polygon', { className: 'eva-mark__horn', points: '40,6 44.5,27 40,31 35.5,27' }),
        h('path', { className: 'eva-mark__armor', d: 'M40 21 60 30.5 56.5 54 40 68 23.5 54 20 30.5Z' }),
        /* Forehead chevron */
        h('polygon', { className: 'eva-mark__pylon', points: '40,31 44.2,35.2 40,38.8 35.8,35.2' }),
        /* Glowing fluorescent neon-green eyes */
        h('polygon', { className: 'eva-mark__eye', points: '24.5,38.5 37.5,42.5 27,46' }),
        h('polygon', { className: 'eva-mark__eye', points: '55.5,38.5 42.5,42.5 53,46' }),
        /* Jaw armor lines + crimson core */
        h('path', { d: 'M29 53L40 61L51 53', stroke: 'var(--eva-accent)', 'stroke-width': '1.2', opacity: '0.8' }),
        h('polygon', { className: 'eva-mark__core', points: '40,51.5 44.5,56.5 40,60.5 35.5,56.5' })),
        h('span', { className: 'eva-hero-tag', 'aria-hidden': true }, 'EVANGELION UNIT-01 // TEST TYPE'))
    }

    /* ------------------------------------------------------------------ *
     * Shell overlay: EVA-01 aura, honeycomb mesh, shoulder pylons,
     * dual rulers, Unit-01 watermark & 6.0s cinematic launch screen.
     * ------------------------------------------------------------------ */
    function EvaHud() {
      const [variant] = useVariant()
      const [alert] = useAlert()
      const reduced = prefersReducedMotion()
      const [card, setCard] = useState(() => {
        try {
          if (window.sessionStorage.getItem(INTRO_KEY)) return 0
          window.sessionStorage.setItem(INTRO_KEY, '1')
        } catch (error) {
          return 1
        }
        return 1
      })

      const dismissCard = useCallback(() => setCard(0), [])

      useEffect(() => {
        const replay = () => setCard(c => c + 1)
        window.addEventListener(CARD_EVENT, replay)
        return () => window.removeEventListener(CARD_EVENT, replay)
      }, [])

      useEffect(() => {
        const onKey = (ev) => {
          if (ev.key === 'Escape') {
            if (card) setCard(0)
            else if (alertActive) applyAlert(false)
          }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [card])

      useEffect(() => {
        if (!card) return undefined
        const timer = window.setTimeout(() => setCard(0), reduced ? 2600 : 6000)
        return () => window.clearTimeout(timer)
      }, [card, reduced])

      const variantInfo = VARIANTS.find(v => v.id === variant) || VARIANTS[0]

      return h('div', { className: 'eva-hud' },
        h('div', { className: 'eva-hud__aura' }),
        h('div', { className: 'eva-hud__hex' }),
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
        /* Subtle EVA-01 Horned Crest & A.T. Field Watermark in bottom-right margin */
        h('svg', { className: 'eva-hud__unit01-bg', viewBox: '0 0 120 120', fill: 'none', 'aria-hidden': true },
          h('polygon', {
            points: '60,6 98,22 114,60 98,98 60,114 22,98 6,60 22,22',
            stroke: 'var(--eva-accent-2)',
            'stroke-width': '1',
            'stroke-dasharray': '6 4',
          }),
          h('polygon', { points: '60,14 66,42 60,47 54,42', stroke: 'var(--eva-accent)', 'stroke-width': '1.2' }),
          h('path', { d: 'M60 32 88 46 83 80 60 100 37 80 32 46Z', stroke: 'var(--eva-accent-2)', 'stroke-width': '1.4' }),
          h('polygon', { points: '38,58 56,64 42,69', fill: 'var(--eva-accent)' }),
          h('polygon', { points: '82,58 64,64 78,69', fill: 'var(--eva-accent)' })),
        h('div', { className: 'eva-hud__telemetry', 'aria-hidden': true },
          h('span', { className: 'eva-hud__telemetry-accent' },
            alert ? 'EMERGENCY // BERSERK' : variantInfo.pattern),
          h('span', null, 'NERV · TOKYO-3 // MAGI-01')),
        card ? h('div', {
          className: 'eva-card',
          key: card,
          role: 'dialog',
          'aria-label': 'EVA-01 launch boot screen',
          onClick: dismissCard,
        },
        h('div', { className: 'eva-card__hex' }),
        h('div', { className: 'eva-card__bar-top' }),
        /* Giant EVA-01 Horned Mecha Crest + Concentric A.T. Field Octagon */
        h('svg', { className: 'eva-card__mecha', viewBox: '0 0 240 240', fill: 'none', 'aria-hidden': true },
          h('polygon', {
            className: 'eva-card__atfield-outer',
            points: '120,8 199,41 232,120 199,199 120,232 41,199 8,120 41,41',
            stroke: 'var(--eva-accent-2)',
            'stroke-width': '1.6',
            'stroke-dasharray': '12 6',
          }),
          h('polygon', {
            className: 'eva-card__atfield-inner',
            points: '120,26 186,54 214,120 186,186 120,214 54,186 26,120 54,54',
            stroke: 'var(--eva-accent)',
            'stroke-width': '1.2',
            opacity: '0.72',
          }),
          h('path', { d: 'M120 0V240M0 120H240', stroke: 'var(--eva-accent-2)', 'stroke-width': '0.8', opacity: '0.4' }),
          /* EVA-01 Shoulder Pylons */
          h('polygon', { points: '38,76 58,56 68,128 46,136', fill: 'color-mix(in srgb, var(--eva-accent-2) 26%, transparent)', stroke: 'var(--eva-accent-3)', 'stroke-width': '1.4' }),
          h('polygon', { points: '202,76 182,56 172,128 194,136', fill: 'color-mix(in srgb, var(--eva-accent-2) 26%, transparent)', stroke: 'var(--eva-accent-3)', 'stroke-width': '1.4' }),
          /* EVA-01 Horn & Armored Faceplate */
          h('polygon', { points: '120,22 134,82 120,94 106,82', fill: 'color-mix(in srgb, var(--eva-accent-2) 45%, transparent)', stroke: 'var(--eva-accent)', 'stroke-width': '1.6' }),
          h('path', { d: 'M120 64 178 92 168 164 120 204 72 164 62 92Z', fill: 'color-mix(in srgb, var(--eva-accent-2) 22%, var(--eva-paper))', stroke: 'var(--eva-accent-2)', 'stroke-width': '2' }),
          h('polygon', { points: '120,94 132,106 120,117 108,106', fill: 'var(--eva-accent-3)', opacity: '0.9' }),
          /* Igniting Fluorescent-Green Twin Eyes */
          h('g', { className: 'eva-card__eye-flare' },
            h('polygon', { points: '74,118 113,130 82,140', fill: 'var(--eva-accent)' }),
            h('polygon', { points: '166,118 127,130 158,140', fill: 'var(--eva-accent)' })),
          /* Jaw stripe & Crimson Core */
          h('path', { d: 'M86 160L120 184L154 160', stroke: 'var(--eva-accent)', 'stroke-width': '2', opacity: '0.85' }),
          h('polygon', { points: '120,156 132,170 120,182 108,170', fill: 'var(--eva-alert)' })),
        /* Staged MAGI & Entry Plug Boot Chips */
        h('div', { className: 'eva-card__boot' },
          h('span', { className: 'eva-card__magi-chip' }, 'LCL FILL · COMPLETE'),
          h('span', { className: 'eva-card__magi-chip' }, 'MELCHIOR · BALTHASAR · CASPER'),
          h('span', { className: 'eva-card__magi-chip' }, 'A.T. FIELD · NEUTRAL'),
          h('span', { className: 'eva-card__magi-chip eva-card__magi-chip--ok' }, 'EVA-01 LAUNCH READY')),
        /* Animated Synchro Charge Bar */
        h('div', { className: 'eva-card__charge', 'aria-hidden': true },
          h('span', null, 'SYNCHRO'),
          h('span', { className: 'eva-card__charge-track' },
            h('span', { className: 'eva-card__charge-fill' })),
          h('span', null, 'LINK OK')),
        h('div', { className: 'eva-card__top' },
          h('span', { className: 'eva-card__no' }, '第壱話'),
          h('span', { className: 'eva-card__ep' }, 'EPISODE:01 // EVANGELION UNIT-01')),
        h('div', { className: 'eva-card__rule' }),
        h('div', { className: 'eva-card__title' },
          h('span', null, 'DEEPSEEK'),
          h('span', null, 'HARNESS')),
        h('div', { className: 'eva-card__sub' }, variantInfo.sub),
        h('div', { className: 'eva-card__foot' },
          h('span', null, variantInfo.label + ' // ' + variantInfo.source),
          h('span', null, 'NERV HQ · CENTRAL DOGMA TERMINAL')),
        h('span', { className: 'eva-card__enter' }, 'ENTER TERMINAL // ESC'),
        h('div', { className: 'eva-card__bar' })) : null)
    }

    /* ------------------------------------------------------------------ *
     * Bottom MAGI operations rail.
     * Slanted palette slot (UNIT-01 → EOE → ROE → EVA-05), MAGI tri-core,
     * live Synchro waveform, CRT / CARD / ALERT controls, ACTIVE & LOCAL.
     * ------------------------------------------------------------------ */
    function EvaBar() {
      const [variant, cycle] = useVariant()
      const [crt, toggleCrt] = useCrt()
      const [alert, toggleAlert] = useAlert()
      const now = useClock()
      const mountedAt = useRef(Date.now())
      const info = VARIANTS.find(v => v.id === variant) || VARIANTS[0]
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
          title: 'Toggle CRT scanlines, grain and vignette',
          'aria-label': 'CRT optics ' + (crt === 'on' ? 'enabled' : 'disabled'),
        },
        h('span', { className: 'eva-bar__btn-dot', 'aria-hidden': true }),
        h('span', null, 'CRT')),
        h('button', {
          type: 'button',
          className: 'eva-bar__btn eva-bar__btn--card',
          onClick: triggerTitleCard,
          title: 'Replay EVA-01 launch & title card',
          'aria-label': 'Replay boot title card',
        }, 'CARD'),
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
    function SidebarMark(props) {
      return h(Unit01Crest, { size: props.size || 24 })
    }

    function SidebarName() {
      return h('span', { className: 'eva-wordmark' },
        h('span', { className: 'eva-wordmark__main' }, 'EVA-01 · HARNESS'),
        h('span', { className: 'eva-wordmark__sub' }, '初号機 // TEST TYPE-01'))
    }

    function HeroMark(props) {
      return h(HeroUnit01, { size: props.size ? Math.max(props.size, 68) : 72, className: props.className })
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
