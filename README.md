# 🍰 Precious Treats

A conceptual, high-performance e-commerce platform built for an artisanal boutique bakery. This project was developed as a technical case study to explore **Next.js 15**, **Tailwind CSS v4**, and **Local-First Architecture**.

## ✨ The Vision
Precious Treats is a "Ritual Bakery" where every bake is treated as an enchantment. The goal of this project was to translate a highly specific, whimsical brand identity into a functional, modern digital shopping experience.

## 🛠️ Tech Stack
- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Typography:** [Abril Fatface](https://fonts.google.com/specimen/Abril+Fatface) (Headers) & [Geist Sans](https://vercel.com/font) (UI)
- **State Management:** Browser Persistence API (LocalStorage)
- **Icons & Assets:** Lucide React & Custom Imagery

## 🧙‍♂️ Technical Highlights

### 1. Local-First Architecture
To ensure the "Ritual" felt instantaneous, I moved away from heavy server-side database calls for the shopping cart. 
- **Zero Latency:** Adding items to the "Tray" is handled entirely on the client-side.
- **Persistence:** User sessions are maintained via `localStorage`, allowing the cart to survive page refreshes without needing a backend login.

### 2. Mobile-First "Ritual" UX
The checkout process was designed as a "Bottom-Sheet" modal for mobile users. This ensures:
- **Thumb-Zone Optimization:** All inputs are easily reachable on mobile devices.
- **Reduced Friction:** A condensed, single-page flow that mimics a physical interaction.

### 3. Safety & Privacy Railings
Even though this is a conceptual project, I implemented **Data Masking** for the checkout form. 
- Inputted card numbers are sanitized and masked (e.g., `XXXX XXXX XXXX 1234`) before being handled by the state.
- Sensitive information is never stored or transmitted, demonstrating a commitment to PII (Personally Identifiable Information) security standards.

## 📜 Project Disclaimer

**Precious Treats** is a **conceptual case study** and a work of fiction. 

Please note the following:
* **No Real Commerce:** This platform is a technical demonstration. No actual transactions are processed, and no real-world currency is exchanged.
* **No Real Cupcakes:** While the treats look delicious, they are strictly digital. (Believe us, we’re sad about it too).
* **Data Privacy:** Any information entered into the "Checkout Ritual" is sanitized and handled locally within your browser's session. No personal or financial data is ever stored on a server or transmitted to third parties.
* **Educational Purpose:** This project was built to explore the boundaries of Next.js 15, Tailwind CSS v4, and Local-First architecture.

*Baked with intention and zero calories.* 🍰
