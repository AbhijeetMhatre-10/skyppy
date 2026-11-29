# 🚖 Skyppy — Ride Booking UI/UX & Frontend Assessment

A mobile-first ride booking experience designed in **Figma** and partially built in **React + Tailwind CSS** for the Skyppy UI/UX Developer Intern assessment.

---

## 🔗 Project Links

- 🎨 **Figma Design File:** https://www.figma.com/design/4fIUamiAITjr3WCYHsIl27/Skyppy?node-id=0-1&t=lH0XJhIpTZs0vMCb-1
- 💻 **GitHub Repository:** https://github.com/AbhijeetMhatre-10/skyppy
- 🚀 **Live Demo (Vercel):** https://skyppy-app.vercel.app/

---

## 🎨 Design System & Foundations

To keep the interface clean, scalable, and consistent across all 6 screens, I set up a lightweight design system before building:

* **Typography (Strictly 2 Fonts):**
  * **Plus Jakarta Sans** — Headings, fares, and key emphasis
  * **Inter** — Body copy, labels, and UI controls
* **Color Palette (Stored as Figma Variables):**
  * **Primary:** `#366EB6` (Hover: `#2D5F9D`) | **Secondary:** `#75A7E8`
  * **Background:** `#F4F7FC` | **Surface:** `#FFFFFF` | **Border:** `#E4EAF2`
  * **Text:** `#202C3C` (Headings) | `#64748B` (Body)
  * **Status:** `#16A36A` (Success) | `#DC4545` (Error)
* **Variables & Components:** Built reusable components (vehicle cards, buttons, bottom sheets) and custom variables (such as passenger/rider count) to keep spacing and states consistent.

---

## 📱 Screens Covered

1. **Home** — Map backdrop, *"Where to?"* search, and Ride, Courier, Food, & Medicine tabs.
2. **Pickup & Drop Selection** — Address inputs with quick suggestions.
3. **Vehicle Choice** *(Built in React)* — Bike, Auto, and Cab options with live fare, ETA, and passenger seat limits.
4. **Searching for Driver** — Loading/matching state.
5. **Driver Assigned** *(Built in React)* — Driver details, rating, vehicle number, live ETA, and Call/Cancel actions.
6. **Empty / Error State** — Clear *"No drivers nearby"* fallback with retry action.

---

## 💡 UX Decisions & One-Handed Ergonomics

### Two Key Design Decisions
1. **Bottom-Sheet Architecture over a Persistent Map:** Keeping the map visible at the top while placing all booking steps inside a bottom sheet preserves spatial context so users never feel lost between steps.
2. **Scannable Vehicle Cards with Instant Fare Feedback:** Each vehicle card highlights the fare, ETA, and capacity at a glance. Tapping a card immediately updates the active state and total fare on the CTA button, reducing hesitation before booking.

### Designing for One-Handed Phone Use
* **Thumb-Zone Priority:** All primary interactive elements—service tabs, vehicle selection cards, confirmation CTAs, and Call/Cancel buttons—are anchored in the **bottom 50% of the screen** for effortless thumb reach.
* **Passive Top Half:** The upper portion of the screen is reserved for visual context (map, route preview, and status indicators) that requires viewing rather than tapping.

---

## ⚙️ Frontend Build (React + Tailwind CSS)

* Built the **Vehicle Choice** and **Driver Assigned** screens as responsive views matching the Figma layout.
* Powered by a **local JSON file** (no backend required) with interactive state updates when switching vehicles.
* Deployed live on **Vercel**.

---

## 🤖 AI Usage & Workflow Transparency

Because I had a **5-hour window** to complete both the Figma flow and the coded build, I used AI tools strategically while guiding and refining the output myself:

* **ChatGPT & Gemini:** Used for structuring the UX flow, defining the color/typography tokens, and writing clear, iterative prompts.
* **Figma AI:** Used to accelerate initial screen layouts and component ideation.
* **Antigravity:** Used with detailed, step-by-step instructions to generate the 2 responsive **React + Tailwind CSS** pages connected to local JSON data.

### ⚡ Challenges & Manual Refinements
* **Prompting wasn't plug-and-play:** Getting the exact layout, spacing, and visual hierarchy from AI tools took multiple iterations and was quite hectic under the time crunch. I manually adjusted layouts, spacing, states, and UI details myself to bring everything up to standard.
* **Figma Prototyping Limits:** While I created custom variables (like rider counts) to make the flow dynamic, several advanced prototyping features and variable conditions required a **Figma Paid/Pro plan**, which limited how far the interactive prototype could be pushed.

---

## 🛠️ Run Locally

```bash
npm install
npm run dev