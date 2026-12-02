# 🍞 Taizo's Bread (Chrome Extension)

An Extension Where Taizo steals your Open Chrome Window and turns it with bread

---

## ✨ Features
* **One-Click Prank:** Click the bread icon in your toolbar on any regular webpage to trigger the animation.
* **Smooth Overlay Animation:** Uses CSS transitions to slide the hand in, shrink and pull the page off-screen, and drop the bread in its spot.
* **Lightweight & Safe:** Runs purely locally in your browser with zero tracking or data collection.

---

## 🚀 How to Download & Install

Because this extension is hosted directly on GitHub, you can install it in less than a minute using Chrome's **Developer mode**:

### Step 1: Download the Extension
(Choice 1.) Go to the **[Releases](../../releases)** section on the right side of this page.

(Choice 2.) Under the latest release, download **`Taizo's Bread.zip`**.
        
3. **Unzip / Extract** the downloaded `.zip` file into a regular folder on your computer.
           * *Windows:* Right-click the file > **Extract All...**
           * *Chromebook / Mac:* Double-click the `.zip` file to extract it.

### Step 2: Load into Chrome
1. Open Google Chrome and type **`chrome://extensions`** into the address bar, then press **Enter**.
2. Turn on **Developer mode** using the toggle switch in the **top-right corner**.
3. Click the **Load unpacked** button in the **top-left corner**.
4. Select the extracted **`BreadStealerPrank`** folder (make sure you select the folder containing `manifest.json`).

### Step 3: Pin & Run!
1. Click the **Extensions puzzle piece icon** (🧩) in the top-right corner of Chrome.
2. Click the **Pin icon** (📌) next to **Bread Stealer Prank** so the bread icon stays on your toolbar.
3. Open any normal website (like Google, YouTube, or Wikipedia) and click the **🍞 icon** to steal the page!

---

## ⚠️ Troubleshooting
* **Nothing happens when I click the icon:** Chrome blocks extensions from running on internal browser pages (like `chrome://extensions`, `chrome://settings`, or a blank New Tab). Make sure you are on an actual website (`https://...`) before clicking the icon.
* **Want to bring your webpage back?** Just refresh the tab (`Ctrl + R` or `F5`).

---

## 📁 Project Structure
* `manifest.json` – Extension configuration and permissions (`activeTab`, `scripting`).
* `background.js` – Service worker that injects the hand and bread animation onto the active tab.
* `hand.png` – Transparent image of the reaching hand.
* `bread.png` – Transparent image of the loaf of bread (also used as the toolbar icon).

Note: This Can only run on Pc, Laptops, Chromebooks, and only desktop Devices
