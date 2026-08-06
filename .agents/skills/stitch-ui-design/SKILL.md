---
name: stitch-ui-design
description: Google Stitch UI Design guidelines, glassmorphism aesthetics, color palettes, responsive component patterns, and prompt templates for Stitch screen generation.
---

# Google Stitch UI Design & Aesthetic Guidelines

This skill provides comprehensive instructions for designing, generating, and implementing Google Stitch-grade user interfaces for modern web applications.

---

## 🎨 1. Core Visual Principles & Aesthetics

1. **Rich Aesthetics**:
   - Modern dark mode with deep rich backgrounds (`#030712`, `#0b0f19`, `#0f172a`).
   - Vibrant accent glows (`#3b82f6` Blue, `#6366f1` Indigo, `#10b981` Emerald, `#f43f5e` Rose).
   - Glassmorphism overlays (`backdrop-blur-xl`, `bg-slate-900/60`, `border-white/10`).

2. **Typography System**:
   - **Heading Font**: `Outfit` or `Plus Jakarta Sans` for high-impact titles.
   - **Body Font**: `Plus Jakarta Sans` or `Inter` for crisp readability.
   - **Monospace Font**: `JetBrains Mono` or `Fira Code` for numerical metrics and metrics data tables.

3. **Micro-Animations & Feedback**:
   - Smooth hover elevation (`hover:-translate-y-0.5 hover:shadow-xl`).
   - Pulsing glow rings around key metrics and active prediction statuses.
   - Shimmer gradient buttons during background processing states.

---

## 🛠 2. Tailwind & CSS Tokens

```css
/* Glassmorphism Classes */
.glass-panel {
  background: rgba(15, 23, 42, 0.65);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
}

.glass-card {
  background: rgba(30, 41, 59, 0.45);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.07);
}

.glow-blue {
  box-shadow: 0 0 25px -5px rgba(59, 130, 246, 0.4);
}

.glow-emerald {
  box-shadow: 0 0 25px -5px rgba(16, 185, 129, 0.4);
}

.glow-rose {
  box-shadow: 0 0 25px -5px rgba(244, 63, 94, 0.4);
}
```

---

## 🔮 3. Google Stitch MCP Prompt Templates

When generating screens or variants via Google Stitch tools (`generate_screen_from_text`, `generate_variants`, `create_design_system`), use the following structured prompt formats:

### Dashboard Screen Prompt Template:
> *"Create a desktop dark-mode analytics dashboard for a Customer Intelligence & Churn Prediction System. Use a glassmorphic color palette with deep slate canvas, neon cyan and indigo accents, interactive metric cards, an animated circular score gauge for retention probability, a real-time Recharts trajectory curve, and a drag-and-drop batch CSV upload zone."*

### Component Variant Prompt Template:
> *"Generate 3 variants of a Customer Retention Score Card: 1) High-Value VIP Champion badge with green emerald glow ring, 2) At-Risk Churn warning card with rose gradient border, 3) Neutral standard repeat customer card with indigo accent."*

---

## 📌 4. Component Checklist for Production Web Apps

- [x] **Top Bar / Header**: Sticky glass header showing page title, workspace status pill, and API engine health.
- [x] **Sidebar**: Dark glass layout with active route neon indicators, evaluation counters, and logo badge.
- [x] **Input Matrix**: Quick load preset profile buttons (*"VIP Champion"*, *"Active Buyer"*, *"At-Risk"*), floating icon input fields, and shimmer loading buttons.
- [x] **Score Gauge & SHAP Attribution**: Circular probability ring meter, customer segment tag, actionable retention strategy, and directional SHAP feature impact bars.
- [x] **Batch CSV Processor**: Drag-and-drop file uploader, sample dataset loader, progress bar, scored data table, and CSV exporter.
