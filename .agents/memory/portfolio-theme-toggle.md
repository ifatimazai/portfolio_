---
name: Portfolio light/dark theme toggle
description: How the Fatima Yousaf portfolio's theme toggle is wired, relevant when touching theming/palette in that artifact.
---

The portfolio artifact's dark palette (near-black bg, lime primary) is the default/brand look. Light mode is a secondary cream/olive palette added later via a `.dark` class split in `index.css` (base `:root` = light, `.dark` = dark), toggled by a React context (`theme-provider.tsx`) that adds/removes the `dark` class on `<html>` and persists to localStorage.

**Why:** the CSS was originally written with variables directly under `:root, .dark` (dark-only), so adding light mode required splitting into two blocks rather than just adding a `.light` override — easy to reintroduce a merge conflict here if editing colors again.

**How to apply:** when changing brand colors, edit both the `:root` (light) and `.dark` blocks in `index.css`; don't assume a single `:root` block controls both themes.
