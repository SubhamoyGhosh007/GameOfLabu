# 🌟 Project Labu: Our Shared World

## 1. The Core Concept
**Labu** is a private, gamified "bridge" between two people. Unlike social media, which is designed for the world, Labu is built for exactly two users. It turns small acts of affection into digital milestones and visual rewards.

---

## 2. Key Mechanics (How it Plays)

### 🔋 The Connection Battery
The home screen features **The Labu**, a glowing orb. 
*   **The Decay:** Every 24 hours, the Labu’s glow dims slightly.
*   **The Recharge:** Sending a message, a "Nudge," or completing a daily challenge recharges the glow. 
*   **Goal:** Keep the Labu shining bright by staying consistent with each other.

### ⚡ The "Thinking of You" Nudge
*   **Action:** A large, tactile button on the main dashboard.
*   **Reaction:** Using **Supabase Realtime**, the recipient’s phone will instantly play a haptic vibration and display a unique animation (e.g., floating stars or rising bubbles).
*   **The Point:** A way to say "I'm here" without needing to type a full text message.

### 🏺 The Memory Jar
*   **The Vault:** A collection of digital "scraps"—photos, inside jokes, or voice notes.
*   **The Gacha:** Once a day, the user can "reach into the jar." The backend randomly selects one entry from the `memories` table to display.
*   **Collection:** These memories are then saved to a "Scrapbook" tab for her to look at whenever she misses you.

### 📍 The "Home" Compass
*   **The Logic:** Using GPS coordinates, the app calculates the distance between the two users.
*   **The Visual:** A compass that doesn't point North, but points toward **each other**.
*   **Proximity Alert:** When both users are in the same location, the app UI changes to a "Together Theme" with special colors.

---

## 3. The Backend Architecture (Supabase)

| Table | Purpose |
| :--- | :--- |
| `profiles` | Stores user metadata, avatars, and "Labu" status. |
| `pings` | Tracks real-time "Nudges" to trigger animations. |
| `memories` | Stores text and links to images in Supabase Storage. |
| `locations` | Updates latitude/longitude for the distance compass. |

---

## 4. Winning Condition
There is no "Game Over." The win condition is simply the **streak**. The app tracks how many consecutive days you both have interacted with the world of Labu, turning your relationship consistency into a high score.