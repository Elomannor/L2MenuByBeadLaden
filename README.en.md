<div align="center">

<img src="assets/icon.png" width="96" height="96" alt="L2MenuByBeadLaden">

# L2MenuByBeadLaden

Fast multi-window launcher for **Lineage 2 Interlude** on Windows.  
Launch up to 20 clients via profiles, DPAPI password encryption, and multi-monitor grid management.

[Download (Releases)](https://github.com/elomannor/L2MenuByBeadLaden/releases) · [Requirements](#requirements) · [Installation](#installation) · [Features](#features)

[Русский](README.md) · [Українська](README.uk.md) · **English**

<br>

<img src="assets/preview.png" alt="L2MenuByBeadLaden" width="840">

</div>

<br>

**L2MenuByBeadLaden** is a lightweight .NET 8 desktop launcher for comfortable multi-boxing in Lineage 2 Interlude. It does not modify client files or process memory: it passes login parameters when starting `l2.exe`, encrypts credentials with Windows protection APIs, and arranges windows using the standard Win32 API. Updates can be checked and installed directly from the app via GitHub Releases.

## Requirements

- **Windows 10 / Windows 11** (64-bit, `win-x64`).
- Installed **Lineage 2 Interlude** client (`system/l2.exe`).
- Administrator privileges when launching the client (if the server requires `runas` / UAC).

## Installation

1. Go to [Releases](https://github.com/elomannor/L2MenuByBeadLaden/releases) and download the latest **`L2MenuByBeadLaden` (v0.2.2)** build.
2. Extract the archive to any convenient folder and run `L2MenuByBeadLaden.exe`.
3. Click **"+ Create launch file"**, select the path to `l2.exe`, add 1 to 20 accounts with the desired launch delay, and save the profile.

You can also check for and download new versions directly from the settings tab inside the launcher.

## Features

- **Launch profiles for up to 20 windows:** flexible login order, delay between windows (0–300 sec), and per-character notes or roles.
- **Secure credential storage:** local encryption via built-in **Windows DPAPI** — passwords are never stored in plain text.
- **Streamer mode:** hide logins and notes in the UI with a single click while streaming or recording.
- **Multi-monitor and vertical screens:** automatic grid layout on landscape and portrait (`1080×1920`) monitors (`1×N`, `2×N`, `3×N`), **Borderless** mode, and expanding a selected window to normal landscape proportions even on a vertical display.
- **Visual window swapping ("Swap windows"):** drag-and-drop cards in the actual on-screen window order with filtering by active launch profiles and no jumping across monitors.
- **Stutter-free party window control:** instant minimize, restore, and close for an entire batch, or restart a single window.
- **Import and export:** import existing account lists from `.bat` and `.txt` files and export them back to `.txt`.
- **Flexible customization:** 3 UI languages (**Русский**, **Українська**, **English**), dark and light themes, and customizable button gradients.
