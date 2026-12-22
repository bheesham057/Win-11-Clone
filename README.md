# 🪟 Windows 11 Web Desktop

<p align="center">
  <img src="./win-11.webp" alt="Windows 11 Web Desktop Thumbnail" width="100%" />
</p>

A modern, responsive desktop-style web experience inspired by **Windows 11**. Built as a browser simulation—not a virtual machine, native OS, or separate Chromium engine.

---

## ✨ Key Features

- 🖥️ **Shell & Navigation** — Desktop shortcuts, draggable icons, Start menu, instant app search, taskbar indicators, system tray, live clock, Quick Settings, context menu, and Recycle Bin.
- 🪟 **Window Management** — Movable, resizable, focusable windows with minimize, maximize, restore, taskbar switching, and edge snapping.
- 🎨 **Fluent Styling & Personalization** — Inline SVG line icons; light, dark, and system themes; customizable accent color, wallpaper, glass blur, density, motion, and accessibility options.
- 💾 **Local Persistence** — Saves preferences, notification history, bookmarks, browsing history, notes, calendar events, simulated files, and game scores via `localStorage`.
- 🔔 **Notifications** — Toast alerts with status variants, manual dismissal, auto-dismiss, and Do Not Disturb.
- 🔊 **Web Audio Feedback** — Synthesized UI, window, and notification tones with master volume and mute controls (unlocked after the first user interaction).

---

## 🧩 Built-in Apps

| App | Highlights |
| --- | --- |
| 🌐 **Browser** | Address/search bar, configurable search engine and homepage, tabs, back/forward/reload/stop, bookmarks, history, zoom, fullscreen, and recent sites. Uses sandboxed `<iframe>` (some sites block embedding). |
| 🎬 **Media Player** | Local audio/video picker (no upload), play/pause, volume/mute, seek, time/progress, and fullscreen. |
| 📅 **Calendar** | Month navigation, today highlight, and local create/edit/delete events. |
| 📝 **Notes** | Multiple searchable notes with automatic local saving. |
| 🌦️ **Weather** | Live forecast via **Open-Meteo** on city search; surfaces real API/network errors without fabricated data or bundled API keys. |
| 📊 **System Monitor** | Open app count, page uptime, browser storage estimate, and JS heap (where supported). Per-app CPU/RAM figures are labeled as simulated. |
| 🐍 **Snake** | Keyboard controls, score tracking, pause/restart, collision detection, and progressive speed. |
| ⭕ **Tic-Tac-Toe** | Two-player mode, win/draw detection, restart, and persistent scores. |
| 📁 **Essentials** | **File Explorer**, **Notepad**, **Calculator**, **Paint**, **Settings**, and **Recycle Bin** with local/simulated functionality. |

---

## 🛠️ Tech Stack

- 🧩 **Core:** HTML5, CSS3, and vanilla JavaScript (zero build step, zero external runtime packages).
- 🎯 **UI & Media:** Inline SVG line icons, CSS glassmorphism, responsive layouts, and Web Audio API.
- 🗄️ **Storage & Telemetry:** `localStorage`, browser Storage/Performance APIs (when exposed).
- 🌍 **External API:** Open-Meteo geocoding and forecast endpoints (user-triggered only).

---

## 🚀 Install & Run

1. Clone or download the repository.
2. Open `index.html` in a modern desktop or mobile browser.

**Or serve locally with Python:**

```sh
python3 -m http.server 8000
```

Visit:

```text
http://localhost:8000
```

In VS Code, the **Start Windows 11 desktop** task serves the project on port `8765`.

---

## ⚠️ Browser Limitations

- 🧭 **Simulation Scope:** No VM or OS kernel. Wi-Fi, Bluetooth, brightness, power state, and per-app process metrics are simulated; battery status is omitted.
- 🔒 **Iframe Restrictions:** Sandboxed embedding cannot bypass CSP or `X-Frame-Options`. Use **Open in New Tab** for blocked sites.
- 🛡️ **Same-Origin Limits:** Cross-origin titles/URLs inside embedded frames cannot be read; in-frame navigation may not sync the address bar or history.
- 🔐 **Permissions & Storage:** Autoplay, fullscreen, pop-ups, storage quotas, and local playback depend on the browser. Weather needs network access to Open-Meteo.
- 🧹 **Data Reset:** Everything stays in the current browser profile; clear it under **Settings → System → Clear all browser desktop data**. Custom wallpapers are stored locally (up to 2 MB).

---

## 📸 Screenshots

| Preview | Description |
| --- | --- |
| <img src="./main-view.png" alt="Main Desktop View" width="400" /> | **Main Desktop View** — Full web desktop shell, taskbar, and core layout. |
| <img src="./multitasking.png" alt="Multitasking View" width="400" /> | **Multitasking View** — Multiple windows open simultaneously with snapping and switching. |

---

## 👨‍💻 Developer

**DEV BY BHEESHAM057**

- 👤 **Author:** Bheesham Shastri
- 💻 **GitHub:** [bheesham057](https://github.com/bheesham057)
- 📘 **Facebook:** [bheesham057](https://www.facebook.com/bheesham057)
- 📷 **Instagram:** [bheesham057](https://www.instagram.com/bheesham057)
- 🎵 **TikTok:** [bheesham057](https://www.tiktok.com/@bheesham057)
- ▶️ **YouTube:** [bheesham057](https://www.youtube.com/@bheesham057)

---

<p align="center">
  Made with ❤️ by <strong>BHEESHAM057</strong>
</p>
