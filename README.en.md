<a name="top"></a>

<p align="center">
  <a href="README.md">Русский</a> &nbsp;·&nbsp; <a href="README.uk.md">Українська</a> &nbsp;·&nbsp; <strong>English</strong>
</p>

<p align="center">
  <img src="assets/readme/cover.png" alt="L2MenuByBeadLaden · Lineage 2 Interlude" width="100%">
</p>

<p align="center">
  <strong>Launch up to 20 Lineage 2 Interlude clients with one script.</strong><br>
  Choose your accounts, arrange windows in a grid and track your clan’s PvP gains.
</p>

<p align="center">
  <a href="https://github.com/elomannor/L2MenuByBeadLaden/releases/latest"><img src="assets/readme/download-en.svg" alt="Download for Windows · GitHub Releases" height="46"></a>
  &nbsp;
  <a href="https://www.youtube.com/@BeadLadenL2"><img src="assets/readme/youtube.svg" alt="BeadLaden L2 · YouTube" height="46"></a>
</p>

<p align="center">
  <strong>v0.2.7</strong> &nbsp;·&nbsp; Windows 10 / 11 x64 &nbsp;·&nbsp; .NET 8 &nbsp;·&nbsp; <a href="https://github.com/elomannor/L2MenuByBeadLaden/releases">All releases</a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> &nbsp;·&nbsp; <a href="#windows">Window controls</a> &nbsp;·&nbsp; <a href="#pvp">PvP statistics</a> &nbsp;·&nbsp; <a href="#faq">FAQ</a>
</p>

<table>
  <tr>
    <th width="33%" align="center">Launch scripts</th>
    <th width="33%" align="center">Clan rankings</th>
    <th width="33%" align="center">Settings</th>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="assets/readme/launch-en.png"><img src="assets/readme/launch-en.png" width="100%" alt="Launch scripts"></a></td>
    <td width="33%" align="center"><a href="assets/readme/stats-en.png"><img src="assets/readme/stats-en.png" width="100%" alt="Clan rankings"></a></td>
    <td width="33%" align="center"><a href="assets/readme/settings-en.png"><img src="assets/readme/settings-en.png" width="100%" alt="Settings"></a></td>
  </tr>
</table>

<p align="center"><sub>Select a screenshot to enlarge it. All examples use sample data.</sub></p>

<a name="quick-start"></a>

## Quick start

You’ll need **64-bit Windows 10 or 11** and an installed copy of **Lineage 2 Interlude**. L2MenuByBeadLaden includes the .NET 8 runtime.

1. **Download the launcher.** Open the [latest release](https://github.com/elomannor/L2MenuByBeadLaden/releases/latest) and download `L2MenuByBeadLaden.exe` under **Assets**. If the release comes in an archive, extract it first.

2. **Locate the game.** Run the launcher and open **Settings → Game path**. Choose the game folder or select `system\l2.exe`, then click **Save**.

3. **Create a script.** From the **Main menu**, choose **Separate windows** or **Window grid**. Click **+ Create launch file**, give the script a name, add 1–20 accounts and save it.

4. **Launch your party.** Click **Launch** on the script card. To run a subset of accounts, click the arrow next to **Launch**, open **Selective launch**, tick the accounts you want and click **Save**.

> **Upgrading from v0.2.6?** Your profiles and settings carry over on the same PC and Windows account. To look for a newer release, go to **Settings → Check for updates**.

<a name="windows"></a>

## Window controls

| Task | How it works |
| --- | --- |
| Log in | **Auto login** passes your credentials to the game at launch. **Manual login** fills in the fields after a delay and lets you confirm the login yourself. Manual login is available in **Separate windows** mode. |
| Arrange windows | Select **Window grid** to tile the clients. To use another monitor, move the launcher there and click **Rearrange open windows**. Portrait displays and borderless mode are supported. |
| Swap two windows | Open **Swap windows**, filter by script and drag a card to its new position. |
| Pause the queue | Click **Stop**, then **Resume** when ready. **Cancel queue** skips the remaining launches and leaves existing windows open. |
| Manage a party | Use the script card to minimize, restore or close the group, or restart a single client. |

### Two different timers

- **In the script editor**, set the interval between windows to 0–300 seconds. You can also reorder accounts and add a note about each character’s role.
- **Under the arrow next to Launch**, set a countdown before the entire party starts. The status bar shows the time remaining. Click **Cancel** on the script card to stop the countdown.

The same menu lets you enable **Restart after a crash or window exit** and choose actions to run after entering the game. Click **Save** to reuse these settings each time you run the script.

<details>
<summary><strong>Which shortcuts can the launcher send after login?</strong></summary>

- <kbd>Alt</kbd> + <kbd>H</kbd> hides the interface.
- <kbd>Alt</kbd> + <kbd>P</kbd> lowers graphics quality.
- <kbd>Alt</kbd> + <kbd>J</kbd> hides chat.

Shortcuts may vary by game client and server.

</details>

<a name="pvp"></a>

## PvP statistics

1. Open **Settings → Statistics** and enter your server’s website. The default is `https://zmega.com`. The site needs to provide compatible public tables for clan rankings and rosters.
2. Open **Statistics** and click **Refresh statistics**. The default view shows the top 10 clans. Choose a ranking size from 5 to 100 and use **Pinned clans** to include clans you follow.
3. Click a clan name, choose a period and compare individual PvP gains or view the charts. Use **Copy for Telegram** to copy a plain-text report.

**Why is there a dash instead of a gain?** A comparison needs two snapshots with different data. After the first check, wait for the server website to update. You can enable automatic refresh while the launcher is open. Times are shown in Moscow time (MSK).

<details>
<summary><strong>Time ranges, name changes and backups</strong></summary>

- Compare the latest two changes, roughly 24 hours, 7 days, 30 days or a custom date range. The report shows the actual time between snapshots.
- If a player changes their name, select **Link names**. Only confirm a match when both names belong to the same character.
- Under **Files**, import CSV or JSON, export CSV or create a SQLite backup. Keep backups outside the statistics folder.
- Partial cleanup keeps two snapshots per clan. Enabling automatic cleanup immediately removes older history for every server. Leave it off if you need monthly reports.

</details>

<a name="faq"></a>

## FAQ

<details>
<summary><strong>How are passwords stored and how do I transfer accounts?</strong></summary>

The launcher encrypts passwords in saved profiles using Windows DPAPI for the current Windows user. The script editor can import and export account lists in TXT and BAT formats. Use TXT if your credentials contain characters that BAT cannot represent.

> **Important.** Exported files contain usernames and passwords in plain text. Keep them out of repositories and chats.

</details>

<details>
<summary><strong>How do I hide logins on stream or change the theme?</strong></summary>

Enable **Streamer mode** under **Settings → Launcher settings**. Under **Appearance**, choose a language, light or dark theme and accent colour.

</details>

<details>
<summary><strong>Do I need administrator privileges?</strong></summary>

You can usually start the launcher normally. If the game requires elevated privileges, Windows will show a UAC prompt. A difference in privilege levels can prevent the launcher from filling in login fields or sending shortcuts.

</details>

<details>
<summary><strong>How does the launcher interact with the game?</strong></summary>

The launcher starts `l2.exe` and manages windows through the Win32 API. It does not modify client files or read game memory. For PvP statistics it reads public pages on the server website. Local history is stored in `%LOCALAPPDATA%\L2MenuByBeadLaden\statistics`.

</details>

---

<p align="center">
  Developer · <strong>Elomannor / BeadLaden</strong><br>
  Testing and support · HardGuards / Star&#96;Team
</p>

<p align="center">
  <a href="https://github.com/elomannor/L2MenuByBeadLaden/releases/latest">Download for Windows</a> &nbsp;·&nbsp; <a href="https://www.youtube.com/@BeadLadenL2">YouTube</a> &nbsp;·&nbsp; <a href="#top">Back to top ↑</a>
</p>
