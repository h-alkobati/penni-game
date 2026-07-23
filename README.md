# 🧮 Penni Game

A modern, responsive, and scalable web application for a Mahjong-based hand betting game built with **React**, **TypeScript**, **Zustand**, and **Tailwind CSS**.

---

## 🚀 Key Features

- **Dynamic Tile Value Scaling:** Non-number tiles (Dragons & Winds) dynamically adapt their values (+1 on wins, -1 on losses).
- **Configurable Architecture:** Hand sizes  and tile parameters are managed as configurable constants.
- **Reshuffling & Deck Logic:** Automatic deck recycling and reshuffling upon exhaustion (Game Over triggered on 3rd draw pile depletion).
- **History & Leaderboard:** Tracks past hands with state visualization and persists the Top 5 scores locally.
- **Push / Tie Handling:** Implemented **Option B (Push/Draw)** where identical hand values result in neutral draws (no score/value change).

---

## 🏗️ Architecture & Scalability Strategy

The application is architected with complete separation between domain/game logic and UI views:

- `src/utils/` & `src/game/` & `src/store/`: Pure TypeScript logic driving game state via Zustand. Completely independent of UI components to ensure seamless feature extension during the onsite assessment.
- `src/components/`: Modular React components styled with Tailwind CSS and animated using `framer-motion`.

---

## 🤖 AI Usage Transparency

In accordance with the evaluation instructions:
- **Handwritten:** Core game engine architecture, state machine logic in Zustand, dynamic tile scaling rules, component structure, and animations.
- **AI-Assisted:** Initial boilerplate setups, Tailwind color theme suggestions, and drafting scenario edge-case test cases.
 - This project was developed with assistance from the GitHub Copilot extension in Visual Studio Code. Copilot was used as a coding assistant to help with code suggestions, improve development efficiency, and speed up implementation.

All code was reviewed, tested, and validated by the author before being included in the project.
---


## Video Link
https://1drv.ms/v/c/b221a11b1a4e70e3/IQAHSkC65BoNSKM6vKu7jpysAYvkzhR-7AqesbipQePiAHY?e=zpKt4r

## 🛠️ Setup & Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/h-alkobati/penni-game.git

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev