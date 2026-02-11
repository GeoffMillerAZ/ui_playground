# Global Command Center - Design & Architectural Specification

This document serves as the formal specification for the three core operational pillars: **The Roster Grid**, **The Coverage Marketplace**, and **The Crash Cart Incident System**.

---

## 1. Platform-Wide UX Principles

### 1.1 The Single-Scroll Mandate
**Rationale:** To prevent "scroll trapping" and ensure high-performance navigation, nested scroll containers are strictly prohibited.
*   **Implementation:** Top-level application layouts use `h-screen overflow-hidden`.
*   **Behavior:** Only the primary data area (e.g., the scheduling grid, the marketplace list, or the incident case manager) is permitted to handle vertical overflow.

### 1.2 Unified Theme Synchronization
**Rationale:** Operational environments vary from dark "bridge" rooms to bright management offices.
*   **Mechanism:** Tailwind `darkMode: 'class'` strategy coupled with a React `ThemeProvider`.
*   **Visual Logic:** 
    *   **Dark Mode (Default):** High-density "Command Center" look using `slate-950` foundations and vibrant operational overlays.
    *   **Light Mode:** "Management Report" aesthetic using `slate-100/80` backgrounds to provide clear contrast for white content cards.

### 1.3 Card "Pop" Architecture
**Rationale:** In high-density light-mode views, cards must be distinct from the background.
*   **Specs:** White (`bg-white`) backgrounds, `slate-200` borders, and enhanced `shadow-md` to `shadow-xl` depth to provide architectural "lift."

---

## 2. Scheduling & Marketplace Architecture

### 2.1 Gantt-Style Merged Statuses
**Rationale:** Fragmented cell-based status rendering creates visual noise.
*   **Logic:** Adjacent 30-minute status blocks for the same person/state must be merged into single, spanning absolute-positioned containers.
*   **Visual States:**
    *   **Office (Indigo):** Physical check-in.
    *   **Remote (Emerald):** Home-based check-in.
    *   **Traveling (Amber + Pulse):** Real-time car icon indicating a site-to-home transition.
    *   **Seeking Coverage (Rose + Stripes):** 45-degree repeating linear gradients indicating an open market request.

### 2.2 Hierarchical Grid Headers
**Rationale:** Users must maintain context while panning across a 3-month horizon.
*   **Primary Zoom (30m/Hourly):** Time slots must nest under **Sticky Date Headers**.
*   **Overview Zoom (Daily):** Date columns must nest under **Sticky Month Headers**.
*   **Side-Header Stability:** Roster labels are locked at **288px (w-72)** to prevent layout shifting.

### 2.3 Manager Hub: Spec-Driven Scheduling
**Rationale:** Managers should define *policies*, not manually paint every cell.
*   **Coverage Patterns:** Recurring headcount rules (e.g., "Weekday Base" vs "Weekend Minimum").
*   **Shift Blueprints:** Pattern-matching templates supporting **Even/Odd Wednesday Parity** for alternating week rotations.
*   **Environmental Locks:** Date-range based "Change Freezes" that can trigger automatic staffing "Boosts" (+1 TDO requirement).

---

## 3. Crash Cart: Incident Response System

### 3.1 Three-Panel Emergency Layout
**Rationale:** Time-to-insight is critical. The interface is optimized for role-based navigation.
*   **Left Panel (Team & Comms):** High-density stack for Active Bridges, Command Roster (TDO/Deputy/Scribe), and Mobilization (Pages).
*   **Right Panel (Health & Status):** Precision Health Matrix (Error Rates, Latency, Throughput) and the high-visibility **Time Active** counter.
*   **Center Panel (Operations):** Case Manager (top) and Timeline (bottom).

### 3.2 Human-in-the-Loop AI
**Rationale:** AI should assist the TDO, not override them.
*   **Ghost Cards:** AI-suggested investigation tracks use **dashed indigo borders** and "Sparkle" icons to denote proposed status.
*   **Validation Workflow:** Suggestions must be **Accepted** (promoted to active track) or **Dismissed** (archived to timeline).
*   **Persistent Re-validation:** Dismissed items remain in the Log Feed with a **"Re-validate & Launch"** action, allowing for course correction if telemetry changes.

### 3.3 Precision Timer & SLA System
**Rationale:** Incident response is governed by tight SLAs.
*   **Global Banner:** A top-center, pulsing red banner triggers when *any* object timer (paging, tasks) expires.
*   **Orchestration Controls:** Banners support **Reset (Restart SLA)**, **Modify (Change Duration)**, and **Stop (Acknowledge)**.
*   **Card Escalation:** Expired paging cards enter a **"CRITICAL DELAY"** state, pulsing red with an explicit **ESCALATE** action.

### 3.4 Responsive Timeline Focus
**Rationale:** The timeline is secondary during active troubleshooting but primary during auditing.
*   **Default State:** A slim (h-48) footer feed to prioritize Active Case management.
*   **Focus Mode:** Expands the timeline to 85% of the viewport, enabling deep filtering by category (**System, Action, Update, Page**).