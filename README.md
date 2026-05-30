<div align="center">

# ⏱️ Unacademy Course Duration

**A Chrome Extension to effortlessly track course length and valid lecture counts.**

<br />

[![License](https://img.shields.io/badge/License-MIT-34d399?style=flat-square)](LICENSE)
[![Chrome Extension](https://img.shields.io/badge/Chrome_Extension-v3-4285F4?style=flat-square&logo=google-chrome&logoColor=white)](https://developer.chrome.com/docs/extensions/mv3/)
[![Vanilla JS](https://img.shields.io/badge/Vanilla_JS-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)]()

<br />

*Stop guessing. Start learning. Know exactly how long a course takes.*

</div>

---

## 📖 About The Project

Have you ever tried planning your study schedule on Unacademy, only to find yourself manually calculating the length of every single video in a course?

The **Unacademy Course Duration** extension is a lightweight, privacy-first utility that directly modifies the Unacademy course UI. Instead of doing the math yourself, this extension seamlessly calculates and displays the total duration and valid lecture count right in the course header.

*(Note: This tool relies on the DOM structure of Unacademy. If the site undergoes major layout changes, the extension might require an update.)*

## ✨ Key Features

- ⏱️ **Aggregates Lecture Times** — Automatically calculates the total duration of all video content in a course in real-time.
- 🧹 **Filters Cancelled Classes** — Intelligently skips over cancelled or invalid classes to give you an accurate picture of your actual course length.
- ⚡ **Dynamic UI Updates** — Uses powerful DOM Observers (`MutationObserver`) to ensure totals remain accurate even as new content is dynamically loaded onto the page.
- 🔒 **Absolute Privacy** — Processes everything locally in your browser using Content Scripts. No data is ever collected or sent to an external server.

---

## 🛠️ How It Works Under The Hood

The extension injects a lightweight content script (`content.js`) whenever you visit an Unacademy course page.

Here is the general workflow:
1. **Initializes Observers:** It attaches a `MutationObserver` to the main container to watch for dynamic content loading or infinite scrolling.
2. **Parses the DOM:** It scans the page for specific elements containing video timestamps and class statuses.
3. **Calculates & Filters:** It sums up the valid timestamps while ignoring "cancelled" or "upcoming" classes that shouldn't count towards the current total duration.
4. **Injects UI:** It formats the total time (e.g., `12h 30m`) and injects a clean, non-intrusive badge into the course header.

---

## 💻 Tech Stack

| Category | Technologies |
|----------|-------------|
| **Core** | HTML, CSS, JavaScript (ES6+) |
| **API** | [Chrome Extension API (Manifest V3)](https://developer.chrome.com/docs/extensions/mv3/) |

---

## 🚀 Getting Started

If you want to run this project locally or contribute to it, follow these steps to load it as an "unpacked" extension:

### Prerequisites
- Google Chrome or a Chromium-based browser (Edge, Brave, Arc, etc.)

### Installation (Developer Mode)

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/unacademy-course-duration.git
   ```

2. **Open the Extensions Page**
   Open Chrome and navigate to `chrome://extensions/` by typing it into your address bar.

3. **Enable Developer Mode**
   In the top right corner of the Extensions page, toggle the **Developer mode** switch to the **ON** position.

4. **Load the Unpacked Extension**
   Click on the **Load unpacked** button that appears in the top left corner.

5. **Select the Project Folder**
   Browse to the directory where you cloned this project (the folder containing the `manifest.json` file) and select it.

6. **Done!**
   The extension is now installed. Navigate to any Unacademy course page and you will see the total duration appended to the header!

---

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

---

<div align="center">

[Report a Bug](https://github.com/yourusername/unacademy-course-duration/issues) · [Request a Feature](https://github.com/yourusername/unacademy-course-duration/issues)

</div>
