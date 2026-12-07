---
name: Cadence
description: A menu bar time tracker for people who bill by the hour, day, or week.
colors:
  ink: "#0F172A"
  ink-hover: "#1E293B"
  accent: "#0E7C86"
  accent-strong: "#0B5F68"
  accent-light: "#7FDCCF"
  accent-soft: "#E9F8F6"
  mark-teal-deep: "#0982A5"
  mark-teal: "#15C6B0"
  mark-spring: "#57DC79"
  slate-strong: "#334155"
  slate-secondary: "#475569"
  slate-muted: "#64748B"
  slate-faint: "#94A3B8"
  slate-border-strong: "#CBD5E1"
  slate-border: "#E2E8F0"
  slate-hover: "#F1F5F9"
  slate-surface: "#F8FAFC"
  paper: "#FFFFFF"
  alert-red: "#EF4444"
  alert-red-strong: "#DC2626"
  alert-red-wash: "#FEF2F2"
  caution-amber: "#D97706"
  caution-amber-strong: "#92400E"
  caution-amber-wash: "#FFFBEB"
  hourly-blue: "#1E40AF"
  hourly-blue-wash: "#DBEAFE"
  daily-violet: "#5B21B6"
  daily-violet-wash: "#EDE9FE"
  weekly-green: "#166534"
  weekly-green-wash: "#DCFCE7"
typography:
  display:
    fontFamily: "Work Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "48px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Work Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Work Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "normal"
  label:
    fontFamily: "Work Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "normal"
rounded:
  md: "6px"
  lg: "8px"
  control: "12px (16px squircle where corner-shape is supported)"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.ink} with a trace of the logo gradient"
    textColor: "#FFFFFF"
    rounded: "{rounded.control}"
    height: "40px"
    padding: "0 16px"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    border: "1px {colors.slate-border}"
    rounded: "{rounded.control}"
    height: "40px"
  badge:
    backgroundColor: "{colors.slate-hover}"
    textColor: "{colors.slate-strong}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    border: "1px {colors.slate-border-strong}"
    rounded: "{rounded.control}"
    height: "40px"
    padding: "0 12px"
  card-project:
    backgroundColor: "{colors.slate-surface}"
    border: "1px {colors.slate-border}"
    rounded: "{rounded.xl}"
    padding: "10px"
---

# Design System: Cadence

## Overview

**Creative North Star: "The Quiet Ledger", in peakLab's clothes**

Cadence looks like a calm, precise bookkeeping companion, not a dashboard. It is small and gets out of the way the instant its job is done — a popover you glance at, act on, and dismiss. What personality it has comes from precision (tabular numerals that never jitter, exact spacing, a restrained interval-color code) rather than decoration.

It wears the **peakLab brand**: the same look as the peakLab site (peaklab.ai, the `agency` repo, whose `src/styles/theme.css` is the reference) and the Solutions by peakLab app (the `bigfoot` repo, `apps/web/src/base/tokens`). That means a cool slate neutral ramp, one teal accent taken from the peakLab logo, **ink** (not the accent) for primary buttons, Work Sans at regular and medium only, a shared control shape (12px squircle, fixed heights), and quiet two-layer shadows. When the peakLab brand moves, re-port from those two places — the Cadence landing page's `apps/landing/src/styles/theme.css` is a copy of agency's.

This remains a deliberate departure from the colorful, chart-heavy SaaS dashboards the time-tracking category defaults to (Toggl, Harvest, Clockify): no category colors, data tables, or dashboard chrome.

**Key Characteristics:**
- One accent (peakLab teal) for focus, links, icons, selection and on/selected states; buttons are ink.
- Slate neutrals carry almost everything; three small semantic accents for state (red, amber) and interval identity (blue/violet/green).
- Controls (buttons, inputs, selects, icon buttons) share `rounded-control`; pills only for chips (badges) and circles for dots, radios and the Start/Pause control.
- All numeric/time/currency values render in tabular figures so nothing shifts as digits change.
- Fixed 420px width, dynamic height — the system designs for a small, non-resizable canvas, not a responsive page.

## Brand mark

The Cadence mark (a ring with a sweep, `src-tauri/icon-source.svg`) uses the **peakLab logo's own gradient**: spring `#57DC79` → teal `#15C6B0` → teal-deep `#0982A5` along the sweep, a faint teal ring behind it, and a teal-deep `#0E7C86` head. The same mark is the app icon, the tray spinner frames (`src-tauri/icons/tray-active-*.png`), the landing page's favicon and its `CadenceMark` component (`apps/landing/src/components/icons.tsx`). The idle tray icon stays a black template ring so macOS can tint it. If the mark changes, change the SVG and regenerate every one of those together.

## Colors

### Accent
- **Teal** (`#0E7C86`, Tailwind `brand`): the logo's teal a step deeper, so white on it passes AA (4.9:1). Focus outlines and rings, links and text actions ("Add entry"), the selected-project radio, the on state of a Switch, the Select's selected check, the countdown ring.
- **Teal Strong** (`#0B5F68`, `brand-dark`): hover/pressed text for teal actions.
- **Teal Light** (`#7FDCCF`, `brand-light`): text selection highlight only.
- **Teal Soft** (`#E9F8F6`, `brand-soft`): the ground for teal icon tiles (empty states) and the selected-row wash in History.
- The logo's full-strength gradient (`#0982A5` → `#15C6B0` → `#57DC79`) is used only in the mark itself and, as a trace mixed into ink, in primary buttons. Never full-strength under text.

### Ink (primary actions)
- **Ink** (`#0F172A`) with a trace of the logo's gradient mixed in (blue-teal at the left end, green at the right) and a lit top edge — the `.cta-ink` class in `src/index.css`, the same fill as peaklab.ai's primary buttons. It must still read as black. Used on the primary Button, the small "Mark billed" actions, and the Start control.

### Neutral (Tailwind slate)
- **Ink** (`#0F172A`, slate-900): headings, primary numerals, field labels, the most important line in any row.
- **Slate Strong** (`#334155`, slate-700): primary row text one step below Ink.
- **Slate Secondary** (`#475569`, slate-600): secondary body copy.
- **Slate Muted** (`#64748B`, slate-500): tertiary text, placeholders, sub-labels in a Select.
- **Slate Faint** (`#94A3B8`, slate-400): disabled icons, the least important numeral on a row.
- **Border Strong** (`#CBD5E1`, slate-300): every field's 1px border; unselected radio outlines.
- **Border** (`#E2E8F0`, slate-200): hairlines, the secondary button's border, History cards' border.
- **Hover** (`#F1F5F9`, slate-100): hover fill on rows and icon buttons, the segmented-control track.
- **Surface** (`#F8FAFC`, slate-50): recessed panels (History cards, the data-folder path), disabled fields.
- **Paper** (`#FFFFFF`): the app shell, fields, secondary buttons.

### Semantic (state)
- **Alert Red** (`#EF4444` icons/borders, `#DC2626` text, wash `#FEF2F2`): destructive actions and errors only, plus the Pause control's outline while tracking.
- **Caution Amber** (`#D97706` text, `#92400E` on-wash text, wash `#FFFBEB`): non-blocking warnings.

### Interval identity (a closed set)
Background + ink tone pairs, the same ones Solutions by peakLab uses for record tones:
- **Hourly** (`#1E40AF` on `#DBEAFE`, Badge `brand`).
- **Daily** (`#5B21B6` on `#EDE9FE`, Badge `violet`).
- **Weekly / Success** (`#166534` on `#DCFCE7`, Badge `success`): also "Billed" status — both read as settled.

### Named Rules
**Buttons Are Ink.** A primary action is ink, never the accent. Teal is for focus, links, icons, selection and light. (A solid teal button and a full-gradient button were both tried on peaklab.ai and dropped.)

**The Interval Code Rule.** Blue → hourly, violet → daily, green → weekly is a fixed, closed mapping. Never reassign these colors, and never introduce a fourth interval color without redesigning the whole code.

## Typography

**Font:** Work Sans (self-hosted via `@fontsource/work-sans`, weights 400 and 500 only), with system-ui fallback. One face for everything, as on peaklab.ai and in Solutions by peakLab.

**Medium is the heaviest weight.** Tailwind's `font-semibold` and `font-bold` resolve to 500 (`tailwind.config.js`); emphasis comes from size, colour and tracking. Don't add a heavier weight.

### Hierarchy
- **Display** (500, 48px, line-height 1, tracking -0.02em): the live elapsed-time clock. Always `tabular-nums`.
- **Title** (500, 20px, tracking -0.02em): short confirmation headings ("Still working on [project]?").
- **Body** (500, 14px): labels, project names, list rows.
- **Label** (500, 12px): metadata and secondary captions. The tracker's status word goes uppercase with wide tracking as a one-off.
- Form fields and buttons render at 16px for legibility.

### Named Rules
**The Tabular Numerals Rule.** Every value that ticks, sums, or could realign renders with `tabular-nums`.

## Layout

Cadence is a fixed-width (420px), auto-height native popover, anchored under the macOS menu bar tray icon with its top-left corner pinned. Height is measured from live content between a 200px floor and a 640px ceiling; past the ceiling, the shell itself scrolls.

The app shell is a single `rounded-2xl` white card with `16px` padding on a transparent window background.

Spacing rhythm: 24px above a closing primary CTA; 16px between unrelated blocks (the dominant rhythm); 8px between related elements; 6px inside tight inline clusters.

Screens cross-fade via `AnimatePresence mode="wait"` (exit `opacity 0, y -4px`, enter from `opacity 0, y 4px`, 150ms).

## Elevation & Depth

Quiet, two-layer shadows (Tailwind `shadow-sm|md|lg|xl` are redefined to peakLab's values): a tight contact shadow plus a soft ambient one.
- **`shadow-sm`**: resting fields, secondary buttons, the active segmented option, primary fills (with the inset top highlight).
- **`shadow-md`**: the Start control when armed.
- **`shadow-lg`**: the Select dropdown, the one floating overlay.

## Shapes

- **`rounded-control`** (12px, a 16px squircle where `corner-shape` is supported) — every control: Button, Input, Textarea, Select trigger, native selects, the segmented track. Side-by-side controls always share a corner.
- **`rounded-lg`** (8px) — icon-only buttons, small text actions ("Mark billed", "Add entry"), row hovers, segmented thumbs, dropdown options.
- **`rounded-xl`** (12px) — containers: History cards, the dropdown panel, empty-state icon tiles.
- **`rounded-2xl`** (16px) — the outermost app shell only.
- **`rounded-full`** — badges (chips), status dots, radio circles, and the circular Start/Pause control. Nothing else.

## Components

### Buttons (`src/components/ui/Button.tsx`)
- Two sizes with fixed heights: `sm` 32px (14px text), `md` 40px (16px text); medium weight, tracking -0.01em.
- **Primary:** `.cta-ink`.
- **Outline** (the secondary): paper with a slate-200 hairline and `shadow-sm`; hover deepens the border and fills slate-50.
- **Motion:** a half-pixel press on tap; no hover scaling.
- **Focus:** 2px teal outline, offset 2px.
- **Destructive:** text-only red with a red-wash hover, behind an inline "Confirm delete" step.

### Badges
Small `rounded-full` chips, 10px/4px padding, 12px medium text, a matching 1px inset ring in the same hue; the tone pairs above.

### Cards / Containers
History cards: `rounded-xl`, slate-50 ground, slate-200 border, 10px padding, hairlines between rows.

### Inputs / Fields
Paper fill, 1px slate-300 border, `rounded-control`, 40px tall, 12px horizontal padding, 16px text, `shadow-sm`. Hover darkens the border to slate-500; any focus moves the border to teal, and keyboard focus adds the 2px teal outline. Disabled: slate-50 fill, faint text, no shadow.

### The Select dropdown
A closed-state trigger matching the Input; opens a `rounded-xl`, `shadow-lg`, slate-200-bordered panel with `rounded-lg` options and a slate-100 hover. Options can carry a sublabel and an interval Badge.

### The Tracker control (signature component)
The circular Start/Pause button (56px, `rounded-full`) beside the 48px elapsed-time numeral: ink (`.cta-ink`) with `shadow-md` when armed to start; outlined in red with no fill while tracking.

## Do's and Don'ts

### Do:
- **Do** use ink for primary actions and teal for focus, links, icons and selection.
- **Do** use `rounded-control` for every control and `tabular-nums` on every live value.
- **Do** keep weights at 400/500.
- **Do** gate every destructive action behind an inline confirm step — Cadence has no modal system.
- **Do** check the peakLab site's `theme.css` and bigfoot's tokens before introducing a new colour, radius or shadow.

### Don't:
- **Don't** fill a button with the accent, or use the logo's full-strength gradient under text.
- **Don't** reassign the hourly/daily/weekly color code.
- **Don't** use `rounded-full` on buttons; pills are for chips.
- **Don't** introduce a second typeface or a weight above medium.
- **Don't** design dashboard-style chrome (charts, dense tables, category-color legends).
