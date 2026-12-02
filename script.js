"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const storage = {
    get(key, fallback) {
        try {
            const value = localStorage.getItem(key);
            return value === null ? fallback : value;
        } catch (error) {
            console.warn("Local storage is unavailable; this preference will not persist.", error);
            return fallback;
        }
    },
    set(key, value) {
        try {
            localStorage.setItem(key, value);
            return true;
        } catch (error) {
            console.warn("Could not save this preference to local storage.", error);
            notify("This browser could not save the change. Check its storage settings.", "error", "Storage unavailable", null, false, false);
            return false;
        }
    },
    remove(key) {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.warn("Could not remove this item from local storage.", error);
        }
    }
};

const iconPaths = {
    search: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><path d="M3 9h18"></path>',
    globe: '<circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"></path>',
    note: '<path d="M6 3h9l4 4v14H6z"></path><path d="M14 3v5h5M9 12h7M9 16h7"></path>',
    calculator: '<rect x="4" y="3" width="16" height="18" rx="2"></rect><path d="M8 7h8v3H8zM8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01M16 17h.01"></path>',
    settings: '<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"></path><path d="m19.4 15 .1.1 1.1.9-1.1 1.9-1.4-.5a8 8 0 0 1-1.4.8l-.3 1.5h-2.2l-.3-1.5a8 8 0 0 1-1.6 0l-.8 1.3-2-1 .4-1.4a8 8 0 0 1-1.1-1.2l-1.5.1-.6-2.1 1.3-.7a8 8 0 0 1 0-1.6l-1.3-.8.7-2 1.5.2a8 8 0 0 1 1.2-1.1L9.9 6l2-1 .9 1.2a8 8 0 0 1 1.6-.1l.7-1.3 2.1.7-.1 1.5a8 8 0 0 1 1.2 1.2l1.5-.1.6 2.1-1.3.8a8 8 0 0 1 0 1.5l1.3.8-.7 2z"></path>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"></path>',
    paint: '<path d="M12 3a9 9 0 0 0 0 18h1.2a1.8 1.8 0 0 0 1.4-2.9l-.5-.7a1.8 1.8 0 0 1 1.4-2.9H18a3 3 0 0 0 3-3A8.5 8.5 0 0 0 12 3z"></path><path d="M7.5 11h.01M10 7.5h.01M14 7.5h.01M17 11h.01"></path>',
    chart: '<path d="M4 19V5M4 19h17"></path><path d="m7 15 4-5 3 2 5-7"></path>',
    recycle: '<path d="M7 7h10l-1 14H8L7 7zM5 7h14M10 7V4h4v3M10 11v6M14 11v6"></path>',
    wifi: '<path d="M5 9a11 11 0 0 1 14 0M8 12a6.5 6.5 0 0 1 8 0M11 15a2 2 0 0 1 2 0M12 19h.01"></path>',
    volume: '<path d="M4 10v4h4l5 4V6l-5 4H4z"></path><path d="M16 9a5 5 0 0 1 0 6M18.5 6.5a9 9 0 0 1 0 11"></path>',
    battery: '<rect x="3" y="7" width="17" height="10" rx="2"></rect><path d="M22 10v4M6 10h10v4H6z"></path>',
    bell: '<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"></path>',
    power: '<path d="M12 2v10"></path><path d="M6.2 5.8a8 8 0 1 0 11.6 0"></path>',
    monitor: '<rect x="3" y="4" width="18" height="13" rx="2"></rect><path d="M8 21h8M12 17v4"></path>',
    bluetooth: '<path d="m7 7 10 10-5 4V3l5 4L7 17"></path>',
    airplane: '<path d="m3 13 8-2 1-8 2-1 1 9 6 3v2l-7-1-2 5-2 .5v-6L3 15z"></path>',
    file: '<path d="M6 3h8l4 4v14H6z"></path><path d="M14 3v5h5M9 13h6M9 17h6"></path>',
    close: '<path d="m6 6 12 12M18 6 6 18"></path>',
    minus: '<path d="M5 12h14"></path>',
    maximize: '<rect x="5" y="5" width="14" height="14" rx="1"></rect>',
    restore: '<rect x="8" y="5" width="11" height="11" rx="1"></rect><path d="M16 16v3H5V8h3"></path>',
    chevron: '<path d="m9 18 6-6-6-6"></path>',
    back: '<path d="m15 18-6-6 6-6"></path>',
    plus: '<path d="M12 5v14M5 12h14"></path>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3"></path>',
    sun: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>',
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"></path>',
    reload: '<path d="M20 7v5h-5M4 17v-5h5"></path><path d="M5.6 9a7 7 0 0 1 11.5-2L20 12M4 12l2.9 5a7 7 0 0 0 11.5-2"></path>',
    forward: '<path d="m9 18 6-6-6-6"></path>',
    play: '<path d="m8 5 12 7-12 7z"></path>',
    pause: '<path d="M8 5h3v14H8zM15 5h3v14h-3z"></path>',
    volumeOff: '<path d="M4 10v4h4l5 4V6l-5 4H4zM17 9l5 6M22 9l-5 6"></path>',
    bookmark: '<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z"></path>',
    history: '<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"></path><path d="M3 3v5h5M12 7v5l3 2"></path>',
    music: '<path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle>',
    cloud: '<path d="M20 16.2A4.5 4.5 0 0 0 18 8h-1.3A7 7 0 1 0 5 16.3"></path><path d="M8 16h.01M12 16h.01M16 16h.01"></path>',
    game: '<path d="M6 11h4m-2-2v4m7-1h.01M18 10h.01M6 7h12a3 3 0 0 1 2.9 3.8l-1.1 4.4a2 2 0 0 1-3.3 1l-2.2-2.2h-4.6l-2.2 2.2a2 2 0 0 1-3.3-1L3.1 10.8A3 3 0 0 1 6 7z"></path>',
    more: '<circle cx="5" cy="12" r="1"></circle><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle>',
    check: '<path d="m5 12 4 4L19 6"></path>',
    arrow: '<path d="M12 19V5M5 12l7-7 7 7"></path>'
};

function icon(name, size = 20) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.file}</svg>`;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
}

const apps = [
    { id: "explorer", title: "File Explorer", icon: "folder", width: 760, height: 500, desktop: true },
    { id: "browser", title: "Browser", icon: "globe", width: 820, height: 560, desktop: true },
    { id: "notepad", title: "Notepad", icon: "note", width: 640, height: 460, desktop: true },
    { id: "calculator", title: "Calculator", icon: "calculator", width: 340, height: 465, desktop: true },
    { id: "settings", title: "Settings", icon: "settings", width: 760, height: 550, desktop: true },
    { id: "calendar", title: "Calendar", icon: "calendar", width: 460, height: 490, desktop: false },
    { id: "paint", title: "Paint", icon: "paint", width: 700, height: 500, desktop: true },
    { id: "taskmanager", title: "System Monitor", icon: "chart", width: 650, height: 430, desktop: false },
    { id: "recycle", title: "Recycle Bin", icon: "recycle", width: 580, height: 430, desktop: true },
    { id: "media", title: "Media Player", icon: "music", width: 720, height: 520, desktop: false },
    { id: "notes", title: "Notes", icon: "note", width: 720, height: 520, desktop: false },
    { id: "weather", title: "Weather", icon: "cloud", width: 540, height: 480, desktop: false },
    { id: "snake", title: "Snake", icon: "game", width: 480, height: 560, desktop: false },
    { id: "tictactoe", title: "Tic-Tac-Toe", icon: "game", width: 480, height: 520, desktop: false }
];
const appById = Object.fromEntries(apps.map(app => [app.id, app]));
const desktop = $("#desktop");
const windowsHost = $("#windows");
const runningApps = $("#runningApps");
const panels = ["startPanel", "searchPanel", "quickPanel", "notificationPanel", "calendarPanel"];
let zIndex = 10;
let activeWindow = null;
let calendarDate = new Date();
let activeCalendarDate = new Date();
let startFilter = "";
let quickToggles = { wifi: true, bluetooth: false, airplane: false, accessibility: false };
let preferences = loadPreferences();
let calculatorState = { current: "0", previous: null, operator: null, replace: false, expression: "" };
let toastHistory = readArray("win11-notifications").filter(item => item && typeof item.message === "string" && typeof item.title === "string");
let browserTabs = [];
let activeBrowserTab = 0;
let browserTabId = 0;
let noteSearchInput = "";
let snakeTimer = null;
let snakeState = null;
let ticState = null;
let audioContext = null;
const startedAt = Date.now();

function loadPreferences() {
    const defaults = {
        theme: "system", wallpaper: "bg.jpeg", accent: "#2878d0", alignment: "center",
        volume: 65, brightness: 85, iconSize: 32, taskbarStyle: "glass", transparency: 88,
        blur: 28, radius: 9, density: "comfortable", fontSize: 14, cursor: "default",
        animationSpeed: 1, animations: true, reducedMotion: false, highContrast: false,
        largerText: false, masterMute: false, soundUI: true, soundNotifications: true,
        soundStartup: false, notificationsEnabled: true, notificationSound: true, dnd: false,
        searchEngine: "https://www.google.com/search?q=", homepage: "about:newtab", weatherLocation: "",
        customWallpaper: ""
    };
    try {
        const saved = JSON.parse(storage.get("win11-preferences", "{}"));
        if (!saved || typeof saved !== "object" || Array.isArray(saved)) return defaults;
        const preferences = { ...defaults, ...saved };
        if (!["light", "dark", "system"].includes(preferences.theme)) preferences.theme = defaults.theme;
        if (!["bg.jpeg", "bg.jpg", "gradient:#273c75,#6c5ce7"].includes(preferences.wallpaper)) preferences.wallpaper = defaults.wallpaper;
        if (!/^#[0-9a-f]{6}$/i.test(preferences.accent)) preferences.accent = defaults.accent;
        if (!["center", "left"].includes(preferences.alignment)) preferences.alignment = defaults.alignment;
        if (!["glass", "solid"].includes(preferences.taskbarStyle)) preferences.taskbarStyle = defaults.taskbarStyle;
        if (!["comfortable", "compact"].includes(preferences.density)) preferences.density = defaults.density;
        if (!["default", "large"].includes(preferences.cursor)) preferences.cursor = defaults.cursor;
        if (!["https://www.google.com/search?q=", "https://www.bing.com/search?q=", "https://duckduckgo.com/?q="].includes(preferences.searchEngine)) preferences.searchEngine = defaults.searchEngine;
        try {
            preferences.homepage = preferences.homepage === "about:newtab" ? "about:newtab" : validHttpUrl(preferences.homepage).href;
        } catch (error) {
            preferences.homepage = defaults.homepage;
        }
        if (typeof preferences.customWallpaper !== "string" || !/^data:image\/(?:png|jpeg|webp|gif);base64,/i.test(preferences.customWallpaper) || preferences.customWallpaper.length > 3_000_000) preferences.customWallpaper = "";
        ["animations", "reducedMotion", "highContrast", "largerText", "masterMute", "soundUI", "soundNotifications", "soundStartup", "notificationsEnabled", "notificationSound", "dnd"].forEach(key => {
            preferences[key] = Boolean(preferences[key]);
        });
        preferences.volume = Math.max(0, Math.min(100, Number(preferences.volume) || 0));
        preferences.brightness = Math.max(45, Math.min(100, Number(preferences.brightness) || defaults.brightness));
        ["volume", "iconSize", "transparency", "blur", "radius", "fontSize", "animationSpeed"].forEach(key => {
            if (!Number.isFinite(Number(preferences[key]))) preferences[key] = defaults[key];
        });
        preferences.volume = Math.max(0, Math.min(100, Number(preferences.volume)));
        preferences.iconSize = Math.max(24, Math.min(56, Number(preferences.iconSize)));
        preferences.transparency = Math.max(35, Math.min(100, Number(preferences.transparency)));
        preferences.blur = Math.max(0, Math.min(48, Number(preferences.blur)));
        preferences.radius = Math.max(0, Math.min(24, Number(preferences.radius)));
        preferences.fontSize = Math.max(12, Math.min(20, Number(preferences.fontSize)));
        preferences.animationSpeed = Math.max(.25, Math.min(2, Number(preferences.animationSpeed)));
        preferences.browserZoom = Math.max(50, Math.min(150, Number(preferences.browserZoom) || 100));
        return preferences;
    } catch (error) {
        console.warn("Saved preferences were invalid and have been ignored.", error);
        return defaults;
    }
}

function savePreferences() {
    storage.set("win11-preferences", JSON.stringify(preferences));
}

function applyPreferences() {
    const systemDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    document.body.dataset.theme = preferences.theme === "system" ? (systemDark ? "dark" : "light") : preferences.theme;
    document.body.dataset.contrast = preferences.highContrast ? "high" : "normal";
    document.body.dataset.motion = preferences.reducedMotion || !preferences.animations ? "reduced" : "normal";
    document.body.dataset.density = preferences.density;
    document.body.dataset.cursor = preferences.cursor;
    document.body.dataset.largeText = preferences.largerText;
    document.documentElement.style.setProperty("--accent", preferences.accent);
    document.documentElement.style.setProperty("--desktop-brightness", String(Math.max(.45, Number(preferences.brightness) / 100)));
    document.documentElement.style.setProperty("--window-opacity", `${preferences.transparency}%`);
    document.documentElement.style.setProperty("--glass-blur", `${preferences.blur}px`);
    document.documentElement.style.setProperty("--corner-radius", `${preferences.radius}px`);
    document.documentElement.style.setProperty("--ui-font-size", `${preferences.fontSize}px`);
    document.documentElement.style.setProperty("--animation-duration", `${0.18 * preferences.animationSpeed}s`);
    document.documentElement.style.setProperty("--transition-duration", `${0.15 * preferences.animationSpeed}s`);
    document.documentElement.style.setProperty("--desktop-icon-size", `${preferences.iconSize}px`);
    $(".wallpaper").style.backgroundImage = preferences.customWallpaper
        ? `url("${preferences.customWallpaper}")`
        : preferences.wallpaper.startsWith("gradient:")
            ? `linear-gradient(135deg, ${preferences.wallpaper.slice(9)})`
            : `url("${preferences.wallpaper}")`;
    $(".taskbar").classList.toggle("left-aligned", preferences.alignment === "left");
    $(".taskbar").dataset.style = preferences.taskbarStyle;
    $$('[data-icon="volume"]').forEach(element => { element.innerHTML = icon(preferences.masterMute ? "volumeOff" : "volume", 20); });
    const dot = $("#notificationDot");
    if (dot) dot.hidden = preferences.dnd || !toastHistory?.length;
}

function appIcon(app, size = 32) {
    return `<span class="app-icon app-${app.id}" aria-hidden="true">${icon(app.icon, size)}</span>`;
}

function notify(message, type = "info", title = "", action = null, sound = true, persist = true) {
    if (!preferences.notificationsEnabled) return;
    const entry = { id: `notice-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, message: String(message), type, title: title || ({ success: "Done", error: "Something went wrong", warning: "Attention", info: "Windows Web Desktop" }[type] || "Notification"), createdAt: Date.now() };
    if (persist) {
        toastHistory.unshift(entry);
        toastHistory = toastHistory.slice(0, 40);
        storage.set("win11-notifications", JSON.stringify(toastHistory));
    }
    $("#notificationDot").hidden = preferences.dnd;
    if (preferences.dnd) return;
    const toast = document.createElement("article");
    toast.className = `toast toast-${type}`;
    toast.setAttribute("role", type === "error" ? "alert" : "status");
    toast.innerHTML = `<span class="toast-symbol">${icon(type === "success" ? "check" : type === "error" ? "close" : type === "warning" ? "sun" : "bell", 18)}</span><div class="toast-copy"><strong>${escapeHTML(entry.title)}</strong><span>${escapeHTML(entry.message)}</span>${action ? `<button type="button" data-toast-action>${escapeHTML(action.label)}</button>` : ""}</div><button class="toast-close" type="button" aria-label="Dismiss notification">${icon("close", 15)}</button>`;
    if (action) toast.querySelector("[data-toast-action]").addEventListener("click", () => { action.run(); toast.remove(); });
    toast.querySelector(".toast-close").addEventListener("click", () => toast.remove());
    $("#toastRegion").append(toast);
    if (sound) playSound("notification");
    window.setTimeout(() => { toast.classList.add("toast-out"); window.setTimeout(() => toast.remove(), 250); }, 5000);
}

function playSound(kind = "click") {
    if (preferences.masterMute || preferences.volume <= 0) return;
    if (["click", "open", "close", "startup"].includes(kind) && !preferences.soundUI) return;
    if (["notification", "error"].includes(kind) && (!preferences.soundNotifications || !preferences.notificationSound)) return;
    try {
        audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
        if (audioContext.state === "suspended") audioContext.resume().catch(error => console.warn("Browser audio could not be resumed.", error));
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const tones = { click: [520, .035], open: [660, .07], close: [440, .06], notification: [740, .12], error: [230, .13], startup: [523, .18] };
        const [frequency, duration] = tones[kind] || tones.click;
        const amplitude = Math.min(.09, preferences.volume / 1000);
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        gain.gain.setValueAtTime(amplitude, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + duration);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
        console.warn("Web Audio is unavailable; desktop sounds are disabled.", error);
    }
}

function getNotes() {
    const notes = readArray("win11-notes");
    return notes.filter(note => note && typeof note.id === "string" && typeof note.title === "string" && typeof note.content === "string");
}

function saveNotes(notes) {
    storage.set("win11-notes", JSON.stringify(notes));
}

function getCalendarEvents() {
    const events = readArray("win11-calendar-events");
    return events.filter(event => event && typeof event.id === "string" && typeof event.date === "string" && typeof event.title === "string");
}

function saveCalendarEvents(events) {
    storage.set("win11-calendar-events", JSON.stringify(events));
}

function validHttpUrl(value) {
    const candidate = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    const url = new URL(candidate);
    if (!["http:", "https:"].includes(url.protocol)) throw new Error("Only HTTP and HTTPS addresses are supported.");
    return url;
}

function newBrowserTab(url = "about:newtab") {
    const tab = { id: ++browserTabId, url, title: url === "about:newtab" ? "New tab" : url, entries: [url], cursor: 0 };
    browserTabs.push(tab);
    activeBrowserTab = browserTabs.length - 1;
    renderBrowser(windowForApp("browser"));
}

function visitBrowserAddress(element, value) {
    const trimmed = value.trim();
    if (!trimmed) return;
    let url;
    try {
        if (/^(https?:\/\/|about:newtab$)/i.test(trimmed)) url = trimmed === "about:newtab" ? trimmed : validHttpUrl(trimmed).href;
        else if (trimmed.includes(".") && !/\s/.test(trimmed)) url = validHttpUrl(trimmed).href;
        else url = `${preferences.searchEngine}${encodeURIComponent(trimmed)}`;
    } catch (error) {
        notify(error.message, "error", "Invalid address");
        return;
    }
    const tab = browserTabs[activeBrowserTab];
    if (!tab) return;
    tab.url = url;
    tab.title = url === "about:newtab" ? "New tab" : url;
    tab.entries = tab.entries.slice(0, tab.cursor + 1);
    tab.entries.push(url);
    tab.cursor = tab.entries.length - 1;
    const history = readArray("win11-browser-history").filter(item => item && typeof item.url === "string" && item.url !== url);
    if (url !== "about:newtab") history.unshift({ url, title: tab.title, visitedAt: Date.now() });
    storage.set("win11-browser-history", JSON.stringify(history.slice(0, 100)));
    renderBrowser(element);
}

function renderBrowser(element) {
    if (!element) return;
    if (!browserTabs.length) browserTabs = [{ id: ++browserTabId, url: "about:newtab", title: "New tab", entries: ["about:newtab"], cursor: 0 }];
    activeBrowserTab = Math.max(0, Math.min(activeBrowserTab, browserTabs.length - 1));
    const tab = browserTabs[activeBrowserTab];
    const content = $(".window-content", element);
    content.innerHTML = `<div class="browser-tabs" role="tablist">${browserTabs.map((item, index) => `<button role="tab" aria-selected="${index === activeBrowserTab}" class="browser-tab ${index === activeBrowserTab ? "current" : ""}" data-browser-tab="${index}">${icon("globe", 14)}<span>${escapeHTML(item.title.slice(0, 24))}</span><span class="tab-close" data-browser-close="${index}" aria-label="Close tab">${icon("close", 12)}</span></button>`).join("")}<button class="browser-new-tab" type="button" data-browser-new aria-label="New tab">${icon("plus", 16)}</button></div>
        <div class="browser-chrome"><button class="browser-nav" type="button" data-browser-back aria-label="Back" title="Back">${icon("back", 16)}</button><button class="browser-nav" type="button" data-browser-forward aria-label="Forward" title="Forward">${icon("forward", 16)}</button><button class="browser-nav" type="button" data-browser-reload aria-label="Reload" title="Reload">${icon("reload", 16)}</button><button class="browser-nav" type="button" data-browser-stop aria-label="Stop loading" title="Stop loading">${icon("close", 16)}</button><button class="browser-nav" type="button" data-browser-home aria-label="Home" title="Home">${icon("home", 16)}</button><label class="browser-address">${icon("globe", 16)}<input type="text" value="${escapeHTML(tab.url === "about:newtab" ? "" : tab.url)}" placeholder="Search or enter a web address" aria-label="Search or enter a web address"></label><button class="browser-nav" type="button" data-browser-bookmark aria-label="Bookmark page" title="Bookmark page">${icon("bookmark", 16)}</button><button class="browser-nav" type="button" data-browser-fullscreen aria-label="Fullscreen browser" title="Fullscreen">${icon("maximize", 15)}</button><button class="browser-go" type="button" data-browser-go>Go</button></div>
        <div class="browser-progress" data-browser-progress hidden><span></span></div>
        <div class="browser-view">${tab.url === "about:newtab" ? `<div class="browser-home"><h2>New tab</h2><p class="app-muted">Choose a shortcut or enter a URL above.</p><div class="browser-shortcuts">${[["Wikipedia", "https://www.wikipedia.org"], ["MDN Web Docs", "https://developer.mozilla.org"], ["GitHub", "https://github.com"]].map(([label, url]) => `<button type="button" data-browser-url="${url}">${icon("globe", 18)}${label}</button>`).join("")}</div><div class="browser-recent"><strong>Recent sites</strong>${readArray("win11-browser-history").filter(item => item && typeof item.url === "string").slice(0, 5).map(item => `<button type="button" data-browser-url="${escapeHTML(item.url)}">${escapeHTML(item.title || item.url)}</button>`).join("") || `<p class="app-muted">Your browsing history is empty.</p>`}</div><div class="browser-tools"><button type="button" data-browser-bookmarks>Bookmarks</button><button type="button" data-browser-history>History</button><button type="button" data-browser-settings>Browser settings</button></div></div>` : `<div class="browser-frame-wrap"><iframe class="browser-frame" title="Web page" sandbox="allow-forms allow-scripts" referrerpolicy="no-referrer" src="${escapeHTML(tab.url)}"></iframe><aside class="browser-frame-help"><span>Some websites prevent embedding for security reasons. If this page is blank or incomplete, open it in a new tab.</span><button type="button" data-browser-external>${icon("forward", 14)} Open in New Tab</button></aside></div>`}</div>`;
    const frame = $(".browser-frame", content);
    if (frame) {
        frame.style.zoom = `${preferences.browserZoom}%`;
        const progress = $("[data-browser-progress]", content);
        progress.hidden = false;
        frame.addEventListener("load", () => { progress.hidden = true; }, { once: true });
        window.setTimeout(() => { progress.hidden = true; }, 12000);
    }
}

function closeBrowserTab(index) {
    browserTabs.splice(index, 1);
    if (!browserTabs.length) browserTabs.push({ id: ++browserTabId, url: "about:newtab", title: "New tab", entries: ["about:newtab"], cursor: 0 });
    activeBrowserTab = Math.min(activeBrowserTab, browserTabs.length - 1);
    renderBrowser(windowForApp("browser"));
}

function showBrowserCollection(element, kind) {
    const view = $(".browser-view", element);
    if (kind === "settings") {
        view.innerHTML = `<section class="browser-collection"><button class="app-button" type="button" data-browser-home-view>${icon("back", 15)} Back</button><h2>Browser settings</h2><label class="setting-row">Search engine<select data-browser-engine><option value="https://www.google.com/search?q=">Google</option><option value="https://www.bing.com/search?q=">Bing</option><option value="https://duckduckgo.com/?q=">DuckDuckGo</option></select></label><label class="setting-row">Homepage<input data-browser-homepage value="${escapeHTML(preferences.homepage)}" placeholder="about:newtab or https://example.com"></label><label class="setting-row">Page zoom<input type="range" min="50" max="150" step="10" value="${preferences.browserZoom || 100}" data-browser-zoom><output>${preferences.browserZoom || 100}%</output></label></section>`;
        $("[data-browser-engine]", view).value = preferences.searchEngine;
        return;
    }
    const rows = (kind === "bookmarks" ? readArray("win11-browser-bookmarks") : readArray("win11-browser-history"))
        .filter(item => item && typeof item.url === "string");
    view.innerHTML = `<section class="browser-collection"><button class="app-button" type="button" data-browser-home-view>${icon("back", 15)} Back</button><div class="browser-collection-header"><h2>${kind === "bookmarks" ? "Bookmarks" : "History"}</h2><button class="app-button" type="button" data-browser-clear="${kind}">${kind === "bookmarks" ? "Clear bookmarks" : "Clear history"}</button></div>${rows.map((item, index) => `<article class="browser-entry"><button type="button" data-browser-open-entry="${escapeHTML(item.url)}">${icon(kind === "bookmarks" ? "bookmark" : "history", 15)}<span><strong>${escapeHTML(item.title || item.url)}</strong><small>${escapeHTML(item.url)}</small></span></button>${kind === "bookmarks" ? `<button type="button" data-bookmark-remove="${index}" aria-label="Remove bookmark">${icon("trash", 15)}</button>` : ""}</article>`).join("") || `<p class="app-muted">Nothing here yet.</p>`}</section>`;
}

function renderDesktopIcons() {
    const savedPositions = readObject("win11-icon-positions");
    $("#desktopIcons").innerHTML = apps.filter(app => app.desktop).map(app => {
        const position = savedPositions[app.id];
        const style = position ? `style="position:absolute;left:${position.left}px;top:${position.top}px"` : "";
        return `<button class="desktop-icon" type="button" data-launch="${app.id}" aria-label="Open ${app.title}" title="${app.title}" ${style}>
            ${appIcon(app, 32)}<span>${app.title}</span>
        </button>`;
    }).join("");
    $$(".desktop-icon").forEach(bindDesktopIconDrag);
}

function readJSON(key, fallback) {
    try {
        return JSON.parse(storage.get(key, JSON.stringify(fallback)));
    } catch (error) {
        console.warn(`Saved data for ${key} was invalid and has been ignored.`, error);
        return fallback;
    }
}

function readArray(key) {
    const value = readJSON(key, []);
    if (Array.isArray(value)) return value;
    console.warn(`Saved data for ${key} was not a list and has been ignored.`);
    return [];
}

function readObject(key) {
    const value = readJSON(key, {});
    if (value && typeof value === "object" && !Array.isArray(value)) return value;
    console.warn(`Saved data for ${key} was not an object and has been ignored.`);
    return {};
}

function renderStart() {
    const matches = apps.filter(app => app.title.toLowerCase().includes(startFilter.toLowerCase()));
    $("#startPanel").innerHTML = `
        <label class="start-search">${icon("search")}<input id="startSearch" type="search" placeholder="Search for apps, settings, and documents" autocomplete="off"></label>
        <div class="panel-heading"><span>${startFilter ? "Search results" : "Pinned"}</span><button type="button" data-start-all>All apps ${icon("chevron", 14)}</button></div>
        <div class="pinned-grid">${matches.map(app => `<button class="pinned-app" type="button" data-launch="${app.id}" title="${app.title}">${appIcon(app, 20)}<span>${app.title}</span></button>`).join("") || `<p class="app-muted">No apps found.</p>`}</div>
        <div class="start-footer"><button class="profile-button" type="button" data-about><span class="avatar">B</span><span>Bheesham</span></button><button class="power-button" type="button" data-power aria-label="Power">${icon("power")}</button></div>`;
    $("#startPanel").hidden = false;
    $("#startPanel").setAttribute("aria-label", "Start menu");
    const input = $("#startSearch");
    input.value = startFilter;
    input.addEventListener("input", () => {
        startFilter = input.value;
        const selection = input.selectionStart;
        renderStart();
        $("#startSearch").focus();
        $("#startSearch").setSelectionRange(selection, selection);
    });
}

function renderSearch(query = "") {
    const matches = apps.filter(app => app.title.toLowerCase().includes(query.toLowerCase()));
    $("#searchPanel").innerHTML = `
        <label class="search-input">${icon("search")}<input id="desktopSearch" type="search" placeholder="Type here to search" autocomplete="off"></label>
        <div class="search-results">${query ? matches.map(app => `<button class="app-result" type="button" data-launch="${app.id}" title="${app.title}">${appIcon(app, 20)}<span>${app.title}<small>App</small></span></button>`).join("") || `<p class="search-hint">No matching apps.</p>` : `<p class="search-hint">Find an app by name, or open one of your pinned apps.</p>${apps.slice(0, 4).map(app => `<button class="app-result" type="button" data-launch="${app.id}" title="${app.title}">${appIcon(app, 20)}<span>${app.title}<small>App</small></span></button>`).join("")}`}</div>`;
    $("#searchPanel").hidden = false;
    const input = $("#desktopSearch");
    input.value = query;
    input.addEventListener("input", () => {
        const cursor = input.selectionStart;
        renderSearch(input.value);
        $("#desktopSearch").focus();
        $("#desktopSearch").setSelectionRange(cursor, cursor);
    });
}

function openPanel(id) {
    closePanels();
    if (id === "startPanel") {
        startFilter = "";
        renderStart();
    } else if (id === "searchPanel") {
        renderSearch();
        $("#searchPanel").hidden = false;
        $("#desktopSearch").focus();
    } else if (id === "quickPanel") {
        renderQuickPanel();
        $("#quickPanel").hidden = false;
    } else if (id === "notificationPanel") {
        renderNotifications();
        $("#notificationPanel").hidden = false;
    } else if (id === "calendarPanel") {
        renderCalendarPanel();
        $("#calendarPanel").hidden = false;
    }
    const button = $(`[data-panel="${id}"]`);
    if (button) button.setAttribute("aria-expanded", "true");
}

function closePanels() {
    panels.forEach(id => {
        const panel = $(`#${id}`);
        panel.hidden = true;
        const button = $(`[data-panel="${id}"]`);
        if (button) button.setAttribute("aria-expanded", "false");
    });
}

function renderQuickPanel() {
    const toggles = [
        ["wifi", "Wi-Fi", "wifi"], ["bluetooth", "Bluetooth", "bluetooth"],
        ["airplane", "Airplane mode", "airplane"], ["muted", "Mute sound", "volumeOff"],
        ["dnd", "Do Not Disturb", "bell"]
    ];
    $("#quickPanel").innerHTML = `
        <div class="quick-grid">${toggles.map(([key, label, symbol]) => {
            const enabled = key === "muted" ? preferences.masterMute : key === "dnd" ? preferences.dnd : quickToggles[key];
            return `<button class="quick-toggle ${enabled ? "enabled" : ""}" type="button" data-toggle="${key}" aria-pressed="${enabled}">${icon(symbol)}<span>${label}</span></button>`;
        }).join("")}</div>
        <label class="quick-slider">${icon("volume")}<input type="range" min="0" max="100" value="${preferences.volume}" data-slider="volume" aria-label="Simulated volume"><output>${preferences.volume}%</output></label>
        <label class="quick-slider">${icon("sun")}<input type="range" min="45" max="100" value="${preferences.brightness}" data-slider="brightness" aria-label="Desktop brightness"><output>${preferences.brightness}%</output></label>
        <p class="quick-foot">These controls are simulated in this browser. They do not change your device's Wi-Fi, sound, or display settings.</p>`;
}

function renderNotifications() {
    $("#notificationPanel").innerHTML = `
        <div class="panel-heading"><h2>Notifications</h2><button class="subtle-button" type="button" data-clear-notifications>Clear all</button></div>
        ${preferences.dnd ? `<p class="app-muted">Do Not Disturb is on. Notifications are still saved in history.</p>` : ""}
        ${toastHistory.length ? toastHistory.slice(0, 20).map(item => `<article class="notification-card"><strong>${escapeHTML(item.title)} · ${new Date(item.createdAt).toLocaleString()}</strong><p>${escapeHTML(item.message)}</p></article>`).join("") : `<div class="recycle-empty">${icon("bell", 28)}<p>You're all caught up.</p></div>`}
        <p class="app-muted">Notification history is stored in this browser.</p>`;
    $("#notificationDot").hidden = !toastHistory.length || preferences.dnd;
}

function calendarMarkup(date, selected = null, prefix = "calendar") {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    const selectedKey = selected ? selected.toDateString() : "";
    let cells = ["S", "M", "T", "W", "T", "F", "S"].map(day => `<span class="weekday">${day}</span>`).join("");
    for (let blank = 0; blank < firstDay; blank += 1) cells += "<span></span>";
    for (let day = 1; day <= days; day += 1) {
        const dateCell = new Date(year, month, day);
        const classes = [
            dateCell.toDateString() === today.toDateString() ? "today" : "",
            dateCell.toDateString() === selectedKey && selectedKey !== today.toDateString() ? "selected" : ""
        ].filter(Boolean).join(" ");
        cells += `<button type="button" class="${classes}" data-calendar-day="${dateCell.getTime()}" data-calendar-target="${prefix}">${day}</button>`;
    }
    return `<div class="calendar-month"><button type="button" data-calendar-step="-1" data-calendar-target="${prefix}" aria-label="Previous month">${icon("back", 16)}</button><span>${date.toLocaleDateString(undefined, { month: "long", year: "numeric" })}</span><button type="button" data-calendar-step="1" data-calendar-target="${prefix}" aria-label="Next month">${icon("chevron", 16)}</button></div><div class="calendar-grid">${cells}</div>`;
}

function renderCalendarPanel() {
    const now = new Date();
    $("#calendarPanel").innerHTML = `<h2>${now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</h2>${calendarMarkup(calendarDate, activeCalendarDate, "panel")}<p class="app-muted" style="margin:12px 0 0">Calendar dates are displayed locally; no events are synced.</p>`;
}

function dateKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function isValidDateKey(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function isValidTime(value) {
    if (value === "") return true;
    if (!/^\d{2}:\d{2}$/.test(value)) return false;
    const [hour, minute] = value.split(":").map(Number);
    return hour < 24 && minute < 60;
}

function renderClock() {
    const now = new Date();
    $("#taskbarTime").textContent = now.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
    $("#taskbarDate").textContent = now.toLocaleDateString(undefined, { month: "numeric", day: "numeric", year: "numeric" });
}

function windowForApp(id) {
    return $(`.app-window[data-app="${id}"]`);
}

function openApp(id) {
    const app = appById[id];
    if (!app) return;
    closePanels();
    const existing = windowForApp(id);
    if (existing) {
        existing.classList.remove("minimized");
        focusWindow(existing);
        if (existing.classList.contains("maximized")) existing.classList.add("maximized");
        return;
    }
    const windowElement = document.createElement("section");
    windowElement.className = "app-window";
    windowElement.dataset.app = app.id;
    windowElement.setAttribute("aria-label", app.title);
    const offset = (windowsHost.children.length % 6) * 28;
    const availableWidth = Math.max(300, window.innerWidth - 24);
    const availableHeight = Math.max(230, window.innerHeight - 80);
    const width = Math.min(app.width, availableWidth);
    const height = Math.min(app.height, availableHeight);
    windowElement.style.width = `${width}px`;
    windowElement.style.height = `${height}px`;
    windowElement.style.left = `${Math.max(8, (window.innerWidth - width) / 2 + offset - 70)}px`;
    windowElement.style.top = `${Math.max(8, (availableHeight - height) / 2 + offset)}px`;
    windowElement.innerHTML = `
        <header class="window-titlebar">
            <div class="window-title">${appIcon(app, 15)}<span>${app.title}</span></div>
            <div class="window-controls">
                <button type="button" data-window-action="minimize" aria-label="Minimize" title="Minimize">${icon("minus", 14)}</button>
                <button type="button" data-window-action="maximize" aria-label="Maximize" title="Maximize">${icon("maximize", 13)}</button>
                <button class="close-button" type="button" data-window-action="close" aria-label="Close" title="Close">${icon("close", 13)}</button>
            </div>
        </header>
        <div class="window-content">${renderApp(id)}</div>
        <div class="resize-grip" aria-label="Resize window"></div>`;
    windowsHost.append(windowElement);
    focusWindow(windowElement);
    bindWindow(windowElement);
    renderRunningApps();
    updateTaskManager();
    if (id === "paint") setupPaint(windowElement);
    if (preferences.soundStartup && windowsHost.children.length === 1) playSound("startup");
    notify(`${app.title} opened.`, "info", "App opened", null, false);
    playSound("open");
}

function minimizeWindow(element) {
    element.classList.add("minimized");
    if (activeWindow === element) {
        activeWindow = null;
        focusTopWindow();
    }
    renderRunningApps();
    updateTaskManager();
}

function focusWindow(element) {
    if (!element) return;
    $$(".app-window", windowsHost).forEach(win => win.classList.toggle("active", win === element));
    activeWindow = element;
    element.style.zIndex = String(++zIndex);
    renderRunningApps();
}

function focusTopWindow() {
    const candidates = $$(".app-window:not(.minimized)", windowsHost);
    candidates.sort((a, b) => Number(a.style.zIndex) - Number(b.style.zIndex));
    if (candidates.length) focusWindow(candidates[candidates.length - 1]);
}

function renderRunningApps() {
    runningApps.innerHTML = apps.filter(app => windowForApp(app.id)).map(app => {
        const win = windowForApp(app.id);
        const active = win === activeWindow && !win.classList.contains("minimized");
        const open = !win.classList.contains("minimized");
        return `<button class="taskbar-button ${active ? "active" : ""} ${open ? "open" : ""}" type="button" data-task-app="${app.id}" aria-label="${app.title}" title="${app.title}">${appIcon(app, 18)}</button>`;
    }).join("");
}

function bindWindow(element) {
    element.addEventListener("pointerdown", () => focusWindow(element));
    const titlebar = $(".window-titlebar", element);
    titlebar.addEventListener("dblclick", event => {
        if (!event.target.closest(".window-controls")) toggleMaximize(element);
    });
    titlebar.addEventListener("pointerdown", event => {
        if (event.target.closest(".window-controls") || element.classList.contains("maximized")) return;
        event.preventDefault();
        if (element.classList.contains("snap-left") || element.classList.contains("snap-right")) {
            element.style.left = `${element.offsetLeft}px`;
            element.style.top = `${element.offsetTop}px`;
            element.style.width = `${element.offsetWidth}px`;
            element.style.height = `${element.offsetHeight}px`;
            element.classList.remove("snap-left", "snap-right");
        }
        const startX = event.clientX;
        const startY = event.clientY;
        const startLeft = element.offsetLeft;
        const startTop = element.offsetTop;
        titlebar.setPointerCapture(event.pointerId);
        const move = moveEvent => {
            const maxLeft = Math.max(0, window.innerWidth - element.offsetWidth);
            const maxTop = Math.max(0, window.innerHeight - element.offsetHeight - 58);
            element.style.left = `${Math.max(0, Math.min(maxLeft, startLeft + moveEvent.clientX - startX))}px`;
            element.style.top = `${Math.max(0, Math.min(maxTop, startTop + moveEvent.clientY - startY))}px`;
        };
        const finish = finishEvent => {
            titlebar.removeEventListener("pointermove", move);
            titlebar.removeEventListener("pointerup", finish);
            titlebar.removeEventListener("pointercancel", finish);
            if (finishEvent.type === "pointerup") snapWindow(element, finishEvent.clientX, finishEvent.clientY);
        };
        titlebar.addEventListener("pointermove", move);
        titlebar.addEventListener("pointerup", finish);
        titlebar.addEventListener("pointercancel", finish);
    });
    $(".resize-grip", element).addEventListener("pointerdown", event => {
        event.preventDefault();
        event.stopPropagation();
        const startX = event.clientX;
        const startY = event.clientY;
        const startWidth = element.offsetWidth;
        const startHeight = element.offsetHeight;
        const grip = event.currentTarget;
        grip.setPointerCapture(event.pointerId);
        const move = moveEvent => {
            element.style.width = `${Math.max(300, Math.min(window.innerWidth - element.offsetLeft, startWidth + moveEvent.clientX - startX))}px`;
            element.style.height = `${Math.max(230, Math.min(window.innerHeight - element.offsetTop - 58, startHeight + moveEvent.clientY - startY))}px`;
        };
        const finish = () => {
            grip.removeEventListener("pointermove", move);
            grip.removeEventListener("pointerup", finish);
            grip.removeEventListener("pointercancel", finish);
        };
        grip.addEventListener("pointermove", move);
        grip.addEventListener("pointerup", finish);
        grip.addEventListener("pointercancel", finish);
    });
    bindApp(element);
}

function toggleMaximize(element) {
    const maximizing = !element.classList.contains("maximized");
    if (maximizing) {
        element.dataset.restoreBounds = JSON.stringify({ left: element.style.left, top: element.style.top, width: element.style.width, height: element.style.height });
        element.classList.remove("snap-left", "snap-right");
    }
    element.classList.toggle("maximized", maximizing);
    if (!maximizing && element.dataset.restoreBounds) {
        try {
            const bounds = JSON.parse(element.dataset.restoreBounds);
            Object.assign(element.style, bounds);
        } catch (error) {
            console.warn("Window restore bounds were invalid.", error);
        }
    }
    const button = $('[data-window-action="maximize"]', element);
    button.innerHTML = element.classList.contains("maximized") ? icon("restore", 13) : icon("maximize", 13);
    button.setAttribute("aria-label", element.classList.contains("maximized") ? "Restore" : "Maximize");
}

function snapWindow(element, x, y) {
    if (element.classList.contains("maximized")) return;
    if (y <= 8) {
        toggleMaximize(element);
        return;
    }
    if (x <= 8 || x >= window.innerWidth - 8) {
        element.classList.remove("snap-left", "snap-right");
        element.classList.add(x <= 8 ? "snap-left" : "snap-right");
    } else element.classList.remove("snap-left", "snap-right");
}

function closeWindow(element) {
    if (element.dataset.mediaUrl) URL.revokeObjectURL(element.dataset.mediaUrl);
    if (element.dataset.app === "snake") {
        clearInterval(snakeTimer);
        snakeTimer = null;
        snakeState = null;
    }
    const wasActive = activeWindow === element;
    const appTitle = appById[element.dataset.app]?.title;
    element.remove();
    if (wasActive) {
        activeWindow = null;
        focusTopWindow();
    }
    renderRunningApps();
    updateTaskManager();
    if (appTitle) {
        notify(`${appTitle} closed.`, "info", "App closed", null, false);
        playSound("close");
    }
}

function renderApp(id) {
    if (id === "notepad") return `<div class="app-toolbar"><button type="button" data-note-save>Save</button><button type="button" data-note-clear>New</button><span class="app-muted">Saved on this device</span></div><textarea class="notepad-editor" aria-label="Notepad document" spellcheck="false"></textarea><div class="notepad-status"><span>Plain text</span><span data-note-count>0 characters</span></div>`;
    if (id === "calculator") return `<div class="calc"><div class="calc-display"><span class="calc-expression" data-calc-expression></span><span class="calc-value" data-calc-value>0</span></div><div class="calc-keys">${["C", "⌫", "%", "÷", "7", "8", "9", "×", "4", "5", "6", "−", "1", "2", "3", "+", "±", "0", ".", "="].map(key => `<button type="button" class="${["÷", "×", "−", "+", "="].includes(key) ? "operator" : ""}" data-calc="${key}">${key}</button>`).join("")}</div></div>`;
    if (id === "explorer") return `<div class="app-toolbar"><button type="button" data-explorer-create>${icon("plus", 15)} New text file</button><span class="app-muted">Simulated files · stored in this browser</span></div><div class="explorer-layout"><aside class="explorer-sidebar">${["Home", "Documents", "Pictures", "Downloads"].map(folder => `<button type="button" data-folder="${folder}">${icon(folder === "Home" ? "monitor" : "folder", 16)}${folder}</button>`).join("")}</aside><div class="explorer-files" data-explorer-files></div></div>`;
    if (id === "settings") return `<div class="settings-layout"><nav class="settings-nav">${["Personalization", "Appearance", "Sound", "Notifications", "System", "Accessibility", "About Developer"].map((tab, index) => `<button class="${index === 0 ? "current" : ""}" type="button" data-settings-tab="${tab}">${icon(["paint", "monitor", "volume", "bell", "settings", "monitor", "file"][index], 16)}${tab}</button>`).join("")}</nav><section class="settings-content" data-settings-content></section></div>`;
    if (id === "calendar") return `<div class="calendar-app"><div class="calendar-app-header"><div><h2>Calendar</h2><p class="app-muted">Events are saved on this device.</p></div><button class="app-button" type="button" data-event-new>${icon("plus", 15)} Add event</button></div><div class="calendar-event-layout"><div data-calendar-app></div><section class="calendar-events" data-calendar-events></section></div></div>`;
    if (id === "browser") return `<div class="browser-shell"></div>`;
    if (id === "paint") return `<div class="paint-wrap"><div class="paint-toolbar"><label>Color <input type="color" value="#20232a" aria-label="Brush color"></label><label>Size <input type="range" min="1" max="32" value="5" aria-label="Brush size"></label><button class="app-button" type="button" data-paint-clear>Clear canvas</button></div><div class="paint-canvas-wrap"><canvas class="paint-canvas" aria-label="Drawing canvas"></canvas></div></div>`;
    if (id === "taskmanager") return `<div class="app-main"><h2 style="margin:0 0 5px;font-size:19px">System Monitor</h2><p class="app-muted">Live browser metrics where supported; simulated process estimates are labeled.</p><div class="monitor-cards" data-monitor-metrics></div><h3>Open apps</h3><table class="task-table"><thead><tr><th>Name</th><th>Status</th><th>CPU estimate</th><th>Memory estimate</th></tr></thead><tbody data-task-processes></tbody></table><p class="app-muted">Per-app CPU and memory figures are illustrative, not device telemetry.</p></div>`;
    if (id === "recycle") return `<div class="app-toolbar"><button type="button" data-empty-recycle>${icon("trash", 15)} Empty Recycle Bin</button><span class="app-muted">Items deleted in this simulation</span></div><div class="app-main" data-recycle-items></div>`;
    if (id === "media") return `<div class="media-player"><div class="media-empty" data-media-empty>${icon("music", 42)}<h2>Play local media</h2><p>Select an audio or video file. Media stays in this browser session.</p><label class="app-button">${icon("plus", 15)} Choose media<input type="file" data-media-file accept="audio/*,video/*" hidden></label></div><div class="media-stage" data-media-stage hidden><video data-media-element playsinline></video></div><div class="media-controls"><div class="media-file-name" data-media-name>No media selected</div><div class="media-control-row"><button type="button" data-media-play aria-label="Play or pause">${icon("play", 18)}</button><button type="button" data-media-mute aria-label="Mute">${icon("volume", 18)}</button><input type="range" min="0" max="1" step=".01" value=".8" data-media-volume aria-label="Volume"><span data-media-time>0:00 / 0:00</span><button type="button" data-media-fullscreen aria-label="Fullscreen">${icon("maximize", 16)}</button></div><input class="media-seek" type="range" min="0" max="1000" value="0" data-media-seek aria-label="Playback position"></div></div>`;
    if (id === "notes") return `<div class="notes-app"><aside class="notes-sidebar"><div class="notes-heading"><strong>Notes</strong><button class="app-button" type="button" data-note-new aria-label="New note">${icon("plus", 15)}</button></div><label class="notes-search">${icon("search", 15)}<input type="search" data-note-search placeholder="Search notes"></label><div class="notes-list" data-notes-list></div></aside><section class="notes-editor"><input class="notes-title" data-notes-title placeholder="Untitled note" aria-label="Note title"><textarea data-notes-content placeholder="Start typing..."></textarea><div class="notes-status" data-notes-status>Saved locally</div><button class="notes-delete" type="button" data-note-delete>${icon("trash", 15)} Delete note</button></section></div>`;
    if (id === "weather") return `<div class="weather-app"><h2>Weather</h2><p class="app-muted">Live forecast from Open-Meteo. Nothing is shown until a location is requested.</p><form class="weather-form" data-weather-form><input type="search" data-weather-location value="${escapeHTML(preferences.weatherLocation)}" placeholder="City, e.g. London" aria-label="Location"><button class="app-button" type="submit">Get forecast</button></form><div class="weather-result" data-weather-result><div class="recycle-empty">${icon("cloud", 32)}<p>Enter a location to request a live forecast.</p></div></div></div>`;
    if (id === "snake") return `<div class="game-app snake-game"><div class="game-heading"><div><h2>Snake</h2><p class="app-muted">Use the arrow keys or direction pad to eat food.</p></div><strong>Score: <span data-snake-score>0</span></strong></div><div class="snake-board" data-snake-board tabindex="0" role="application" aria-label="Snake game board"></div><div class="game-controls"><button class="app-button" type="button" data-snake-start>Start</button><button class="app-button" type="button" data-snake-pause>Pause</button><button class="app-button" type="button" data-snake-restart>Restart</button><span data-snake-status>Press Start to play</span></div><div class="snake-dpad" aria-label="Snake direction controls"><button type="button" data-snake-dir="ArrowUp" aria-label="Up">${icon("arrow", 18)}</button><button type="button" data-snake-dir="ArrowLeft" aria-label="Left">${icon("arrow", 18)}</button><button type="button" data-snake-dir="ArrowDown" aria-label="Down">${icon("arrow", 18)}</button><button type="button" data-snake-dir="ArrowRight" aria-label="Right">${icon("arrow", 18)}</button></div></div>`;
    if (id === "tictactoe") return `<div class="game-app tic-game"><div class="game-heading"><div><h2>Tic-Tac-Toe</h2><p class="app-muted" data-tic-status>Player X's turn</p></div><div class="tic-scores">X <b data-tic-x>0</b> · O <b data-tic-o>0</b></div></div><div class="tic-board">${Array.from({ length: 9 }, (_, i) => `<button type="button" data-tic-cell="${i}" aria-label="Cell ${i + 1}"></button>`).join("")}</div><button class="app-button" type="button" data-tic-restart>New game</button></div>`;
    return `<div class="app-main"><p class="app-muted">This application is not available.</p></div>`;
}

function bindApp(element) {
    const id = element.dataset.app;
    if (id === "notepad") {
        const editor = $(".notepad-editor", element);
        editor.value = storage.get("win11-notepad", "");
        const updateCount = () => { $("[data-note-count]", element).textContent = `${editor.value.length} characters`; };
        editor.addEventListener("input", updateCount);
        updateCount();
    }
    if (id === "explorer") renderExplorer(element, "Home");
    if (id === "settings") renderSettings(element, "Personalization");
    if (id === "calendar") renderCalendarApp(element);
    if (id === "taskmanager") renderTaskManager(element);
    if (id === "recycle") renderRecycleBin(element);
    if (id === "browser") {
        if (!browserTabs.length) newBrowserTab();
        else renderBrowser(element);
    }
    if (id === "media") bindMedia(element);
    if (id === "notes") renderNotes(element);
    if (id === "weather") bindWeather(element);
    if (id === "snake") setupSnake(element);
    if (id === "tictactoe") setupTicTacToe(element);
}

function bindMedia(element) {
    const input = $("[data-media-file]", element);
    const media = $("[data-media-element]", element);
    media.volume = Number($("[data-media-volume]", element).value);
    input.addEventListener("change", () => {
        const file = input.files?.[0];
        if (!file) return;
        if (element.dataset.mediaUrl) URL.revokeObjectURL(element.dataset.mediaUrl);
        const url = URL.createObjectURL(file);
        element.dataset.mediaUrl = url;
        media.src = url;
        media.load();
        $("[data-media-name]", element).textContent = file.name;
        $("[data-media-stage]", element).hidden = !file.type.startsWith("video/");
        $("[data-media-empty]", element).hidden = false;
        $("[data-media-empty] h2", element).textContent = file.type.startsWith("audio/") ? "Audio ready" : "Video ready";
        $("[data-media-empty] p", element).textContent = file.name;
        notify(`${file.name} is ready to play.`, "success", "Media selected");
        media.play().catch(error => notify(`Playback did not start: ${error.message}. Use Play to try again.`, "warning", "Playback paused"));
    });
    const updateTime = () => {
        const format = seconds => Number.isFinite(seconds) ? `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}` : "0:00";
        $("[data-media-time]", element).textContent = `${format(media.currentTime)} / ${format(media.duration)}`;
        if (media.duration) $("[data-media-seek]", element).value = String(Math.round(media.currentTime / media.duration * 1000));
    };
    media.addEventListener("timeupdate", updateTime);
    media.addEventListener("loadedmetadata", updateTime);
    media.addEventListener("play", () => { $("[data-media-play]", element).innerHTML = icon("pause", 18); });
    media.addEventListener("pause", () => { $("[data-media-play]", element).innerHTML = icon("play", 18); });
    media.addEventListener("error", () => notify("This local media format could not be played by the browser.", "error", "Playback error"));
}

function renderNotes(element, selectedId = null, search = noteSearchInput) {
    const notes = getNotes().sort((a, b) => b.updatedAt - a.updatedAt);
    noteSearchInput = search;
    const match = notes.filter(note => `${note.title} ${note.content}`.toLowerCase().includes(search.toLowerCase()));
    const selected = notes.find(note => note.id === selectedId) || match.find(note => note.id === element.dataset.selectedNote) || match[0] || null;
    element.dataset.selectedNote = selected?.id || "";
    $("[data-note-search]", element).value = search;
    $("[data-notes-list]", element).innerHTML = match.map(note => `<button class="note-item ${note.id === selected?.id ? "current" : ""}" type="button" data-note-select="${escapeHTML(note.id)}"><strong>${escapeHTML(note.title || "Untitled note")}</strong><span>${escapeHTML(note.content.slice(0, 72) || "No additional text")}</span><small>${new Date(note.updatedAt).toLocaleDateString()}</small></button>`).join("") || `<div class="notes-empty">No notes found. Create a note to get started.</div>`;
    $("[data-notes-title]", element).value = selected?.title || "";
    $("[data-notes-content]", element).value = selected?.content || "";
    const disabled = !selected;
    $("[data-notes-title]", element).disabled = disabled;
    $("[data-notes-content]", element).disabled = disabled;
    $("[data-note-delete]", element).disabled = disabled;
    $("[data-notes-status]", element).textContent = selected ? "Saved locally" : "Create a note to begin";
}

function saveCurrentNote(element, refresh = true) {
    const id = element.dataset.selectedNote;
    if (!id) return;
    const notes = getNotes();
    const note = notes.find(item => item.id === id);
    if (!note) return;
    note.title = $("[data-notes-title]", element).value.trim() || "Untitled note";
    note.content = $("[data-notes-content]", element).value;
    note.updatedAt = Date.now();
    saveNotes(notes);
    $("[data-notes-status]", element).textContent = "Saved";
    if (refresh) renderNotes(element, id);
    else {
        const row = $$("[data-note-select]", element).find(button => button.dataset.noteSelect === id);
        if (row) {
            $("strong", row).textContent = note.title;
            $("span", row).textContent = note.content.slice(0, 72) || "No additional text";
            $("small", row).textContent = new Date(note.updatedAt).toLocaleDateString();
        }
    }
}

function renderCalendarEvents(element) {
    const selectedDateKey = dateKey(activeCalendarDate);
    const events = getCalendarEvents().filter(item => item.date === selectedDateKey).sort((a, b) => String(a.time || "").localeCompare(String(b.time || "")));
    $("[data-calendar-events]", element).innerHTML = `<h3>${activeCalendarDate.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</h3>${events.map(event => `<article class="calendar-event"><div><strong>${escapeHTML(event.title)}</strong><small>${escapeHTML(event.time || "All day")}</small></div><div><button type="button" data-event-edit="${escapeHTML(event.id)}" aria-label="Edit event">${icon("file", 14)}</button><button type="button" data-event-delete="${escapeHTML(event.id)}" aria-label="Delete event">${icon("trash", 14)}</button></div></article>`).join("") || `<p class="app-muted">No events for this day.</p>`}`;
}

function setupSnake(element) {
    const board = $("[data-snake-board]", element);
    const size = 18;
    snakeState = { snake: [{ x: 8, y: 9 }, { x: 7, y: 9 }, { x: 6, y: 9 }], direction: { x: 1, y: 0 }, nextDirection: { x: 1, y: 0 }, food: { x: 12, y: 9 }, score: 0, running: false };
    const draw = () => {
        if (!board.isConnected || !snakeState) return;
        board.innerHTML = Array.from({ length: size * size }, (_, i) => {
            const x = i % size, y = Math.floor(i / size);
            const head = snakeState.snake[0];
            const body = snakeState.snake.some(part => part.x === x && part.y === y);
            const food = snakeState.food.x === x && snakeState.food.y === y;
            return `<span class="snake-cell ${head.x === x && head.y === y ? "snake-head" : body ? "snake-body" : food ? "snake-food" : ""}"></span>`;
        }).join("");
        $("[data-snake-score]", element).textContent = snakeState.score;
    };
    const finish = () => {
        snakeState.running = false;
        clearInterval(snakeTimer);
        snakeTimer = null;
        $("[data-snake-status]", element).textContent = `Game over · ${snakeState.score} points`;
        notify(`Snake game over. Final score: ${snakeState.score}.`, "info", "Game over");
    };
    const tick = () => {
        snakeState.direction = snakeState.nextDirection;
        const head = { x: snakeState.snake[0].x + snakeState.direction.x, y: snakeState.snake[0].y + snakeState.direction.y };
        const ate = head.x === snakeState.food.x && head.y === snakeState.food.y;
        const collisionBody = ate ? snakeState.snake : snakeState.snake.slice(0, -1);
        if (head.x < 0 || head.x >= size || head.y < 0 || head.y >= size || collisionBody.some(part => part.x === head.x && part.y === head.y)) return finish();
        snakeState.snake.unshift(head);
        if (ate) {
            snakeState.score += 1;
            if (snakeState.snake.length === size * size) {
                snakeState.running = false;
                clearInterval(snakeTimer);
                snakeTimer = null;
                draw();
                $("[data-snake-status]", element).textContent = "Board cleared!";
                notify(`You filled the Snake board with ${snakeState.score} points.`, "success", "You win!");
                return;
            }
            do { snakeState.food = { x: Math.floor(Math.random() * size), y: Math.floor(Math.random() * size) }; }
            while (snakeState.snake.some(part => part.x === snakeState.food.x && part.y === snakeState.food.y));
            clearInterval(snakeTimer);
            snakeTimer = setInterval(tick, Math.max(65, 180 - snakeState.score * 7));
        } else snakeState.snake.pop();
        draw();
    };
    const start = () => {
        if (snakeState.running) return;
        snakeState.running = true;
        $("[data-snake-status]", element).textContent = "Playing";
        snakeTimer = setInterval(tick, Math.max(65, 180 - snakeState.score * 7));
        board.focus();
    };
    const reset = () => {
        clearInterval(snakeTimer);
        snakeTimer = null;
        snakeState = { snake: [{ x: 8, y: 9 }, { x: 7, y: 9 }, { x: 6, y: 9 }], direction: { x: 1, y: 0 }, nextDirection: { x: 1, y: 0 }, food: { x: 12, y: 9 }, score: 0, running: false };
        $("[data-snake-status]", element).textContent = "Press Start to play";
        draw();
    };
    board.addEventListener("keydown", event => {
        const directions = { ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 }, ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 } };
        const direction = directions[event.key];
        if (direction) {
            event.preventDefault();
            if (direction.x !== -snakeState.direction.x || direction.y !== -snakeState.direction.y) snakeState.nextDirection = direction;
        }
    });
    $$("[data-snake-dir]", element).forEach(button => button.addEventListener("click", () => {
        const directions = { ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 }, ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 } };
        const direction = directions[button.dataset.snakeDir];
        if (direction && (direction.x !== -snakeState.direction.x || direction.y !== -snakeState.direction.y)) snakeState.nextDirection = direction;
        if (!snakeState.running) start();
    }));
    $("[data-snake-start]", element).addEventListener("click", start);
    $("[data-snake-pause]", element).addEventListener("click", () => {
        if (!snakeState.running) return;
        clearInterval(snakeTimer);
        snakeTimer = null;
        snakeState.running = false;
        $("[data-snake-status]", element).textContent = "Paused";
    });
    $("[data-snake-restart]", element).addEventListener("click", reset);
    draw();
}

function setupTicTacToe(element) {
    const stored = readJSON("win11-tictactoe-score", { X: 0, O: 0 });
    ticState = { board: Array(9).fill(""), turn: "X", scores: { X: Number(stored.X) || 0, O: Number(stored.O) || 0 }, ended: false };
    const render = () => {
        $$("[data-tic-cell]", element).forEach((cell, index) => {
            cell.textContent = ticState.board[index];
            cell.disabled = ticState.ended || Boolean(ticState.board[index]);
        });
        $("[data-tic-status]", element).textContent = ticState.ended ? $("[data-tic-status]", element).textContent : `Player ${ticState.turn}'s turn`;
        $("[data-tic-x]", element).textContent = ticState.scores.X;
        $("[data-tic-o]", element).textContent = ticState.scores.O;
    };
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    element.addEventListener("click", event => {
        const cell = event.target.closest("[data-tic-cell]");
        if (!cell || ticState.ended) return;
        const index = Number(cell.dataset.ticCell);
        if (ticState.board[index]) return;
        ticState.board[index] = ticState.turn;
        const winner = lines.some(line => line.every(i => ticState.board[i] === ticState.turn));
        if (winner) {
            ticState.ended = true;
            ticState.scores[ticState.turn] += 1;
            storage.set("win11-tictactoe-score", JSON.stringify(ticState.scores));
            $("[data-tic-status]", element).textContent = `Player ${ticState.turn} wins!`;
            notify(`Player ${ticState.turn} won Tic-Tac-Toe.`, "success", "Game complete");
        } else if (ticState.board.every(Boolean)) {
            ticState.ended = true;
            $("[data-tic-status]", element).textContent = "It's a draw!";
            notify("Tic-Tac-Toe ended in a draw.", "info", "Game complete");
        } else ticState.turn = ticState.turn === "X" ? "O" : "X";
        render();
    });
    $("[data-tic-restart]", element).addEventListener("click", () => {
        ticState.board = Array(9).fill("");
        ticState.turn = "X";
        ticState.ended = false;
        $("[data-tic-status]", element).textContent = "Player X's turn";
        render();
    });
    render();
}

function bindWeather(element) {
    const form = $("[data-weather-form]", element);
    form.addEventListener("submit", async event => {
        event.preventDefault();
        const location = $("[data-weather-location]", element).value.trim();
        const result = $("[data-weather-result]", element);
        if (!location) {
            result.innerHTML = `<p class="weather-error">Enter a city to request its forecast.</p>`;
            return;
        }
        preferences.weatherLocation = location;
        savePreferences();
        result.innerHTML = `<div class="recycle-empty">${icon("cloud", 28)}<p>Loading live forecast…</p></div>`;
        try {
            const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=1&language=en&format=json`);
            if (!geoResponse.ok) throw new Error(`Location service returned ${geoResponse.status}.`);
            const geo = await geoResponse.json();
            const place = geo.results?.[0];
            if (!place) throw new Error("No matching location was found.");
            const forecastResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(place.latitude)}&longitude=${encodeURIComponent(place.longitude)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`);
            if (!forecastResponse.ok) throw new Error(`Forecast service returned ${forecastResponse.status}.`);
            const data = await forecastResponse.json();
            if (!data.current || !Number.isFinite(data.current.temperature_2m)) throw new Error("The forecast service returned incomplete data.");
            const conditions = ({ 0: "Clear", 1: "Mostly clear", 2: "Partly cloudy", 3: "Overcast", 45: "Fog", 48: "Rime fog", 51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle", 61: "Light rain", 63: "Rain", 65: "Heavy rain", 71: "Light snow", 73: "Snow", 75: "Heavy snow", 80: "Rain showers", 81: "Rain showers", 82: "Heavy showers", 95: "Thunderstorm" })[data.current.weather_code] || "Current conditions";
            result.innerHTML = `<div class="weather-current"><span>${icon("cloud", 34)}</span><div><h3>${escapeHTML(place.name)}${place.country ? `, ${escapeHTML(place.country)}` : ""}</h3><strong>${Math.round(data.current.temperature_2m)}°C</strong><p>${conditions}</p></div></div><div class="settings-card"><div class="setting-row"><span>Feels like</span><strong>${Math.round(data.current.apparent_temperature)}°C</strong></div><div class="setting-row"><span>Humidity</span><strong>${data.current.relative_humidity_2m}%</strong></div><div class="setting-row"><span>Wind</span><strong>${data.current.wind_speed_10m} km/h</strong></div></div><small class="app-muted">Live data · Open-Meteo · ${escapeHTML(data.current.time || "")}</small>`;
        } catch (error) {
            console.error("Could not retrieve live weather.", error);
            result.innerHTML = `<p class="weather-error">Live weather is unavailable: ${escapeHTML(error.message)} Check your connection or try another location.</p>`;
            notify("Weather could not be loaded. Check your connection and location.", "error", "Weather unavailable");
        }
    });
}

function renderExplorer(element, folder) {
    const host = $("[data-explorer-files]", element);
    const files = readArray("win11-files");
    const shown = files.filter(file => file.folder === folder);
    const folders = folder === "Home" ? ["Documents", "Pictures", "Downloads"] : [];
    host.innerHTML = `<div class="explorer-path">This PC › ${escapeHTML(folder)}</div>
        ${folders.map(name => `<div class="file-row"><button class="file-name app-button" type="button" data-folder="${name}">${icon("folder", 18)}${name}</button><span>File folder</span><span></span></div>`).join("")}
        ${shown.map(file => `<div class="file-row"><div class="file-name">${icon(file.type === "folder" ? "folder" : "file", 18)}<span>${escapeHTML(file.name)}</span></div><span>${file.type === "folder" ? "File folder" : "Text document"}</span><span class="file-actions">${file.type === "text" ? `<button type="button" data-open-file="${escapeHTML(file.id)}">Open</button>` : ""}<button type="button" data-delete-file="${escapeHTML(file.id)}" aria-label="Move ${escapeHTML(file.name)} to Recycle Bin">${icon("trash", 15)}</button></span></div>`).join("") || (!folders.length ? `<p class="app-muted">This folder is empty.</p>` : "")}`;
    $$("[data-folder]", element).forEach(button => button.classList.toggle("current", button.dataset.folder === folder));
    host.dataset.currentFolder = folder;
}

function renderSettings(element, tab) {
    $$("[data-settings-tab]", element).forEach(button => button.classList.toggle("current", button.dataset.settingsTab === tab));
    const content = $("[data-settings-content]", element);
    const range = (key, label, min, max, step = 1, unit = "%") => `<label class="setting-row"><span>${label}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${preferences[key]}" data-setting="${key}" aria-label="${label}"><output>${preferences[key]}${unit}</output></label>`;
    const toggle = (key, label) => `<label class="setting-row"><span>${label}</span><input type="checkbox" data-setting="${key}" ${preferences[key] ? "checked" : ""} aria-label="${label}"></label>`;
    if (tab === "Personalization") {
        content.innerHTML = `<h2>Personalization</h2><p class="app-muted">Theme, colors, wallpaper, icons, and taskbar preferences are saved in this browser.</p>
            <div class="settings-card"><div class="setting-row"><span>Theme</span><select data-setting="theme"><option value="system" ${preferences.theme === "system" ? "selected" : ""}>System</option><option value="light" ${preferences.theme === "light" ? "selected" : ""}>Light</option><option value="dark" ${preferences.theme === "dark" ? "selected" : ""}>Dark</option></select></div>
            <div class="setting-row"><span>Accent color</span><input type="color" data-setting="accent" value="${escapeHTML(preferences.accent)}" aria-label="Accent color"></div>
            <div class="setting-row"><span>Taskbar alignment</span><select data-setting="alignment"><option value="center" ${preferences.alignment === "center" ? "selected" : ""}>Center</option><option value="left" ${preferences.alignment === "left" ? "selected" : ""}>Left</option></select></div>
            <div class="setting-row"><span>Taskbar style</span><select data-setting="taskbarStyle"><option value="glass" ${preferences.taskbarStyle === "glass" ? "selected" : ""}>Glass</option><option value="solid" ${preferences.taskbarStyle === "solid" ? "selected" : ""}>Solid</option></select></div>
            <div class="setting-row"><span>Desktop icon size</span><input type="range" min="24" max="56" step="4" data-setting="iconSize" value="${preferences.iconSize}" aria-label="Desktop icon size"></div></div>
            <div class="settings-card"><strong>Desktop wallpaper</strong><p class="app-muted">Choose a gallery image or your own image.</p><div class="wallpaper-options">
                <button class="wallpaper-choice ${preferences.wallpaper === "bg.jpeg" ? "selected" : ""}" type="button" data-wallpaper="bg.jpeg" style="background-image:url('bg.jpeg')" aria-label="Blue bloom wallpaper"></button>
                <button class="wallpaper-choice ${preferences.wallpaper === "bg.jpg" ? "selected" : ""}" type="button" data-wallpaper="bg.jpg" style="background-image:url('bg.jpg')" aria-label="Windows 11 blue wallpaper"></button>
                <button class="wallpaper-choice ${preferences.wallpaper.startsWith("gradient:") ? "selected" : ""}" type="button" data-wallpaper="gradient:#273c75,#6c5ce7" style="background-image:linear-gradient(135deg,#273c75,#6c5ce7)" aria-label="Purple gradient wallpaper"></button>
            </div><label class="app-button wallpaper-upload">${icon("plus", 15)} Choose custom wallpaper<input type="file" accept="image/*" data-wallpaper-file hidden></label>${preferences.customWallpaper ? `<button class="app-button" type="button" data-wallpaper-remove>Remove custom wallpaper</button>` : ""}</div>`;
    } else if (tab === "Appearance") {
        content.innerHTML = `<h2>Appearance</h2><p class="app-muted">Tune glass, spacing, text, cursor, and motion.</p><div class="settings-card">
            ${range("transparency", "Window transparency", 35, 100)}${range("blur", "Glass blur", 0, 48, 1, "px")}${range("radius", "Corner radius", 0, 24, 1, "px")}${range("fontSize", "Font size", 12, 20, 1, "px")}
            <div class="setting-row"><span>Density</span><select data-setting="density"><option value="comfortable" ${preferences.density === "comfortable" ? "selected" : ""}>Comfortable</option><option value="compact" ${preferences.density === "compact" ? "selected" : ""}>Compact</option></select></div>
            <div class="setting-row"><span>Cursor theme</span><select data-setting="cursor"><option value="default" ${preferences.cursor === "default" ? "selected" : ""}>Default</option><option value="large" ${preferences.cursor === "large" ? "selected" : ""}>Large</option></select></div>
            ${range("animationSpeed", "Animation speed", .25, 2, .25, "×")}${toggle("animations", "Animations enabled")}</div>`;
    } else if (tab === "Sound") {
        content.innerHTML = `<h2>Sound</h2><p class="app-muted">Web Audio tones play only after an interaction and follow browser audio policy.</p><div class="settings-card">${range("volume", "Master volume", 0, 100)}
            ${toggle("masterMute", "Mute all sounds")}${toggle("soundUI", "UI sounds")}${toggle("soundNotifications", "Notification sounds")}${toggle("soundStartup", "Startup sound")}</div><button class="app-button" type="button" data-sound-preview>${icon("volume", 16)} Preview sound</button>`;
    } else if (tab === "Notifications") {
        content.innerHTML = `<h2>Notifications</h2><p class="app-muted">Control desktop alerts and review recent notifications.</p><div class="settings-card">${toggle("notificationsEnabled", "Allow notifications")}${toggle("notificationSound", "Play notification sound")}${toggle("dnd", "Do Not Disturb")}</div><div class="settings-card"><strong>Recent notifications (${toastHistory.length})</strong><button class="app-button" type="button" data-clear-notifications>Clear notification history</button></div>`;
    } else if (tab === "System") {
        content.innerHTML = `<h2>System</h2><p class="app-muted">This browser simulation cannot change operating-system settings or access other apps.</p>
            <div class="settings-card"><div class="setting-row"><span>Product</span><span>Windows 11 Web Desktop</span></div><div class="setting-row"><span>Version</span><span>2.0</span></div><div class="setting-row"><span>Theme</span><span>${document.body.dataset.theme}</span></div><div class="setting-row"><span>Open apps</span><span>${$$(".app-window:not(.minimized)").length}</span></div><div class="setting-row"><span>Storage</span><span>Browser local storage</span></div></div>
            <h3>App management</h3><div class="settings-card">${apps.map(app => `<div class="setting-row"><span>${app.title}</span>${windowForApp(app.id) ? `<button class="app-button" type="button" data-close-app="${app.id}">Close</button>` : `<button class="app-button" type="button" data-open-setting-app="${app.id}">Open</button>`}</div>`).join("")}</div>
            <button type="button" class="app-button" data-reset-preferences>Reset appearance and preferences</button> <button type="button" class="app-button danger-button" data-clear-data>Clear all browser desktop data…</button>`;
    } else if (tab === "Accessibility") {
        content.innerHTML = `<h2>Accessibility</h2><p class="app-muted">Accessibility choices are saved in this browser.</p><div class="settings-card">${toggle("reducedMotion", "Reduce motion")}${toggle("highContrast", "High contrast")}${toggle("largerText", "Larger text")}</div><p class="app-muted">Keyboard: Ctrl/⌘+Esc opens Start, Ctrl/⌘+K opens Search, Alt+F4 closes the focused app.</p>`;
    } else {
        content.innerHTML = `<h2>About Developer</h2><p class="app-muted">About this browser desktop and its creator.</p><div class="about-brand"><strong>DEV BY BHEESHAM057</strong><span>Developer: Bheesham Shastri</span><span>Browser-based Windows desktop simulation</span></div>
            <div class="settings-card"><div class="setting-row"><span>Project</span><span>Windows 11 Web Desktop</span></div><div class="setting-row"><span>Platform</span><span>Browser simulation</span></div></div>
            <div class="about-links"><a href="https://github.com/bheesham057" target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://www.facebook.com/bheesham057" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://www.instagram.com/bheesham057" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://www.tiktok.com/@bheesham057" target="_blank" rel="noopener noreferrer">TikTok</a><a href="https://www.youtube.com/@bheesham057" target="_blank" rel="noopener noreferrer">YouTube</a></div>`;
    }
}

function renderCalendarApp(element) {
    const markup = calendarMarkup(calendarDate, activeCalendarDate, "app");
    $("[data-calendar-app]", element).innerHTML = markup.replace(/(<button[^>]*data-calendar-day="(\d+)"[^>]*>)(\d+)(<\/button>)/g, (match, opening, timestamp, day, closing) => {
        const key = dateKey(new Date(Number(timestamp)));
        const hasEvent = getCalendarEvents().some(event => event.date === key);
        return hasEvent ? `${opening}<span>${day}</span><i class="calendar-event-dot"></i>${closing}` : match;
    });
    renderCalendarEvents(element);
}

function renderTaskManager(element) {
    const tbody = $("[data-task-processes]", element);
    if (!tbody) return;
    const open = apps.filter(app => windowForApp(app.id));
    const list = [{ title: "Windows Web Desktop", id: "shell" }, ...open.map(app => ({ title: app.title, id: app.id }))];
    tbody.innerHTML = list.map((item, index) => `<tr><td>${escapeHTML(item.title)}</td><td>Running</td><td>${index === 0 ? "1.2%" : `${((index * 1.7 + 1.1) % 8).toFixed(1)}%`}</td><td>${index === 0 ? "84 MB" : `${48 + index * 23} MB`}</td></tr>`).join("");
    const metrics = $("[data-monitor-metrics]");
    if (!metrics) return;
    const storageEstimate = navigator.storage?.estimate;
    const memory = performance.memory;
    const uptime = Math.floor((Date.now() - startedAt) / 1000);
    metrics.innerHTML = `<article><small>Open apps</small><strong>${open.length}</strong><span>Real page state</span></article><article><small>Uptime</small><strong>${Math.floor(uptime / 60)}m ${uptime % 60}s</strong><span>Since page load</span></article><article><small>Web storage</small><strong data-monitor-storage>${storageEstimate ? "Checking…" : "Unavailable"}</strong><span>${storageEstimate ? "Browser reported usage" : "Storage API unsupported"}</span></article><article><small>JS heap</small><strong>${memory ? `${Math.round(memory.usedJSHeapSize / 1048576)} MB` : "Unavailable"}</strong><span>${memory ? "Browser-reported live value" : "Performance API unsupported"}</span></article>`;
    if (storageEstimate) storageEstimate.call(navigator.storage).then(estimate => {
        if (!metrics.isConnected) return;
        const value = estimate.usage == null ? "Unavailable" : `${(estimate.usage / 1048576).toFixed(1)} MB`;
        $("[data-monitor-storage]", metrics).textContent = value;
    }).catch(error => {
        console.warn("Browser storage usage could not be read.", error);
        if ($("[data-monitor-storage]", metrics)) $("[data-monitor-storage]", metrics).textContent = "Unavailable";
    });
}

function updateTaskManager() {
    const manager = windowForApp("taskmanager");
    if (manager) renderTaskManager(manager);
}

function renderRecycleBin(element) {
    const items = readArray("win11-recycle-bin");
    const host = $("[data-recycle-items]", element);
    host.innerHTML = items.length ? items.map(item => `<div class="file-row"><div class="file-name">${icon("file", 18)}<span>${escapeHTML(item.name)}</span></div><span>${escapeHTML(item.folder)}</span><span class="file-actions"><button type="button" data-restore-item="${escapeHTML(item.id)}">Restore</button><button type="button" data-remove-item="${escapeHTML(item.id)}" aria-label="Permanently delete ${escapeHTML(item.name)}">${icon("trash", 15)}</button></span></div>`).join("") : `<div class="recycle-empty">${icon("recycle", 30)}<p>Recycle Bin is empty</p></div>`;
}

function setupPaint(element) {
    const canvas = $(".paint-canvas", element);
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    ctx.scale(ratio, ratio);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    let drawing = false;
    const point = event => {
        const bounds = canvas.getBoundingClientRect();
        return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    };
    canvas.addEventListener("pointerdown", event => {
        drawing = true;
        canvas.setPointerCapture(event.pointerId);
        const { x, y } = point(event);
        ctx.beginPath();
        ctx.moveTo(x, y);
    });
    canvas.addEventListener("pointermove", event => {
        if (!drawing) return;
        const { x, y } = point(event);
        ctx.strokeStyle = $('input[type="color"]', element).value;
        ctx.lineWidth = Number($('input[type="range"]', element).value);
        ctx.lineTo(x, y);
        ctx.stroke();
    });
    const stop = () => { drawing = false; };
    canvas.addEventListener("pointerup", stop);
    canvas.addEventListener("pointercancel", stop);
}

function bindDesktopIconDrag(button) {
    button.addEventListener("pointerdown", event => {
        if (event.button !== 0) return;
        const saved = readObject("win11-icon-positions");
        const startLeft = saved[button.dataset.launch]?.left ?? button.offsetLeft;
        const startTop = saved[button.dataset.launch]?.top ?? button.offsetTop;
        const startX = event.clientX;
        const startY = event.clientY;
        let moved = false;
        button.setPointerCapture(event.pointerId);
        const move = moveEvent => {
            const dx = moveEvent.clientX - startX;
            const dy = moveEvent.clientY - startY;
            if (Math.abs(dx) + Math.abs(dy) > 5) {
                moved = true;
                button.style.position = "absolute";
                button.style.left = `${Math.max(0, startLeft + dx)}px`;
                button.style.top = `${Math.max(0, startTop + dy)}px`;
            }
        };
        const finish = () => {
            button.removeEventListener("pointermove", move);
            button.removeEventListener("pointerup", finish);
            button.removeEventListener("pointercancel", finish);
            if (moved) {
                saved[button.dataset.launch] = { left: button.offsetLeft, top: button.offsetTop };
                storage.set("win11-icon-positions", JSON.stringify(saved));
                button.dataset.dragged = "true";
                window.setTimeout(() => delete button.dataset.dragged, 250);
            }
        };
        button.addEventListener("pointermove", move);
        button.addEventListener("pointerup", finish);
        button.addEventListener("pointercancel", finish);
    });
    button.addEventListener("click", event => {
        if (button.dataset.dragged === "true") {
            event.preventDefault();
            return;
        }
        $$(".desktop-icon").forEach(item => item.classList.toggle("selected", item === button));
        if (window.matchMedia("(pointer: coarse)").matches) openApp(button.dataset.launch);
    });
    button.addEventListener("dblclick", () => openApp(button.dataset.launch));
    button.addEventListener("keydown", event => {
        if (event.key === "Enter") openApp(button.dataset.launch);
    });
}

function createTextFile() {
    const name = window.prompt("Name your text file", "New document.txt");
    if (name === null) return;
    const cleanName = name.trim().slice(0, 80);
    if (!cleanName) {
        notify("A file name is required.");
        return;
    }
    const files = readArray("win11-files");
    const file = { id: `file-${Date.now()}`, name: cleanName.endsWith(".txt") ? cleanName : `${cleanName}.txt`, folder: "Documents", type: "text", content: "" };
    files.push(file);
    storage.set("win11-files", JSON.stringify(files));
    const explorer = windowForApp("explorer");
    if (explorer) renderExplorer(explorer, "Documents");
    notify(`${file.name} was created in Documents.`);
}

function calculate(key) {
    if (key === "C") {
        calculatorState = { current: "0", previous: null, operator: null, replace: false, expression: "" };
    } else if (key === "⌫") {
        if (!calculatorState.replace) calculatorState.current = calculatorState.current.length > 1 ? calculatorState.current.slice(0, -1) : "0";
    } else if (["+", "−", "×", "÷"].includes(key)) {
        calculatorState.previous = Number(calculatorState.current);
        calculatorState.operator = key;
        calculatorState.expression = `${calculatorState.current} ${key}`;
        calculatorState.replace = true;
    } else if (key === "=") {
        if (calculatorState.operator && calculatorState.previous !== null) {
            const current = Number(calculatorState.current);
            const operations = {
                "+": () => calculatorState.previous + current,
                "−": () => calculatorState.previous - current,
                "×": () => calculatorState.previous * current,
                "÷": () => current === 0 ? NaN : calculatorState.previous / current
            };
            const result = operations[calculatorState.operator]();
            calculatorState.expression = `${calculatorState.previous} ${calculatorState.operator} ${current} =`;
            calculatorState.current = Number.isFinite(result) ? String(Number(result.toPrecision(12))) : "Error";
            if (!Number.isFinite(result)) notify("Cannot divide by zero.");
            calculatorState.previous = null;
            calculatorState.operator = null;
            calculatorState.replace = true;
        }
    } else if (key === "±") {
        calculatorState.current = String(Number(calculatorState.current) * -1);
    } else if (key === "%") {
        calculatorState.current = String(Number(calculatorState.current) / 100);
    } else if (key === ".") {
        if (calculatorState.replace) {
            calculatorState.current = "0.";
            calculatorState.replace = false;
        } else if (!calculatorState.current.includes(".")) calculatorState.current += ".";
    } else if (/^\d$/.test(key)) {
        calculatorState.current = calculatorState.replace || calculatorState.current === "0" || calculatorState.current === "Error"
            ? key : calculatorState.current + key;
        calculatorState.replace = false;
    }
    const calculatorWindow = windowForApp("calculator");
    if (calculatorWindow) {
        $("[data-calc-value]", calculatorWindow).textContent = calculatorState.current;
        $("[data-calc-expression]", calculatorWindow).textContent = calculatorState.expression;
    }
}

function showContextMenu(x, y) {
    const menu = $("#contextMenu");
    menu.innerHTML = `<button type="button" data-context="refresh">${icon("monitor")}Refresh desktop</button><button type="button" data-context="explorer">${icon("folder")}Open File Explorer</button><button type="button" data-context="new-file">${icon("plus")}New text file</button><button type="button" data-context="wallpaper">${icon("paint")}Change wallpaper</button><button type="button" data-context="personalize">${icon("settings")}Personalize</button>`;
    menu.hidden = false;
    const width = 205;
    const height = 214;
    menu.style.left = `${Math.min(x, window.innerWidth - width - 8)}px`;
    menu.style.top = `${Math.min(y, window.innerHeight - height - 70)}px`;
}

$("#desktop").addEventListener("click", event => {
    const panelButton = event.target.closest("[data-panel]");
    if (panelButton) {
        const panel = panelButton.dataset.panel;
        if (panel === "weather") {
            openApp("weather");
            return;
        }
        if (!$(`#${panel}`).hidden) closePanels();
        else openPanel(panel);
        return;
    }
    const launchButton = event.target.closest("[data-launch]");
    if (launchButton && !launchButton.classList.contains("desktop-icon")) {
        openApp(launchButton.dataset.launch);
        return;
    }
    const taskApp = event.target.closest("[data-task-app]");
    if (taskApp) {
        const win = windowForApp(taskApp.dataset.taskApp);
        if (win.classList.contains("minimized")) {
            win.classList.remove("minimized");
            focusWindow(win);
        } else if (win === activeWindow) minimizeWindow(win);
        else focusWindow(win);
        renderRunningApps();
        return;
    }
    const windowAction = event.target.closest("[data-window-action]");
    if (windowAction) {
        const win = windowAction.closest(".app-window");
        if (windowAction.dataset.windowAction === "close") closeWindow(win);
        if (windowAction.dataset.windowAction === "minimize") minimizeWindow(win);
        if (windowAction.dataset.windowAction === "maximize") toggleMaximize(win);
        return;
    }
    const calcKey = event.target.closest("[data-calc]");
    if (calcKey) {
        calculate(calcKey.dataset.calc);
        return;
    }
    const noteSave = event.target.closest("[data-note-save]");
    if (noteSave) {
        const editor = $(".notepad-editor", noteSave.closest(".app-window"));
        const fileId = editor.dataset.fileId;
        if (fileId) {
            const files = readArray("win11-files");
            const file = files.find(item => item.id === fileId);
            if (file) {
                file.content = editor.value;
                storage.set("win11-files", JSON.stringify(files));
                updateExplorer();
            } else {
                delete editor.dataset.fileId;
                storage.set("win11-notepad", editor.value);
            }
        } else {
            storage.set("win11-notepad", editor.value);
        }
        notify("Notepad saved in this browser.");
        return;
    }
    const noteClear = event.target.closest("[data-note-clear]");
    if (noteClear) {
        const editor = $(".notepad-editor", noteClear.closest(".app-window"));
        editor.value = "";
        delete editor.dataset.fileId;
        editor.dispatchEvent(new Event("input"));
        editor.focus();
        return;
    }
    if (event.target.closest("[data-explorer-create]")) {
        createTextFile();
        return;
    }
    const folderButton = event.target.closest("[data-folder]");
    if (folderButton) {
        const win = folderButton.closest(".app-window");
        renderExplorer(win, folderButton.dataset.folder);
        return;
    }
    const openFile = event.target.closest("[data-open-file]");
    if (openFile) {
        const file = readArray("win11-files").find(item => item.id === openFile.dataset.openFile);
        if (!file) return;
        openApp("notepad");
        const editor = $(".notepad-editor", windowForApp("notepad"));
        editor.value = file.content || "";
        editor.dataset.fileId = file.id;
        editor.dispatchEvent(new Event("input"));
        return;
    }
    const deleteFile = event.target.closest("[data-delete-file]");
    if (deleteFile) {
        const files = readArray("win11-files");
        const index = files.findIndex(file => file.id === deleteFile.dataset.deleteFile);
        if (index >= 0) {
            const [file] = files.splice(index, 1);
            const trash = readArray("win11-recycle-bin");
            trash.push({ ...file, deletedAt: Date.now() });
            storage.set("win11-files", JSON.stringify(files));
            storage.set("win11-recycle-bin", JSON.stringify(trash));
            renderExplorer(deleteFile.closest(".app-window"), $(".explorer-files", deleteFile.closest(".app-window")).dataset.currentFolder);
            updateRecycleBin();
        }
        return;
    }
    const settingsTab = event.target.closest("[data-settings-tab]");
    if (settingsTab) {
        renderSettings(settingsTab.closest(".app-window"), settingsTab.dataset.settingsTab);
        return;
    }
    const wallpaperChoice = event.target.closest("[data-wallpaper]");
    if (wallpaperChoice) {
        preferences.wallpaper = wallpaperChoice.dataset.wallpaper;
        preferences.customWallpaper = "";
        applyPreferences();
        savePreferences();
        renderSettings(wallpaperChoice.closest(".app-window"), "Personalization");
        notify("Desktop wallpaper changed.", "success");
        return;
    }
    const resetPreferences = event.target.closest("[data-reset-preferences]");
    if (resetPreferences) {
        preferences = {
            theme: "system", wallpaper: "bg.jpeg", customWallpaper: "", accent: "#2878d0", alignment: "center",
            volume: 65, brightness: 85, iconSize: 32, taskbarStyle: "glass", transparency: 88, blur: 28,
            radius: 9, density: "comfortable", fontSize: 14, cursor: "default", animationSpeed: 1,
            animations: true, reducedMotion: false, highContrast: false, largerText: false, masterMute: false,
            soundUI: true, soundNotifications: true, soundStartup: false, notificationsEnabled: true,
            notificationSound: true, dnd: false, searchEngine: "https://www.google.com/search?q=",
            homepage: "about:newtab", weatherLocation: "", browserZoom: 100, brightness: 85
        };
        applyPreferences();
        savePreferences();
        renderSettings(resetPreferences.closest(".app-window"), "System");
        notify("Appearance and preferences have been reset.", "success");
        return;
    }
    if (event.target.closest("[data-sound-preview]")) {
        playSound("open");
        return;
    }
    const closeManagedApp = event.target.closest("[data-close-app]");
    if (closeManagedApp) {
        const managed = windowForApp(closeManagedApp.dataset.closeApp);
        if (managed) closeWindow(managed);
        renderSettings(closeManagedApp.closest(".app-window"), "System");
        return;
    }
    const openManagedApp = event.target.closest("[data-open-setting-app]");
    if (openManagedApp) {
        const id = openManagedApp.dataset.openSettingApp;
        openApp(id);
        if (id === "settings") renderSettings(windowForApp(id), "System");
        else renderSettings(openManagedApp.closest(".app-window"), "System");
        return;
    }
    if (event.target.closest("[data-clear-data]")) {
        if (!window.confirm("Clear all saved desktop preferences, notes, files, bookmarks, history, events, and notification history? This cannot be undone.")) return;
        try {
            Object.keys(localStorage).filter(key => key.startsWith("win11-")).forEach(key => localStorage.removeItem(key));
            toastHistory = [];
            window.location.reload();
        } catch (error) {
            console.error("Could not clear browser desktop data.", error);
            notify("The browser did not allow saved data to be cleared.", "error");
        }
        return;
    }
    const wallpaperRemove = event.target.closest("[data-wallpaper-remove]");
    if (wallpaperRemove) {
        preferences.customWallpaper = "";
        applyPreferences();
        savePreferences();
        renderSettings(wallpaperRemove.closest(".app-window"), "Personalization");
        notify("Custom wallpaper removed.", "success");
        return;
    }
    const calendarStep = event.target.closest("[data-calendar-step]");
    if (calendarStep) {
        const target = calendarStep.dataset.calendarTarget;
        calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + Number(calendarStep.dataset.calendarStep), 1);
        if (target === "app") renderCalendarApp(calendarStep.closest(".app-window"));
        else renderCalendarPanel();
        return;
    }
    const calendarDay = event.target.closest("[data-calendar-day]");
    if (calendarDay) {
        activeCalendarDate = new Date(Number(calendarDay.dataset.calendarDay));
        if (calendarDay.dataset.calendarTarget === "app") renderCalendarApp(calendarDay.closest(".app-window"));
        else renderCalendarPanel();
        return;
    }
    if (event.target.closest("[data-event-new]")) {
        const title = window.prompt("Event title");
        if (title === null || !title.trim()) return;
        const date = window.prompt("Event date (YYYY-MM-DD)", `${activeCalendarDate.getFullYear()}-${String(activeCalendarDate.getMonth() + 1).padStart(2, "0")}-${String(activeCalendarDate.getDate()).padStart(2, "0")}`);
        if (date === null || !isValidDateKey(date)) {
            notify("Enter a valid event date in YYYY-MM-DD format.", "error", "Invalid date");
            return;
        }
        const time = window.prompt("Time (HH:MM) or leave blank for all day", "") ?? "";
        if (!isValidTime(time)) {
            notify("Enter a valid time in 24-hour HH:MM format.", "error", "Invalid time");
            return;
        }
        const events = getCalendarEvents();
        events.push({ id: `event-${Date.now()}`, title: title.trim().slice(0, 100), date, time });
        saveCalendarEvents(events);
        activeCalendarDate = new Date(`${date}T12:00:00`);
        calendarDate = new Date(activeCalendarDate.getFullYear(), activeCalendarDate.getMonth(), 1);
        renderCalendarApp(event.target.closest(".app-window"));
        notify("Calendar event saved.", "success", "Event added");
        return;
    }
    const editEvent = event.target.closest("[data-event-edit]");
    if (editEvent) {
        const events = getCalendarEvents();
        const item = events.find(entry => entry.id === editEvent.dataset.eventEdit);
        if (!item) return;
        const title = window.prompt("Edit event title", item.title);
        if (title === null) return;
        if (!title.trim()) {
            notify("Event title cannot be empty.", "warning");
            return;
        }
        item.title = title.trim().slice(0, 100);
        const date = window.prompt("Event date (YYYY-MM-DD)", item.date);
        if (date !== null) {
            if (!isValidDateKey(date)) {
                notify("Enter a valid event date in YYYY-MM-DD format.", "error", "Invalid date");
                return;
            }
            item.date = date;
        }
        const time = window.prompt("Time (HH:MM) or blank for all day", item.time || "");
        if (time === null) return;
        if (!isValidTime(time)) {
            notify("Enter a valid time in 24-hour HH:MM format.", "error", "Invalid time");
            return;
        }
        item.time = time;
        saveCalendarEvents(events);
        activeCalendarDate = new Date(`${item.date}T12:00:00`);
        calendarDate = new Date(activeCalendarDate.getFullYear(), activeCalendarDate.getMonth(), 1);
        renderCalendarApp(editEvent.closest(".app-window"));
        notify("Calendar event updated.", "success");
        return;
    }
    const deleteEvent = event.target.closest("[data-event-delete]");
    if (deleteEvent) {
        if (!window.confirm("Delete this calendar event?")) return;
        saveCalendarEvents(getCalendarEvents().filter(item => item.id !== deleteEvent.dataset.eventDelete));
        renderCalendarApp(deleteEvent.closest(".app-window"));
        notify("Calendar event deleted.", "success");
        return;
    }
    const browserTab = event.target.closest("[data-browser-tab]");
    if (browserTab && !event.target.closest("[data-browser-close]")) {
        activeBrowserTab = Number(browserTab.dataset.browserTab);
        renderBrowser(browserTab.closest(".app-window"));
        return;
    }
    const browserClose = event.target.closest("[data-browser-close]");
    if (browserClose) {
        closeBrowserTab(Number(browserClose.dataset.browserClose));
        return;
    }
    const browserNew = event.target.closest("[data-browser-new]");
    if (browserNew) {
        newBrowserTab();
        return;
    }
    if (event.target.closest("[data-browser-back], [data-browser-forward]")) {
        const tab = browserTabs[activeBrowserTab];
        const backward = event.target.closest("[data-browser-back]");
        const next = tab.cursor + (backward ? -1 : 1);
        if (next >= 0 && next < tab.entries.length) {
            tab.cursor = next;
            tab.url = tab.entries[next];
            tab.title = tab.url === "about:newtab" ? "New tab" : tab.url;
            renderBrowser(event.target.closest(".app-window"));
        }
        return;
    }
    if (event.target.closest("[data-browser-reload]")) {
        const frame = $(".browser-frame", event.target.closest(".app-window"));
        if (frame) {
            const progress = $("[data-browser-progress]", event.target.closest(".app-window"));
            progress.hidden = false;
            frame.src = frame.src;
        }
        return;
    }
    if (event.target.closest("[data-browser-stop]")) {
        const frame = $(".browser-frame", event.target.closest(".app-window"));
        if (frame) frame.src = "about:blank";
        $("[data-browser-progress]", event.target.closest(".app-window")).hidden = true;
        return;
    }
    if (event.target.closest("[data-browser-fullscreen]")) {
        const browser = event.target.closest(".app-window");
        if (document.fullscreenElement) {
            if (document.exitFullscreen) Promise.resolve(document.exitFullscreen()).catch(error => notify(`Could not exit fullscreen: ${error.message}`, "warning"));
            else notify("Fullscreen controls are not supported by this browser.", "warning");
        } else if (browser.requestFullscreen) Promise.resolve(browser.requestFullscreen()).catch(error => notify(`Fullscreen is unavailable: ${error.message}`, "warning"));
        else notify("Fullscreen is not supported by this browser.", "warning");
        return;
    }
    if (event.target.closest("[data-browser-home]")) {
        const home = preferences.homepage || "about:newtab";
        if (home === "about:newtab") visitBrowserAddress(event.target.closest(".app-window"), home);
        else visitBrowserAddress(event.target.closest(".app-window"), home);
        return;
    }
    if (event.target.closest("[data-browser-bookmark]")) {
        const tab = browserTabs[activeBrowserTab];
        if (!tab || tab.url === "about:newtab") return notify("Open a page before bookmarking it.", "warning");
        const bookmarks = readArray("win11-browser-bookmarks");
        if (bookmarks.some(item => item && item.url === tab.url)) return notify("This page is already bookmarked.", "info");
        bookmarks.unshift({ url: tab.url, title: tab.title, createdAt: Date.now() });
        storage.set("win11-browser-bookmarks", JSON.stringify(bookmarks));
        notify("Page added to bookmarks.", "success", "Bookmark added");
        return;
    }
    const browserExternal = event.target.closest("[data-browser-external]");
    if (browserExternal) {
        const tab = browserTabs[activeBrowserTab];
        const opened = window.open(tab.url, "_blank");
        if (opened) opened.opener = null;
        if (!opened) notify("Your browser blocked the new tab. Allow pop-ups to open this page.", "warning");
        return;
    }
    const browserCollection = event.target.closest("[data-browser-bookmarks], [data-browser-history], [data-browser-settings]");
    if (browserCollection) {
        const kind = browserCollection.hasAttribute("data-browser-bookmarks") ? "bookmarks" : browserCollection.hasAttribute("data-browser-history") ? "history" : "settings";
        showBrowserCollection(browserCollection.closest(".app-window"), kind);
        return;
    }
    if (event.target.closest("[data-browser-home-view]")) {
        renderBrowser(event.target.closest(".app-window"));
        return;
    }
    const browserEntry = event.target.closest("[data-browser-open-entry], [data-browser-url]");
    if (browserEntry) {
        visitBrowserAddress(browserEntry.closest(".app-window"), browserEntry.dataset.browserOpenEntry || browserEntry.dataset.browserUrl);
        return;
    }
    const removeBookmark = event.target.closest("[data-bookmark-remove]");
    if (removeBookmark) {
        const bookmarks = readArray("win11-browser-bookmarks");
        bookmarks.splice(Number(removeBookmark.dataset.bookmarkRemove), 1);
        storage.set("win11-browser-bookmarks", JSON.stringify(bookmarks));
        showBrowserCollection(removeBookmark.closest(".app-window"), "bookmarks");
        notify("Bookmark removed.", "success");
        return;
    }
    const clearBrowserCollection = event.target.closest("[data-browser-clear]");
    if (clearBrowserCollection) {
        const kind = clearBrowserCollection.dataset.browserClear;
        if (!window.confirm(`Clear all ${kind}?`)) return;
        storage.set(kind === "history" ? "win11-browser-history" : "win11-browser-bookmarks", "[]");
        showBrowserCollection(clearBrowserCollection.closest(".app-window"), kind);
        return;
    }
    const mediaButton = event.target.closest("[data-media-play], [data-media-mute], [data-media-fullscreen]");
    if (mediaButton) {
        const win = mediaButton.closest(".app-window");
        const media = $("[data-media-element]", win);
        if (mediaButton.hasAttribute("data-media-play")) {
            if (media.paused) media.play().catch(error => notify(`Playback failed: ${error.message}`, "error", "Media error"));
            else media.pause();
        } else if (mediaButton.hasAttribute("data-media-mute")) {
            media.muted = !media.muted;
            mediaButton.innerHTML = icon(media.muted ? "volumeOff" : "volume", 18);
        } else {
            const fullscreenTarget = media.videoWidth ? media : $(".media-player", win);
            if (!fullscreenTarget.requestFullscreen) return notify("Fullscreen is not supported by this browser.", "warning");
            Promise.resolve(fullscreenTarget.requestFullscreen()).catch(error => notify(`Fullscreen is unavailable: ${error.message}`, "warning"));
        }
        return;
    }
    if (event.target.closest("[data-note-new]")) {
        const win = event.target.closest(".app-window");
        const notes = getNotes();
        const note = { id: `note-${Date.now()}`, title: "Untitled note", content: "", updatedAt: Date.now() };
        notes.unshift(note);
        saveNotes(notes);
        noteSearchInput = "";
        renderNotes(win, note.id);
        $("[data-notes-title]", win).focus();
        notify("New note created.", "success");
        return;
    }
    const noteSelect = event.target.closest("[data-note-select]");
    if (noteSelect) {
        const win = noteSelect.closest(".app-window");
        saveCurrentNote(win);
        renderNotes(win, noteSelect.dataset.noteSelect);
        return;
    }
    if (event.target.closest("[data-note-delete]")) {
        const win = event.target.closest(".app-window");
        const id = win.dataset.selectedNote;
        if (!id || !window.confirm("Delete this note?")) return;
        saveNotes(getNotes().filter(note => note.id !== id));
        renderNotes(win);
        notify("Note deleted.", "success");
        return;
    }
    const browserGo = event.target.closest("[data-browser-go]");
    if (browserGo) {
        visitBrowserAddress(browserGo.closest(".app-window"), $(".browser-address input", browserGo.closest(".app-window")).value);
        return;
    }
    const browserShortcut = event.target.closest("[data-browser-url]");
    if (browserShortcut) {
        visitBrowserAddress(browserShortcut.closest(".app-window"), browserShortcut.dataset.browserUrl);
        return;
    }
    if (event.target.closest("[data-paint-clear]")) {
        const canvas = $(".paint-canvas", event.target.closest(".app-window"));
        canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
        return;
    }
    const recycleRestore = event.target.closest("[data-restore-item]");
    if (recycleRestore) {
        const items = readArray("win11-recycle-bin");
        const index = items.findIndex(item => item.id === recycleRestore.dataset.restoreItem);
        if (index >= 0) {
            const [item] = items.splice(index, 1);
            const files = readArray("win11-files");
            delete item.deletedAt;
            files.push(item);
            storage.set("win11-files", JSON.stringify(files));
            storage.set("win11-recycle-bin", JSON.stringify(items));
            renderRecycleBin(recycleRestore.closest(".app-window"));
            updateExplorer();
            notify(`${item.name} was restored.`);
        }
        return;
    }
    const removeItem = event.target.closest("[data-remove-item]");
    if (removeItem) {
        if (!window.confirm("Permanently delete this simulated item?")) return;
        const items = readArray("win11-recycle-bin").filter(item => item.id !== removeItem.dataset.removeItem);
        storage.set("win11-recycle-bin", JSON.stringify(items));
        renderRecycleBin(removeItem.closest(".app-window"));
        return;
    }
    if (event.target.closest("[data-empty-recycle]")) {
        const items = readArray("win11-recycle-bin");
        if (!items.length) return notify("Recycle Bin is already empty.");
        if (!window.confirm("Permanently remove all items in this simulated Recycle Bin?")) return;
        storage.set("win11-recycle-bin", "[]");
        renderRecycleBin(event.target.closest(".app-window"));
        updateExplorer();
        return;
    }
    const toggleButton = event.target.closest("[data-toggle]");
    if (toggleButton) {
        const key = toggleButton.dataset.toggle;
        if (key === "muted") preferences.masterMute = !preferences.masterMute;
        else if (key === "dnd") preferences.dnd = !preferences.dnd;
        else quickToggles[key] = !quickToggles[key];
        savePreferences();
        $("#notificationDot").hidden = preferences.dnd || !toastHistory.length;
        renderQuickPanel();
        $("#quickPanel").hidden = false;
        return;
    }
    if (event.target.closest("[data-clear-notifications]")) {
        toastHistory = [];
        storage.set("win11-notifications", "[]");
        $("#notificationDot").hidden = true;
        const settingsWindow = event.target.closest('.app-window[data-app="settings"]');
        if (settingsWindow) renderSettings(settingsWindow, "Notifications");
        else renderNotifications();
        return;
    }
    if (event.target.closest("[data-start-all]")) {
        startFilter = "";
        renderStart();
        $("#startSearch").focus();
        return;
    }
    if (event.target.closest("[data-about]")) {
        openApp("settings");
        renderSettings(windowForApp("settings"), "About Developer");
        return;
    }
    if (event.target.closest("[data-power]")) {
        notify("Power controls are not available to a web page.");
        return;
    }
    const contextAction = event.target.closest("[data-context]");
    if (contextAction) {
        const action = contextAction.dataset.context;
        $("#contextMenu").hidden = true;
        if (action === "refresh") {
            renderDesktopIcons();
            applyPreferences();
            renderRunningApps();
            notify("Desktop refreshed.", "success");
        }
        if (action === "explorer") openApp("explorer");
        if (action === "new-file") createTextFile();
        if (action === "wallpaper") {
            const choices = ["bg.jpeg", "bg.jpg", "gradient:#273c75,#6c5ce7"];
            const index = choices.indexOf(preferences.wallpaper);
            preferences.wallpaper = choices[(index + 1) % choices.length];
            preferences.customWallpaper = "";
            applyPreferences();
            savePreferences();
            notify("Desktop wallpaper changed.", "success");
        }
        if (action === "personalize") {
            openApp("settings");
            renderSettings(windowForApp("settings"), "Personalization");
        }
        return;
    }
    if (!event.target.closest(".flyout, .context-menu, .taskbar, .app-window, .desktop-icon")) {
        closePanels();
        $("#contextMenu").hidden = true;
    }
});

$("#desktop").addEventListener("change", event => {
    if (event.target.matches("[data-wallpaper-file]")) {
        const file = event.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            notify("Choose an image file for your wallpaper.", "error");
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            notify("Custom wallpapers must be 2 MB or smaller to fit browser storage.", "warning");
            return;
        }
        const reader = new FileReader();
        reader.addEventListener("load", () => {
            if (typeof reader.result !== "string") return notify("The wallpaper image could not be read.", "error");
            preferences.customWallpaper = reader.result;
            applyPreferences();
            savePreferences();
            renderSettings(event.target.closest(".app-window"), "Personalization");
            notify("Custom wallpaper applied.", "success");
        });
        reader.addEventListener("error", () => notify("The wallpaper image could not be read.", "error"));
        reader.readAsDataURL(file);
        return;
    }
    if (event.target.matches("[data-browser-engine]")) {
        preferences.searchEngine = event.target.value;
        savePreferences();
        notify("Search engine preference saved.", "success");
        return;
    }
    if (event.target.matches("[data-browser-homepage]")) {
        const value = event.target.value.trim() || "about:newtab";
        if (value !== "about:newtab") {
            try { validHttpUrl(value); } catch (error) {
                notify("Homepage must be about:newtab or a valid HTTP(S) URL.", "error");
                return;
            }
        }
        preferences.homepage = value === "about:newtab" ? value : validHttpUrl(value).href;
        savePreferences();
        notify("Homepage preference saved.", "success");
        return;
    }
    const setting = event.target.dataset.setting;
    if (setting) {
        preferences[setting] = event.target.type === "checkbox" ? event.target.checked
            : event.target.type === "range" || ["volume", "iconSize", "transparency", "blur", "radius", "fontSize", "animationSpeed"].includes(setting) ? Number(event.target.value)
                : event.target.value;
        applyPreferences();
        savePreferences();
        const win = event.target.closest(".app-window");
        const tab = $("[data-settings-tab].current", win)?.dataset.settingsTab;
        if (tab) renderSettings(win, tab);
        notify(`${setting === "theme" ? "Theme" : "Setting"} updated.`, "success");
    }
});

$("#desktop").addEventListener("input", event => {
    const slider = event.target.dataset.slider;
    if (slider) {
        preferences[slider] = Number(event.target.value);
        applyPreferences();
        savePreferences();
        event.target.parentElement.querySelector("output").textContent = `${preferences[slider]}%`;
        return;
    }
    const setting = event.target.dataset.setting;
    if (setting && event.target.type === "range") {
        preferences[setting] = Number(event.target.value);
        applyPreferences();
        savePreferences();
        const output = event.target.parentElement.querySelector("output");
        if (output) output.textContent = `${preferences[setting]}${setting === "blur" || setting === "radius" || setting === "fontSize" ? "px" : setting === "animationSpeed" ? "×" : "%"}`;
        return;
    }
    if (event.target.matches("[data-media-volume]")) {
        const media = $("[data-media-element]", event.target.closest(".app-window"));
        media.volume = Number(event.target.value);
        return;
    }
    if (event.target.matches("[data-media-seek]")) {
        const media = $("[data-media-element]", event.target.closest(".app-window"));
        if (Number.isFinite(media.duration)) media.currentTime = media.duration * Number(event.target.value) / 1000;
        return;
    }
    if (event.target.matches("[data-note-search]")) {
        renderNotes(event.target.closest(".app-window"), null, event.target.value);
        return;
    }
    if (event.target.matches("[data-notes-title], [data-notes-content]")) {
        const win = event.target.closest(".app-window");
        $("[data-notes-status]", win).textContent = "Saving…";
        clearTimeout(win.noteSaveTimer);
        win.noteSaveTimer = setTimeout(() => {
            saveCurrentNote(win, false);
            if (win.dataset.noteToastId !== win.dataset.selectedNote) {
                win.dataset.noteToastId = win.dataset.selectedNote;
                notify("Note saved.", "success", "Note saved");
            }
        }, 350);
        return;
    }
    if (event.target.matches("[data-browser-zoom]")) {
        const value = Number(event.target.value);
        const frame = $(".browser-frame", event.target.closest(".app-window"));
        if (frame) frame.style.zoom = `${value}%`;
        preferences.browserZoom = value;
        savePreferences();
        const output = event.target.parentElement.querySelector("output");
        if (output) output.textContent = `${value}%`;
    }
});

$("#desktop").addEventListener("contextmenu", event => {
    if (event.target.closest(".app-window, .flyout, .taskbar, .context-menu")) return;
    event.preventDefault();
    closePanels();
    showContextMenu(event.clientX, event.clientY);
});

document.addEventListener("click", event => {
    if (!event.target.closest(".context-menu") && !event.target.closest(".desktop")) $("#contextMenu").hidden = true;
});

document.addEventListener("keydown", event => {
    if (event.target.matches(".browser-address input") && event.key === "Enter") {
        event.preventDefault();
        event.target.closest(".app-window").querySelector("[data-browser-go]").click();
    } else if (activeWindow?.dataset.app === "browser" && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "l") {
        event.preventDefault();
        $(".browser-address input", activeWindow)?.focus();
        $(".browser-address input", activeWindow)?.select();
    } else if (activeWindow?.dataset.app === "browser" && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "t") {
        event.preventDefault();
        newBrowserTab();
    } else if (activeWindow?.dataset.app === "browser" && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "w") {
        event.preventDefault();
        closeBrowserTab(activeBrowserTab);
    } else if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === "escape") {
        event.preventDefault();
        openApp("taskmanager");
    } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "escape") {
        event.preventDefault();
        openPanel("startPanel");
    } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" && !event.target.matches("input, textarea, [contenteditable='true']")) {
        event.preventDefault();
        openPanel("searchPanel");
    } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s" && activeWindow?.dataset.app === "notepad") {
        event.preventDefault();
        $("[data-note-save]", activeWindow).click();
    } else if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === "n" && activeWindow?.dataset.app === "explorer" && !event.target.matches("input, textarea, [contenteditable='true']")) {
        event.preventDefault();
        createTextFile();
    } else if (event.key === "Escape") {
        closePanels();
        $("#contextMenu").hidden = true;
    } else if (event.altKey && event.key === "F4" && activeWindow) {
        event.preventDefault();
        closeWindow(activeWindow);
    } else if (activeWindow?.dataset.app === "calculator" && !event.target.matches("input, textarea")) {
        const keyMap = { "*": "×", "/": "÷", "-": "−", Enter: "=", Backspace: "⌫", Escape: "C" };
        const key = keyMap[event.key] || event.key;
        if (/^\d$/.test(key) || [".", "+", "−", "×", "÷", "=", "⌫", "C"].includes(key)) {
            event.preventDefault();
            calculate(key);
        }
    }
});

window.addEventListener("resize", () => {
    $$(".app-window:not(.maximized)", windowsHost).forEach(win => {
        const width = Math.min(win.offsetWidth, window.innerWidth - 12);
        const height = Math.min(win.offsetHeight, window.innerHeight - 70);
        win.style.width = `${Math.max(300, width)}px`;
        win.style.height = `${Math.max(230, height)}px`;
        win.style.left = `${Math.max(0, Math.min(win.offsetLeft, window.innerWidth - width))}px`;
        win.style.top = `${Math.max(0, Math.min(win.offsetTop, window.innerHeight - height - 58))}px`;
    });
});

document.addEventListener("click", event => {
    const control = event.target.closest("button, a");
    if (control && !control.disabled) playSound("click");
}, true);

window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
    if (preferences.theme === "system") applyPreferences();
});

function updateExplorer() {
    const explorer = windowForApp("explorer");
    if (explorer) renderExplorer(explorer, $(".explorer-files", explorer).dataset.currentFolder || "Home");
}

function updateRecycleBin() {
    const recycle = windowForApp("recycle");
    if (recycle) renderRecycleBin(recycle);
}

$$("[data-icon]").forEach(element => { element.innerHTML = icon(element.dataset.icon, 20); });
renderDesktopIcons();
applyPreferences();
renderClock();
window.setInterval(() => {
    renderClock();
    updateTaskManager();
}, 15000);
$("#notificationDot").hidden = !toastHistory.length || preferences.dnd;
