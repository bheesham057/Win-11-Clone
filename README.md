# Windows 11 Web Desktop

A responsive desktop-style web experience inspired by Windows 11. It runs in a modern browser and is a simulation—not Windows, a native desktop environment, or a separate Chromium browser.

## Features

- Desktop shortcuts, draggable icons, Start menu and app search, taskbar indicators, system tray, clock, Quick Settings, context menu, and Recycle Bin.
- Movable, resizable, focusable app windows with minimize/maximize/restore, taskbar switching, and edge snapping.
- Consistent inline SVG line icons; light, dark, and system themes; customizable accent, wallpaper, glass, density, motion, and accessibility settings.
- Persistent browser preferences, notification history, bookmarks, browsing history, notes, calendar events, simulated files, and game scores using local storage.
- Toast notifications with status types, manual dismissal, auto-dismiss, and Do Not Disturb.
- Web Audio UI/window/notification tones with master volume and mute controls. Audio begins only after browser user interaction.

## Built-in apps

- **Browser** — address/search bar, configurable search engine and homepage, tab navigation, back/forward/reload/stop, bookmarks, history, zoom, fullscreen, and recent sites. Web pages are embedded in a restricted sandboxed iframe; sites may refuse embedding.
- **Media Player** — choose local audio/video files, play/pause, volume/mute, seek, time/progress, and fullscreen. Files are not uploaded.
- **Calendar** — month navigation, today highlight, and local create/edit/delete events.
- **Notes** — multiple searchable notes with automatic local saving.
- **Weather** — requests a live forecast from Open-Meteo after a city is entered. Network/API failures are shown; there is no fabricated forecast or API key in the frontend.
- **System Monitor** — open app count, page uptime, browser storage estimate and JavaScript heap where supported. Per-app CPU/memory estimates are labeled as simulated.
- **Snake** — keyboard-controlled, score, pause/restart, collision detection, and increasing speed.
- **Tic-Tac-Toe** — two-player game, win/draw detection, restart, and saved scores.
- **File Explorer**, **Notepad**, **Calculator**, **Paint**, **Settings**, and **Recycle Bin** — local/simulated functionality retained from the original project.

## Technologies

- HTML5, CSS3, and vanilla JavaScript; no build step or added package dependencies.
- Inline SVG line icons, CSS for responsive glass-style presentation, localStorage for persistence, Web Audio API for UI sounds, and the browser Storage/Performance APIs when available.
- Open-Meteo geocoding and forecast APIs for explicitly requested live weather.

## Install and run

1. Clone or download this repository.
2. Open `index.html` in a current desktop or mobile browser.

For a local web server, run this from the project directory:

```sh
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). The VS Code task **Start Windows 11 desktop** serves the same files on port `8765`.

## Browser limitations

- This is a webpage, not a VM or an operating system. Wi-Fi, Bluetooth, brightness, system power, and per-app process values are simulated; battery status is not shown because the app does not read it.
- The Browser app does not provide an independent Chromium engine. It uses a sandboxed iframe and does not work around Content Security Policy or `X-Frame-Options`. Some sites will block embedding; use **Open in New Tab** to visit those sites in the real browser.
- Browser same-origin protections prevent this app from inspecting cross-origin page URLs or titles. Navigation entered in the app is tracked; links followed inside an embedded site may not update its address bar or app history.
- Browser autoplay/fullscreen, pop-ups, local storage, and local file playback depend on browser permissions and capabilities. Weather requires an internet connection and the public Open-Meteo service.
- Data stays in this browser profile and can be removed with Settings → System → Clear all browser desktop data. Custom wallpapers are stored locally (up to 2 MB).

## Screenshots

No screenshots are currently committed. Capture the desktop and individual apps in a browser and add the images here when available.

## Developer

**DEV BY BHEESHAM057**

- **Developer:** Bheesham Shastri
- **GitHub:** [bheesham057](https://github.com/bheesham057)
- **Facebook:** [bheesham057](https://www.facebook.com/bheesham057)
- **Instagram:** [bheesham057](https://www.instagram.com/bheesham057)
- **TikTok:** [bheesham057](https://www.tiktok.com/@bheesham057)
- **YouTube:** [bheesham057](https://www.youtube.com/@bheesham057)
