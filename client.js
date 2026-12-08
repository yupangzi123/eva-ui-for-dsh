window.__ModuleLoader__.load({
  id: 'dsh-eva-ui',
  factory(require) {
    const React = require('react')
    const { useCallback, useEffect, useRef, useState } = React
    const h = React.createElement

    /* ------------------------------------------------------------------ *
     * Palette and skin stylesheet.
     * Everything is scoped to body[data-dsh-eva]; the plugin only recolors
     * through --dsw-alias-* tokens and touches host surfaces through the
     * data-* hooks the Harness publishes (data-slot, data-composer-card,
     * data-conversation-scroll, data-chat-flow, data-message-bubble,
     * data-phase, class*="markdown").
     * ------------------------------------------------------------------ */
    const CSS = `
/* ============ 00 · palette ============ */
html body[data-dsh-eva] {
  --eva-font-display: "Songti SC", "Noto Serif SC", "Source Han Serif SC", "Hiragino Mincho ProN", "Times New Roman", Times, STSong, SimSun, serif;
  --eva-font-mono: "SF Mono", "JetBrains Mono", "Cascadia Mono", Menlo, Consolas, "Liberation Mono", "PingFang SC", monospace;
  --eva-paper: #e8e4d9;
  --eva-panel: #f3f0e7;
  --eva-panel2: #dcd7ca;
  --eva-panel3: #faf8f2;
  --eva-ink: #14130f;
  --eva-ink2: #3b3830;
  --eva-ink3: #555149;
  --eva-accent: #c98700;
  --eva-accent-fill: #8a5a00;
  --eva-accent-on: #fbf8f1;
  --eva-warn-text: #7a5000;
  --eva-alert: #c8130b;
  --eva-data: #0e6e86;
  --eva-ok: #2c7a46;
  --eva-tick: #0e6e86;
  --eva-glow: none;
  --eva-title-glow: none;
  --eva-line: color-mix(in srgb, var(--eva-ink) 16%, transparent);
  --eva-line-strong: color-mix(in srgb, var(--eva-ink) 34%, transparent);
  --dsw-font-family-brand: var(--eva-font-display);
  --dsw-radius-xs: 2px;
  --dsw-radius-sm: 4px;
  --dsw-radius-md: 6px;
  --dsw-radius-lg: 8px;
  --dsw-radius-xl: 10px;
  --dsw-radius-panel: 10px;
}

/* EOE — TV series: amber instrument, red alert, cyan calibration ticks. */
html body[data-dsh-eva][data-eva-variant="eoe"] {
  --eva-accent: #c98700;
  --eva-accent-fill: #8a5a00;
  --eva-accent-on: #fbf8f1;
  --eva-warn-text: #7a5000;
  --eva-alert: #c8130b;
  --eva-data: #0e6e86;
  --eva-ok: #2c7a46;
  --eva-tick: #0e6e86;
  --eva-grad: linear-gradient(90deg, #c98700, #e0a11c 55%, #c98700);
}

/* ROE — Rebuild NERV HQ: violet plates, magenta→violet→blue separation rule, crisp ticks. */
html body[data-dsh-eva][data-eva-variant="roe"] {
  --eva-accent: #6a4bb5;
  --eva-accent-fill: #5c3fa6;
  --eva-accent-on: #fbf8f1;
  --eva-warn-text: #5a3f00;
  --eva-alert: #b01f43;
  --eva-data: #2f5fa8;
  --eva-ok: #2f7a5c;
  --eva-tick: #4b4682;
  --eva-grad: linear-gradient(90deg, #c0348f, #7a4ec4 52%, #2f5fa8);
}

/* EVA-05 — provisional unit: amber-yellow readout, burnt orange alert, halftone matrix. */
html body[data-dsh-eva][data-eva-variant="eva05"] {
  --eva-accent: #9a6f00;
  --eva-accent-fill: #7a5600;
  --eva-accent-on: #fbf8f1;
  --eva-warn-text: #6b4a00;
  --eva-alert: #b23a12;
  --eva-data: #6a6a12;
  --eva-ok: #5c7a1e;
  --eva-tick: #7a6b12;
  --eva-grad: linear-gradient(90deg, #9a6f00, #c98200 55%, #b23a12);
}

html body[data-dsh-eva][data-ds-dark-theme] {
  color-scheme: dark;
  --eva-paper: #060606;
  --eva-panel: #0d0c0a;
  --eva-panel2: #141210;
  --eva-panel3: #1b1815;
  --eva-ink: #f4efe4;
  --eva-ink2: #c9c2b2;
  --eva-ink3: #8e887a;
  --eva-line: rgba(244, 239, 228, 0.13);
  --eva-line-strong: rgba(244, 239, 228, 0.3);
}

html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="eoe"] {
  --eva-accent: #ffac1e;
  --eva-alert: #ff3b24;
  --eva-data: #3fd8ff;
  --eva-ok: #6ee787;
  --eva-tick: #3fd8ff;
  --eva-accent-fill: #ffac1e;
  --eva-accent-on: #12100b;
  --eva-warn-text: #ffac1e;
  --eva-glow: 0 0 8px rgba(255, 172, 30, 0.35);
  --eva-title-glow: 0 0 14px rgba(244, 239, 228, 0.24), 0 0 32px rgba(255, 172, 30, 0.12);
  --eva-grad: linear-gradient(90deg, #ffac1e, #ffd166 55%, #ffac1e);
}

html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="roe"] {
  --eva-paper: #05051b;
  --eva-panel: #0b0b29;
  --eva-panel2: #12123c;
  --eva-panel3: #19194d;
  --eva-ink: #eef1ff;
  --eva-ink2: #c3c8ea;
  --eva-ink3: #8c93be;
  --eva-line: rgba(195, 200, 234, 0.16);
  --eva-line-strong: rgba(195, 200, 234, 0.34);
  --eva-accent: #b17cff;
  --eva-alert: #ff3b6b;
  --eva-data: #8fb6ff;
  --eva-ok: #7cff9b;
  --eva-tick: #eef1ff;
  --eva-accent-fill: #b17cff;
  --eva-accent-on: #0b0618;
  --eva-warn-text: #c9a6ff;
  --eva-glow: 0 0 10px rgba(177, 124, 255, 0.38);
  --eva-title-glow: 0 0 16px rgba(238, 241, 255, 0.26), 0 0 36px rgba(177, 124, 255, 0.2);
  --eva-grad: linear-gradient(90deg, #ff5ec4, #a46bff 52%, #4c82ff);
}

html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="eva05"] {
  --eva-paper: #090702;
  --eva-panel: #141005;
  --eva-panel2: #1d1607;
  --eva-panel3: #261d0a;
  --eva-ink: #f7eed6;
  --eva-ink2: #d3c6a4;
  --eva-ink3: #9a8f74;
  --eva-line: rgba(230, 232, 138, 0.16);
  --eva-line-strong: rgba(230, 232, 138, 0.36);
  --eva-accent: #ffd44a;
  --eva-alert: #ff4e26;
  --eva-data: #e6e88a;
  --eva-ok: #c8e06a;
  --eva-tick: #e6e88a;
  --eva-accent-fill: #ffd44a;
  --eva-accent-on: #120d02;
  --eva-warn-text: #ffd44a;
  --eva-glow: 0 0 10px rgba(255, 212, 74, 0.38);
  --eva-title-glow: 0 0 14px rgba(255, 224, 110, 0.42), 0 0 30px rgba(255, 132, 34, 0.22);
  --eva-grad: linear-gradient(90deg, #e6e88a, #ffd44a 45%, #ff7a22);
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
  --dsw-alias-border-l2: color-mix(in srgb, var(--eva-ink) 22%, transparent);
  --dsw-alias-border-l2-darkmode-thin: color-mix(in srgb, var(--eva-ink) 18%, transparent);
  --dsw-alias-border-l3: var(--eva-line-strong);
  --dsw-alias-border-l4: color-mix(in srgb, var(--eva-ink) 44%, transparent);
  --dsw-alias-border-selected: var(--eva-accent);
  --dsw-alias-border-inverted: transparent;
  --dsw-alias-border-inverted2: transparent;
  --dsw-alias-label-primary: var(--eva-ink);
  --dsw-alias-label-primary-bluish: var(--eva-ink);
  --dsw-alias-label-secondary: var(--eva-ink2);
  --dsw-alias-label-tertiary: var(--eva-ink3);
  --dsw-alias-label-caption: var(--eva-ink3);
  --dsw-alias-label-dimmed: color-mix(in srgb, var(--eva-ink) 30%, transparent);
  --dsw-alias-label-primary-inverted: var(--eva-paper);
  --dsw-alias-label-primary-foreground: var(--eva-accent-on);
  --dsw-alias-label-on-color: var(--eva-accent-on);
  --dsw-alias-label-primary-dimmed: var(--eva-ink);
  --dsw-alias-label-shimmer: color-mix(in srgb, var(--eva-accent) 45%, transparent);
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
  --dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--eva-accent) 10%, transparent);
  --dsw-alias-interactive-bg-active: color-mix(in srgb, var(--eva-accent) 16%, transparent);
  --dsw-alias-interactive-bg-hover-solid: var(--eva-panel2);
  --dsw-alias-interactive-bg-hover-danger: color-mix(in srgb, var(--eva-alert) 12%, transparent);
  --dsw-alias-interactive-bg-hover-accent: color-mix(in srgb, var(--eva-accent) 14%, transparent);
  --dsw-alias-link: var(--eva-data);
  --dsw-alias-markdown-code-block: var(--eva-panel);
  --dsw-alias-markdown-code-block-banner: var(--eva-panel2);
  --dsw-alias-markdown-inline-code: var(--eva-panel2);
  --dsw-alias-markdown-tag: var(--eva-panel2);
  --dsw-alias-markdown-citation: var(--eva-panel2);
  --dsw-alias-markdown-placeholder: var(--eva-panel2);
  --dsw-alias-markdown-code-segment-selected: var(--eva-panel3);
  --dsw-alias-markdown-code-segment-unselected: var(--eva-panel2);
  --dsw-alias-scrollbar-bg-l1: color-mix(in srgb, var(--eva-ink) 14%, transparent);
  --dsw-alias-scrollbar-bg-l2: color-mix(in srgb, var(--eva-ink) 14%, transparent);
  --dsw-alias-scrollbar-hover-l1: color-mix(in srgb, var(--eva-ink) 32%, transparent);
  --dsw-alias-scrollbar-hover-l2: color-mix(in srgb, var(--eva-ink) 32%, transparent);
  --dsw-alias-state-error-primary: var(--eva-alert);
  --dsw-alias-state-error-secondary: color-mix(in srgb, var(--eva-alert) 70%, var(--eva-paper));
  --dsw-alias-state-success-primary: var(--eva-ok);
  --dsw-alias-state-success-secondary: color-mix(in srgb, var(--eva-ok) 72%, var(--eva-paper));
  --dsw-alias-state-success-tertiary: color-mix(in srgb, var(--eva-ok) 14%, transparent);
  --dsw-alias-state-warn-primary: var(--eva-accent);
  --dsw-alias-state-warn-secondary: color-mix(in srgb, var(--eva-accent) 76%, var(--eva-paper));
  --dsw-alias-state-warn-tertiary: color-mix(in srgb, var(--eva-accent) 14%, transparent);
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
  --dsw-alias-chart-system: var(--eva-ink3);
  --dsw-alias-chart-tools: var(--eva-data);
  --dsw-alias-bg-mask-1: rgba(0, 0, 0, 0.3);
  --dsw-alias-bg-mask-2: rgba(0, 0, 0, 0.16);
  --dsw-alias-bg-mask-3: rgba(0, 0, 0, 0.52);
  --dsw-alias-bg-mask-drop: color-mix(in srgb, var(--eva-paper) 80%, transparent);
  --dsw-alias-markdown-document-selection: color-mix(in srgb, var(--eva-accent) 30%, transparent);
  --dsw-alias-illustration-surface: var(--eva-panel2);
  --dsw-alias-illustration-background: var(--eva-panel);
  --dsw-alias-illustration-backing: var(--eva-line-strong);
  --dsw-alias-illustration-detail: var(--eva-line-strong);
  --dsw-alias-code-diff-added: color-mix(in srgb, var(--eva-ok) 14%, transparent);
  --dsw-alias-code-diff-deleted: color-mix(in srgb, var(--eva-alert) 12%, transparent);
  --dsw-static-amber-400: var(--eva-accent);
  --dsw-static-amber-500: var(--eva-accent);
  --dsw-static-amber-600: var(--eva-accent);
  --dsw-static-red-400: var(--eva-alert);
  --dsw-static-red-500: var(--eva-alert);
  --dsw-static-red-600: var(--eva-alert);
  --dsw-static-blue-450: var(--eva-data);
  --dsw-static-blue-500: var(--eva-data);
  --dsw-static-deepseek-500: var(--eva-data);
  --dsw-static-green-500: var(--eva-ok);
  --dsw-static-green-400: var(--eva-ok);
  --dsw-static-violet-400: var(--eva-data);
  --dsw-static-violet-600: var(--eva-data);
  --dsw-specific-sidebar-fill: var(--eva-panel);
  --dsw-specific-sidebar-tint: transparent;
  --dsw-specific-sidebar-wash-top: transparent;
  --dsw-specific-sidebar-wash-bottom: transparent;
  --dsw-specific-sidebar-wash-top-clear: transparent;
  --dsw-specific-sidebar-wash-bottom-clear: transparent;
  --dsw-specific-sidebar-glass-fill: color-mix(in srgb, var(--eva-paper) 62%, transparent);
  --dsw-specific-sidebar-glass-hover: color-mix(in srgb, var(--eva-paper) 30%, transparent);
  --dsw-specific-sidebar-glass-collapsed-fill: transparent;
  --dsw-specific-sidebar-nav-item-active: var(--eva-panel2);
  --dsw-specific-sidebar-nav-item-active-accent: color-mix(in srgb, var(--eva-accent) 22%, transparent);
  --dsw-specific-bubble: color-mix(in srgb, var(--eva-accent) 7%, var(--eva-panel));
  --dsw-specific-bubble-highlight: color-mix(in srgb, var(--eva-accent) 18%, var(--eva-panel));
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
  border: 1px solid var(--eva-line-strong);
  border-bottom-width: 2px;
  border-radius: 2px;
  padding: 0 5px;
  background: var(--eva-panel2);
  font-family: var(--eva-font-mono);
  font-size: 0.86em;
  letter-spacing: 0.04em;
}
html body[data-dsh-eva] :where(hr) {
  border: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    var(--eva-accent) 0 18px,
    transparent 18px 22px,
    var(--eva-line-strong) 22px calc(100% - 22px),
    transparent calc(100% - 22px) calc(100% - 18px),
    var(--eva-accent) calc(100% - 18px) 100%
  );
}

/* ============ 03 · host surfaces (entry plug & dossier) ============ */
html body[data-dsh-eva] [data-composer-card] {
  position: relative;
  --eva-corner: color-mix(in srgb, var(--eva-accent) 78%, transparent);
  --eva-tick-line: color-mix(in srgb, var(--eva-tick) 45%, transparent);
  border: 1px solid color-mix(in srgb, var(--eva-ink) 24%, transparent);
  border-radius: 4px;
  background-color: var(--eva-panel);
  /* Four L-shaped armor corner brackets + subtle top calibration micro-ticks */
  background-image:
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    linear-gradient(var(--eva-corner), var(--eva-corner)),
    repeating-linear-gradient(90deg, var(--eva-tick-line) 0 1px, transparent 1px 4px, var(--eva-tick-line) 4px 5px, transparent 5px 44px);
  background-size:
    12px 2px, 2px 12px,
    12px 2px, 2px 12px,
    12px 2px, 2px 12px,
    12px 2px, 2px 12px,
    calc(100% - 40px) 3px;
  background-position:
    left top, left top,
    right top, right top,
    left bottom, left bottom,
    right bottom, right bottom,
    center top;
  background-repeat: no-repeat;
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--eva-ink) 8%, transparent),
    inset 0 0 0 1px color-mix(in srgb, var(--eva-accent) 9%, transparent),
    0 6px 22px rgba(0, 0, 0, 0.24);
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}
html body[data-dsh-eva] [data-composer-card]:focus-within {
  --eva-corner: var(--eva-accent);
  --eva-tick-line: color-mix(in srgb, var(--eva-tick) 82%, transparent);
  border-color: color-mix(in srgb, var(--eva-accent) 68%, transparent);
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--eva-accent) 26%, transparent),
    0 0 0 1px color-mix(in srgb, var(--eva-accent) 16%, transparent),
    0 0 18px color-mix(in srgb, var(--eva-accent) 14%, transparent),
    0 8px 26px rgba(0, 0, 0, 0.28);
}

html body[data-dsh-eva] [data-conversation-scroll] {
  scrollbar-color: color-mix(in srgb, var(--eva-ink) 24%, transparent) transparent;
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(h1, h2, h3, h4, h5, h6) {
  font-family: var(--eva-font-display);
  font-weight: 800;
  letter-spacing: -0.01em;
  color: var(--eva-ink);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] h1 {
  padding-bottom: 6px;
  border-bottom: 2px solid transparent;
  border-image: var(--eva-grad, linear-gradient(90deg, var(--eva-accent), var(--eva-accent))) 1;
  text-shadow: var(--eva-title-glow);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] h2 {
  padding: 2px 10px 2px 11px;
  border-left: 3px solid var(--eva-accent);
  background: linear-gradient(90deg, color-mix(in srgb, var(--eva-accent) 9%, transparent), transparent 72%);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] h3 {
  font-size: 1.04em;
  letter-spacing: 0.03em;
  padding-left: 8px;
  border-left: 1.5px solid var(--eva-line-strong);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] blockquote {
  position: relative;
  border-left: 2px solid var(--eva-alert);
  padding: 6px 14px;
  background: color-mix(in srgb, var(--eva-panel2) 60%, transparent);
  color: var(--eva-ink2);
  font-style: normal;
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :not(pre) > code {
  border: 1px solid var(--eva-line);
  border-radius: 2px;
  padding: 0.08em 0.36em;
  font-size: 0.91em;
  font-family: var(--eva-font-mono);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] pre {
  border: 1px solid var(--eva-line-strong);
  border-left: 3px solid var(--eva-accent);
  border-radius: 3px;
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--eva-ink) 6%, transparent);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(table) {
  border-collapse: collapse;
  border: 1px solid var(--eva-line-strong);
  font-variant-numeric: tabular-nums;
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(th) {
  font-family: var(--eva-font-mono);
  font-size: 0.8em;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--eva-ink);
  background: var(--eva-panel2);
  border-color: var(--eva-line-strong);
  border-bottom: 2px solid var(--eva-accent);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(td) {
  border-color: var(--eva-line);
}
html body[data-dsh-eva] [data-conversation-scroll] [class*="markdown"] :where(tbody tr:nth-child(even)) {
  background: color-mix(in srgb, var(--eva-ink) 3%, transparent);
}
html body[data-dsh-eva] [data-chat-flow] [data-message-bubble] {
  border: 1px solid color-mix(in srgb, var(--eva-accent) 26%, var(--eva-line));
  border-left: 3px solid var(--eva-accent);
  border-radius: 2px 6px 6px 2px;
  background: color-mix(in srgb, var(--eva-accent) 8%, var(--eva-panel));
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--eva-ink) 6%, transparent);
}
html body[data-dsh-eva] [data-chat-flow] [data-message-bubble]:focus-visible {
  outline: 1px solid var(--eva-accent);
  outline-offset: 2px;
}

/* ============ 04 · shell overlay chrome ============ */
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
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__scan,
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__grain,
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__sweep,
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__vignette {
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
  mask-image: linear-gradient(to bottom, #000 0 74%, transparent 92%);
  transition: opacity 0.2s ease;
}
html body[data-dsh-eva][data-ds-dark-theme] .eva-hud__scan {
  opacity: 0.12;
}
html body[data-dsh-eva] .eva-hud__grain {
  position: absolute;
  inset: 0;
  opacity: 0.045;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E");
  transition: opacity 0.2s ease;
}
html body[data-dsh-eva] .eva-hud__vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(130% 100% at 50% 45%, transparent 62%, rgba(0, 0, 0, 0.14) 100%);
  transition: opacity 0.2s ease;
}
html body[data-dsh-eva][data-ds-dark-theme] .eva-hud__vignette {
  background: radial-gradient(130% 100% at 50% 45%, transparent 54%, rgba(0, 0, 0, 0.34) 100%);
}
/* EVA-05 halftone dot-matrix perimeter aura (mirrors ROE EVA-05 armor plate) */
html body[data-dsh-eva] .eva-hud__halftone {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.28s ease;
}
html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="eva05"] .eva-hud__halftone {
  opacity: 0.24;
  background:
    radial-gradient(circle at 2px 2px, rgba(255, 196, 48, 0.42) 1.2px, transparent 1.6px) 0 0 / 12px 12px,
    radial-gradient(circle at 8px 8px, rgba(255, 118, 34, 0.34) 1.2px, transparent 1.6px) 0 0 / 12px 12px;
  mask-image: radial-gradient(110% 95% at 50% 50%, transparent 56%, #000 100%);
}
html body[data-dsh-eva][data-eva-crt="off"] .eva-hud__halftone {
  opacity: 0;
}
html body[data-dsh-eva] .eva-hud__sweep {
  position: absolute;
  left: 0;
  right: 0;
  height: 26vh;
  background: linear-gradient(to bottom, transparent, color-mix(in srgb, var(--eva-accent) 7%, transparent), transparent);
  animation: eva-sweep 19s linear infinite;
  opacity: 0.3;
  mask-image: linear-gradient(to bottom, #000 0 70%, transparent 92%);
  transition: opacity 0.2s ease;
}
html body[data-dsh-eva] .eva-hud__frame {
  position: absolute;
  inset: 6px;
  border: 1px solid color-mix(in srgb, var(--eva-ink) 9%, transparent);
}
/* Top double-tick calibration strip (|| | pattern from EVA-UI-Pannel) */
html body[data-dsh-eva] .eva-hud__top-ticks {
  position: absolute;
  top: 2px;
  left: 34px;
  right: 34px;
  height: 7px;
  opacity: 0.42;
  background:
    repeating-linear-gradient(
      90deg,
      var(--eva-tick) 0 2px,
      transparent 2px 6px,
      var(--eva-tick) 6px 8px,
      transparent 8px 84px
    ) left top / 100% 3px no-repeat,
    repeating-linear-gradient(
      90deg,
      transparent 0 3px,
      color-mix(in srgb, var(--eva-accent) 80%, transparent) 3px 5px,
      transparent 5px 84px
    ) left 4px / 100% 3px no-repeat;
}
html body[data-dsh-eva][data-ds-dark-theme] .eva-hud__top-ticks {
  opacity: 0.62;
  filter: drop-shadow(0 0 3px color-mix(in srgb, var(--eva-tick) 65%, transparent));
}
html body[data-dsh-eva] .eva-hud__corner {
  position: absolute;
  width: 16px;
  height: 16px;
  color: color-mix(in srgb, var(--eva-accent) 68%, transparent);
}
html body[data-dsh-eva] .eva-hud__corner--tl {
  top: 10px;
  left: 10px;
  border-top: 1.5px solid currentColor;
  border-left: 1.5px solid currentColor;
}
html body[data-dsh-eva] .eva-hud__corner--tr {
  top: 10px;
  right: 10px;
  border-top: 1.5px solid currentColor;
  border-right: 1.5px solid currentColor;
}
html body[data-dsh-eva] .eva-hud__corner--bl {
  left: 10px;
  bottom: 34px;
  border-bottom: 1.5px solid currentColor;
  border-left: 1.5px solid currentColor;
}
html body[data-dsh-eva] .eva-hud__corner--br {
  right: 10px;
  bottom: 34px;
  border-bottom: 1.5px solid currentColor;
  border-right: 1.5px solid currentColor;
}
html body[data-dsh-eva] .eva-hud__ruler {
  position: absolute;
  top: 64px;
  bottom: 64px;
  left: 0;
  width: 10px;
  opacity: 0.4;
  background:
    repeating-linear-gradient(to bottom, color-mix(in srgb, var(--eva-tick) 48%, transparent) 0 1px, transparent 1px 8px) left / 5px 100% no-repeat,
    repeating-linear-gradient(to bottom, color-mix(in srgb, var(--eva-accent) 72%, transparent) 0 1.5px, transparent 1.5px 40px) left / 10px 100% no-repeat;
  border-right: 1px solid color-mix(in srgb, var(--eva-ink) 12%, transparent);
}

/* ============ 05 · title card (Gainax / Anno proportions) ============ */
html body[data-dsh-eva] .eva-card {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: grid;
  align-content: center;
  justify-content: start;
  padding: clamp(28px, 7vw, 120px);
  background: var(--eva-paper);
  animation: eva-card 2.75s cubic-bezier(0.22, 0.78, 0.2, 1) both;
}
html body[data-dsh-eva] .eva-card__top {
  display: flex;
  align-items: baseline;
  gap: 14px;
  margin-bottom: 10px;
}
html body[data-dsh-eva] .eva-card__no {
  font-family: var(--eva-font-display);
  font-weight: 900;
  font-size: clamp(16px, 2vw, 28px);
  letter-spacing: 0.14em;
  color: var(--eva-ink);
  transform: scaleX(0.8);
  transform-origin: left center;
  text-shadow: var(--eva-title-glow);
}
html body[data-dsh-eva] .eva-card__ep {
  font-family: var(--eva-font-mono);
  font-size: clamp(10px, 0.85vw, 13px);
  font-weight: 700;
  letter-spacing: 0.34em;
  color: var(--eva-alert);
}
html body[data-dsh-eva] .eva-card__rule {
  position: relative;
  width: clamp(200px, 34vw, 480px);
  height: 2px;
  background: var(--eva-grad, var(--eva-accent));
  margin-bottom: clamp(14px, 2.2vw, 28px);
  transform-origin: left center;
  animation: eva-rule 0.65s cubic-bezier(0.2, 0.9, 0.2, 1) both;
}
html body[data-dsh-eva] .eva-card__rule::after {
  content: "";
  position: absolute;
  right: 0;
  top: -3px;
  width: 8px;
  height: 8px;
  background: var(--eva-tick);
}
html body[data-dsh-eva] .eva-card__title {
  display: grid;
  gap: 0.01em;
  font-family: var(--eva-font-display);
  font-weight: 900;
  font-size: clamp(50px, 12.5vw, 176px);
  line-height: 0.86;
  letter-spacing: -0.025em;
  color: var(--eva-ink);
  /* Classic 75-80% horizontal Matisse compression */
  transform: scaleX(0.78);
  transform-origin: left center;
  text-shadow: var(--eva-title-glow);
}
/* EVA-05 provisional unit: hollow glowing gold-amber stroke typography */
html body[data-dsh-eva][data-ds-dark-theme][data-eva-variant="eva05"] .eva-card__title {
  color: rgba(255, 232, 140, 0.24);
  -webkit-text-stroke: 2px rgba(255, 244, 184, 0.9);
  text-shadow: 0 0 12px rgba(255, 210, 72, 0.55);
}
html body[data-dsh-eva] .eva-card__title > span {
  display: block;
  animation: eva-line 0.78s cubic-bezier(0.22, 0.78, 0.2, 1) both;
}
html body[data-dsh-eva] .eva-card__title > span:nth-child(2) {
  animation-delay: 0.09s;
}
html body[data-dsh-eva] .eva-card__sub {
  margin-top: clamp(10px, 1.4vw, 18px);
  font-family: var(--eva-font-display);
  font-weight: 700;
  font-size: clamp(16px, 2.2vw, 30px);
  letter-spacing: 0.08em;
  color: var(--eva-ink2);
  transform: scaleX(0.8);
  transform-origin: left center;
  animation: eva-line 0.82s cubic-bezier(0.22, 0.78, 0.2, 1) 0.16s both;
}
html body[data-dsh-eva] .eva-card__foot {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 26px;
  margin-top: clamp(18px, 2.8vw, 34px);
  font-family: var(--eva-font-mono);
  font-size: clamp(9px, 0.75vw, 12px);
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--eva-ink3);
}
html body[data-dsh-eva] .eva-card__foot > span:first-child {
  color: var(--eva-accent);
  font-weight: 700;
}
html body[data-dsh-eva] .eva-card__bar {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 9px;
  background: repeating-linear-gradient(135deg, var(--eva-accent) 0 14px, var(--eva-paper) 14px 28px);
  opacity: 0.88;
}

/* ============ 06 · bottom MAGI operations rail ============ */
html body[data-dsh-eva] .eva-bar {
  box-sizing: border-box;
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  height: 29px;
  padding: 2px 10px 0;
  overflow: hidden;
  background: var(--eva-paper);
  border-top: 1px solid var(--eva-line-strong);
  font-family: var(--eva-font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--eva-ink2);
  font-variant-numeric: tabular-nums;
  user-select: none;
}
/* Top gradient separation rule with diagonal hazard accent */
html body[data-dsh-eva] .eva-bar::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--eva-grad, var(--eva-accent));
  opacity: 0.82;
}
html body[data-dsh-eva] .eva-bar__slot {
  -webkit-appearance: none;
  appearance: none;
  position: relative;
  z-index: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 20px;
  margin: 0;
  padding: 0 22px 0 8px;
  cursor: pointer;
  color: var(--eva-accent-on);
  background: transparent;
  border: 0;
  border-radius: 0;
  font: inherit;
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 0.18em;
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
/* Diagonal zebra hazard tail on the slanted slot (inspired by INTERNAL power cell) */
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
    color-mix(in srgb, var(--eva-accent-on) 28%, transparent) 0 3px,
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
  filter: brightness(1.12);
}
html body[data-dsh-eva] .eva-bar__slot:focus-visible {
  outline: 2px solid var(--eva-ink);
  outline-offset: 1px;
}
html body[data-dsh-eva] .eva-bar__slot-next {
  margin-left: 2px;
  opacity: 0.65;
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
  font-weight: 700;
  letter-spacing: 0.26em;
}
html body[data-dsh-eva] .eva-bar__sep {
  width: 1px;
  height: 12px;
  background: var(--eva-line-strong);
}
/* MAGI Tri-Core instrument cells (echoing STOP/SLOW/NORMAL/RACING blocks) */
html body[data-dsh-eva] .eva-bar__magi {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
html body[data-dsh-eva] .eva-bar__cell {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 18px;
  padding: 0 5px;
  border: 1px solid var(--eva-line-strong);
  border-radius: 2px;
  background: var(--eva-panel);
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--eva-ink2);
}
html body[data-dsh-eva] .eva-bar__cell-bar {
  width: 8px;
  height: 4px;
  background: var(--eva-accent);
  box-shadow: var(--eva-glow);
  animation: eva-led 3.6s ease-in-out infinite;
}
html body[data-dsh-eva] .eva-bar__cell:nth-child(2) .eva-bar__cell-bar {
  animation-delay: 0.55s;
}
html body[data-dsh-eva] .eva-bar__cell:nth-child(3) .eva-bar__cell-bar {
  animation-delay: 1.1s;
}
/* Compact utility toggle buttons (CRT optics & Title Card replay) */
html body[data-dsh-eva] .eva-bar__btn {
  -webkit-appearance: none;
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 18px;
  margin: 0;
  padding: 0 6px;
  cursor: pointer;
  border: 1px solid var(--eva-line-strong);
  border-radius: 2px;
  background: var(--eva-panel);
  color: var(--eva-ink2);
  font: inherit;
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  transition: border-color 0.14s ease, color 0.14s ease, background-color 0.14s ease;
}
html body[data-dsh-eva] .eva-bar__btn:hover {
  border-color: var(--eva-accent);
  color: var(--eva-ink);
  background: var(--eva-panel2);
}
html body[data-dsh-eva] .eva-bar__btn[aria-pressed="true"] {
  border-color: color-mix(in srgb, var(--eva-accent) 70%, transparent);
  color: var(--eva-ink);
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
  font-weight: 700;
  letter-spacing: 0.12em;
  text-shadow: var(--eva-glow);
}
html body[data-dsh-eva] .eva-bar__clock {
  color: var(--eva-ink);
  font-weight: 600;
  letter-spacing: 0.12em;
}
html body[data-dsh-eva] .eva-bar__zone {
  color: var(--eva-ink3);
  letter-spacing: 0.1em;
}

/* ============ 07 · brand mark and wordmark ============ */
html body[data-dsh-eva] .eva-mark {
  display: block;
  filter: drop-shadow(0 0 4px color-mix(in srgb, var(--eva-accent) 36%, transparent));
}
html body[data-dsh-eva] .eva-mark__plate {
  fill: none;
  stroke: var(--eva-accent);
  stroke-width: 1.5;
  stroke-linejoin: miter;
}
html body[data-dsh-eva] .eva-mark__tick {
  stroke: var(--eva-tick);
  stroke-width: 1.2;
  opacity: 0.72;
}
html body[data-dsh-eva] .eva-mark__eye {
  fill: var(--eva-ink);
}
html body[data-dsh-eva] .eva-mark__core {
  fill: var(--eva-alert);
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
  font-weight: 700;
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
  letter-spacing: 0.2em;
  color: var(--eva-ink3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
html body[data-dsh-eva] .eva-wordmark__sub::before {
  content: "";
  width: 4px;
  height: 4px;
  flex: none;
  background: var(--eva-accent);
}

/* ============ 08 · motion and responsive ============ */
@keyframes eva-sweep {
  0% { transform: translateY(-30vh); }
  100% { transform: translateY(110vh); }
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
  50% { opacity: 0.35; }
}
@keyframes eva-card {
  0% { opacity: 0; }
  8% { opacity: 1; }
  82% { opacity: 1; }
  100% { opacity: 0; visibility: hidden; }
}
@keyframes eva-rule {
  0% { transform: scaleX(0); }
  100% { transform: scaleX(1); }
}
@keyframes eva-line {
  0% { opacity: 0; transform: translateY(0.18em); }
  100% { opacity: 1; transform: translateY(0); }
}
@media (max-width: 980px) {
  html body[data-dsh-eva] .eva-bar__magi { display: none; }
}
@media (max-width: 820px) {
  html body[data-dsh-eva] .eva-hud__ruler,
  html body[data-dsh-eva] .eva-hud__top-ticks { display: none; }
  html body[data-dsh-eva] .eva-bar__meter--active { display: none; }
}
@media (max-width: 620px) {
  html body[data-dsh-eva] .eva-bar { gap: 6px; padding: 2px 8px 0; }
  html body[data-dsh-eva] .eva-bar__sep,
  html body[data-dsh-eva] .eva-bar__label,
  html body[data-dsh-eva] .eva-bar__zone,
  html body[data-dsh-eva] .eva-bar__btn--card { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  html body[data-dsh-eva] .eva-hud__sweep { display: none; }
  html body[data-dsh-eva] .eva-bar__cell-bar { animation: none; }
  html body[data-dsh-eva] .eva-card { animation-duration: 1.4s; }
  html body[data-dsh-eva] .eva-card__rule,
  html body[data-dsh-eva] .eva-card__title > span,
  html body[data-dsh-eva] .eva-card__sub { animation-duration: 0.01s; }
  html body[data-dsh-eva] [data-composer-card] { transition: none; }
}
`

    /* ------------------------------------------------------------------ *
     * Shared state: palette variant, CRT optics toggle, title card replay.
     * ------------------------------------------------------------------ */
    const VARIANTS = [
      { id: 'eoe', label: 'EOE', source: 'TV · 第壱話', sub: '汎用対話端末、起動' },
      { id: 'roe', label: 'ROE', source: '新劇場版 · 序', sub: '汎用対話端末、再構築' },
      { id: 'eva05', label: 'EVA-05', source: '破 · 局地限用', sub: 'PROVISIONAL UNIT · ONLINE' },
    ]
    const STORAGE_KEY = 'dsh-eva-ui/variant'
    const CRT_KEY = 'dsh-eva-ui/crt'
    const INTRO_KEY = 'dsh-eva-ui/intro'
    const VARIANT_EVENT = 'dsh-eva-ui:variant'
    const CRT_EVENT = 'dsh-eva-ui:crt'
    const CARD_EVENT = 'dsh-eva-ui:card'

    function isVariant(id) {
      return VARIANTS.some(v => v.id === id)
    }

    function readVariant() {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY)
        if (isVariant(stored)) return stored
      } catch (error) {
        // Blocked storage falls back to default EOE palette.
      }
      return 'eoe'
    }

    function readCrt() {
      try {
        return window.localStorage.getItem(CRT_KEY) === 'off' ? 'off' : 'on'
      } catch (error) {
        return 'on'
      }
    }

    let pulseTimer = 0

    function applyVariant(id) {
      const next = isVariant(id) ? id : 'eoe'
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
        // Persistence is cosmetic; the in-memory attribute still applies.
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
     * Artwork: original six-sided crest with reticle ticks & twin eyes.
     * ------------------------------------------------------------------ */
    function Crest(props) {
      const size = props.size || 28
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
      h('path', { className: 'eva-mark__tick', d: 'M16 0.6V2.4M16 29.6V31.4M1.5 16H3.3M28.7 16H30.5' }),
      h('path', { className: 'eva-mark__plate', d: 'M16 3.2 27.1 9.6v12.8L16 28.8 4.9 22.4V9.6Z' }),
      h('path', { className: 'eva-mark__eye', d: 'M10.4 12.3 18.6 14l-8.2 2.6Z' }),
      h('path', { className: 'eva-mark__eye', d: 'M21.6 12.3 13.4 14l8.2 2.6Z' }),
      h('circle', { className: 'eva-mark__core', cx: 16, cy: 20.6, r: 1.2 }))
    }

    /* ------------------------------------------------------------------ *
     * Shell overlay: scanlines, halftone aura, double-tick rulers,
     * 4-corner armor brackets, and the Gainax-proportioned title card.
     * ------------------------------------------------------------------ */
    function EvaHud() {
      const [variant] = useVariant()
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

      useEffect(() => {
        const replay = () => setCard(c => c + 1)
        window.addEventListener(CARD_EVENT, replay)
        return () => window.removeEventListener(CARD_EVENT, replay)
      }, [])

      useEffect(() => {
        if (!card) return undefined
        const timer = window.setTimeout(() => setCard(0), reduced ? 1400 : 2750)
        return () => window.clearTimeout(timer)
      }, [card, reduced])

      const variantInfo = VARIANTS.find(v => v.id === variant) || VARIANTS[0]

      return h('div', { className: 'eva-hud' },
        h('div', { className: 'eva-hud__halftone' }),
        h('div', { className: 'eva-hud__scan' }),
        h('div', { className: 'eva-hud__grain' }),
        h('div', { className: 'eva-hud__sweep' }),
        h('div', { className: 'eva-hud__vignette' }),
        h('div', { className: 'eva-hud__frame' }),
        h('div', { className: 'eva-hud__top-ticks', 'aria-hidden': true }),
        h('span', { className: 'eva-hud__corner eva-hud__corner--tl' }),
        h('span', { className: 'eva-hud__corner eva-hud__corner--tr' }),
        h('span', { className: 'eva-hud__corner eva-hud__corner--bl' }),
        h('span', { className: 'eva-hud__corner eva-hud__corner--br' }),
        h('div', { className: 'eva-hud__ruler', 'aria-hidden': true }),
        card ? h('div', { className: 'eva-card', key: card, 'aria-hidden': true },
          h('div', { className: 'eva-card__top' },
            h('span', { className: 'eva-card__no' }, '第壱話'),
            h('span', { className: 'eva-card__ep' }, 'EPISODE:01')),
          h('div', { className: 'eva-card__rule' }),
          h('div', { className: 'eva-card__title' },
            h('span', null, 'DEEPSEEK'),
            h('span', null, 'HARNESS')),
          h('div', { className: 'eva-card__sub' }, variantInfo.sub),
          h('div', { className: 'eva-card__foot' },
            h('span', null, variantInfo.label + ' // ' + variantInfo.source),
            h('span', null, 'NERV HQ · MAGI SYSTEM ONLINE')),
          h('div', { className: 'eva-card__bar' })) : null)
    }

    /* ------------------------------------------------------------------ *
     * Bottom MAGI operations rail.
     * Slanted palette slot, MAGI tri-core cells, CRT optics toggle,
     * Title Card trigger, live session ACTIVE timer & honest LOCAL clock.
     * ------------------------------------------------------------------ */
    function EvaBar() {
      const [variant, cycle] = useVariant()
      const [crt, toggleCrt] = useCrt()
      const now = useClock()
      const mountedAt = useRef(Date.now())
      const info = VARIANTS.find(v => v.id === variant) || VARIANTS[0]
      const clock = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds())
      const active = formatElapsed(now.getTime() - mountedAt.current)
      const offset = -now.getTimezoneOffset()
      const zone = 'GMT' + (offset >= 0 ? '+' : '-') + Math.floor(Math.abs(offset) / 60)
        + (Math.abs(offset) % 60 ? ':' + pad(Math.abs(offset) % 60) : '')

      return h('div', { className: 'eva-bar' },
        h('span', { className: 'eva-bar__label' }, 'PALETTE'),
        h('button', {
          type: 'button',
          className: 'eva-bar__slot',
          onClick: cycle,
          title: 'Palette: EOE \u2192 ROE \u2192 EVA-05',
          'aria-label': 'Palette ' + info.label + '; press to cycle EOE, ROE, EVA-05',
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
          title: 'Replay opening title card',
          'aria-label': 'Replay opening title card',
        }, 'CARD'),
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
      return h(Crest, { size: props.size || 22 })
    }

    function SidebarName() {
      return h('span', { className: 'eva-wordmark' },
        h('span', { className: 'eva-wordmark__main' }, 'DEEPSEEK HARNESS'),
        h('span', { className: 'eva-wordmark__sub' }, 'NERV // 汎用対話端末 TYPE-D'))
    }

    function HeroMark(props) {
      return h(Crest, { size: props.size || 34, className: props.className })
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
        body.setAttribute('data-dsh-eva', '')
        body.setAttribute('data-eva-variant', readVariant())
        body.setAttribute('data-eva-crt', readCrt())

        return () => {
          style.remove()
          window.clearTimeout(pulseTimer)
          body.removeAttribute('data-eva-pulse')
          if (previousSkin === null) body.removeAttribute('data-dsh-eva')
          else body.setAttribute('data-dsh-eva', previousSkin)
          if (previousVariant === null) body.removeAttribute('data-eva-variant')
          else body.setAttribute('data-eva-variant', previousVariant)
          if (previousCrt === null) body.removeAttribute('data-eva-crt')
          else body.setAttribute('data-eva-crt', previousCrt)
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
