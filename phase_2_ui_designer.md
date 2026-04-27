# Phase 2: UI Design & User Flow

**Goal:** Establish a premium layout and intuitive user flow centered around a "Command Center" dashboard and a dedicated AI conversational space.

## 1. Design System & Aesthetics
We have implemented a modern, premium "Dark Mode / Glassmorphism" aesthetic.
- **Theme:** Pure Black background (`#000000`) with high-contrast glassmorphic layers.
- **Color Palette:**
  - Background: `#000000` (Pitch Black).
  - Surface: `rgba(255, 255, 255, 0.05)` with `backdrop-blur-xl`.
  - Accents: `#3B82F6` (Blue) for volume, `#2DD4BF` (Teal) for duration, `#C084FC` (Purple) for AI elements.
  - Text: `#FFFFFF` (Primary), `rgba(255, 255, 255, 0.5)` (Secondary/Muted).
- **Typography:** `Inter` (Google Fonts) for a clean, professional, and readable look.
- **Micro-interactions:** 
  - Hover scaling on navigation icons and dashboard cards.
  - Floating Action Button (FAB) effect for the AI Coach.
  - Smooth typing animations and gradient message bubbles in the AI space.

## 2. Information Architecture (Mobile-First Navigation)
The application is structured into four primary views, accessible via a floating bottom navigation bar:

### View 1: Home Dashboard (The Command Center)
- **Hero Section:** Personal greeting ("Let's go, Anurag!") and quick-glance total stats.
- **Quick Stats Grid:** 4 glassmorphic cards (Workouts, Avg Volume, Avg Duration, Favorite Muscle).
- **Analytics Charts:** 
  - Muscle Focus (Radar chart).
  - Volume Progression (Area chart).
  - Workout Duration (Bar chart).

### View 2: Workout History
- **Timeline View:** A stylized chronological list of previous workouts.
- **Glassmorphic Cards:** High-fidelity cards showing exercises, duration, and total volume with gradient accents.

### View 3: Coach AI (The Intelligence Space)
- **Conversational UI:** A dedicated full-screen chat interface.
- **AI Bubbles:** Premium gradients and glassmorphism.
- **Suggestion Chips:** Quick-access prompts to initiate conversation.
- **Floating Nav Entry:** A prominent, glowing center button in the navigation bar.

### View 4: Settings / Profile
- **Personalization:** User profile management and app settings.
- **Stylized Menu:** Sleek, glassmorphic list items with icon indicators.

## 3. User Personas Implementation
- **The Data Enthusiast:** Catered to by the deep analytics and chart-heavy Home screen.
- **The Conversationalist:** Catered to by the specialized "Coach AI" space with full memory support and proactive suggestion chips.

---
*The design direction ensures that FitLogR feels less like a simple logger and more like a high-end fitness assistant.*
