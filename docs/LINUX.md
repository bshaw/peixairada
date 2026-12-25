# peixAIrada on Linux

The board runs on Linux as a service of yours, in [a window of its own](#the-window) or in your browser: Firefox, Chrome
or Chromium. The Mac app (`mac/`) is not there; the window does part of what it does. Made and checked on Fedora 45 with GNOME on Wayland; what it uses is
`/proc`, systemd and the freedesktop services, so other distributions should do. Of those, Debian 13 has been tried:
the unit tests and the service, in a container.

## Install

You need Node ≥ 22.13, a C++ compiler, make and Python (npm compiles the terminals' module, which ships no Linux
binary), and Claude Code, signed in. From the checkout, in the shell you use every day:

```sh
scripts/doctor.sh         # what is missing, and the dnf or apt command that installs it
make install              # the packages, and the service, started at login on 127.0.0.1:7331
scripts/service.sh open   # the board in your browser, with its key
```

`scripts/service.sh` is `scripts/launchd.sh` by another name: `install`, `restart`, `status`, `logs`, `open`, `print`,
`uninstall`. The unit is `~/.config/systemd/user/peixairada.service`, and `print` shows it before anything is written.
It takes this shell's `PATH` and its `node`: install again after switching Node versions. With no systemd, `npm start`
runs the board by hand.

`install` also puts peixAIrada among your desktop's programs. Its launcher opens the window, or the browser where the
window cannot be, and starts the board first if it was stopped; a right click on it has *Open in the Browser*. It wears
the icon you pick in *Settings › Appearance*.

The board's state is in `$XDG_STATE_HOME/peixairada` (`~/.local/state/peixairada`), its setup in
`~/.config/peixairada`. `scripts/service.sh uninstall` leaves both.

**What each optional program adds**

| Program | Adds |
|---|---|
| `gjs`, `libadwaita`, WebKitGTK 6 | the window (GNOME comes with the first two) |
| `xdg-open` | `scripts/service.sh open`, and links opened from the board |
| `zenity` | installing a plugin: the board asks you outside the page, and without it refuses |
| `secret-tool` | a Jira token kept in your keyring |
| `systemd-inhibit` | keeping the computer awake, the lid closed too |
| `lsof` | background commands known to have ended; VS Code Web |

## The window

`scripts/service.sh app`, or the launcher. It is the same board and the same server: the window can be shut, and the
browser used beside it. It adds:

- **Web pages beside a chat**, as the app's: pull requests, links, VS Code. The board logs you in nowhere: one you log in to
  keeps its own cookies. Ctrl+Shift+F finds in the one that has the keys, and a video there can have the whole screen.
- **The dock's count**: chats asking you plus chats with a new reply, where the dock draws one (Ubuntu's, Dash to Dock,
  KDE's).
- **The tray**: how many ask, each a press away, and the server's own trouble. With a tray, closing the window leaves it
  there, and *Quit* is in its menu and the window's (Ctrl+Shift+Q); without one, closing quits. GNOME shows a tray only with an
  extension, *AppIndicator and KStatusNotifierItem Support*: Ubuntu has it on, Fedora in its packages.
- **Answering from a notification**: *Yes*, *Done* and *In an hour*.
- **Starting at login**, if you tick it in the window's menu: it begins in the tray, or shows itself where there is none.
  It is an entry in `~/.config/autostart`, which `scripts/service.sh uninstall` takes away. The board is a service, and
  starts at login either way.

Only the board's own page can ask anything of the window, and only at its own address: a page beside a chat cannot. The
window loads the board once the server has proved it holds the key.

## Notifications

Your desktop shows an alert once, by the first of these that is there:

- **The window**, in the tray too. A press opens the chat in it.
- **A tab allowed to**: turn *Settings › General › Notifications* off and on again, and the browser asks. A press on one
  brings that tab to the front, at the chat.
- **The board itself**, with neither open. A press opens the chat in a new tab.

GNOME lists the window's and the board's under peixAIrada in *Settings › Notifications*, a tab's under your browser. Do
Not Disturb holds them all. Restarting the board takes its own away.

## Keys

Super is the desktop's, so the board's keys go by Ctrl, Alt and Shift. The page, its tips and its *Keyboard shortcuts*
already say them this way; [the guide](GUIDE.md#keys) lists the Mac's, which read here as:

| On a Mac | On Linux |
|---|---|
| ⌥⌘ and a key | Ctrl+Alt and it |
| ⌥⌘⇧ and a key | Ctrl+Alt+Shift and it |
| ⌘ and a key | Ctrl+Shift and it |
| ⇧⌘ and a key | Alt+Shift and it |
| ⌥⌘ and an arrow | Alt+Shift and it |
| ⌥⌘⇧ and an arrow | Ctrl+Shift and it (outside a text box) |
| ⌘T · ⌘W | Ctrl+Alt+Shift+T · Ctrl+Alt+W: the plain ones are the browser's |
| ⌃⌘← ⌃⌘→ · ⌃⌥⌘T | Ctrl+Alt+[ and ] · Ctrl+Alt+Shift+⏎ |
| ⌘⏎ · ⌘-click · ⌃⌘F | Ctrl+⏎ · Ctrl-click · F11 |

But for F11, the browser's own full screen, none of these is a key Firefox or Chrome keeps for itself, nor one of GNOME's
defaults. A key your desktop has taken never reaches the page. Ctrl+Alt+T is a terminal on Ubuntu, for one: free it in
the desktop's keyboard settings, or use the board's own buttons.

## What is not there

- What only the Mac app does: the notch, keys that work while another program is in front, a reply typed into a
  notification, a page's picture given to Claude, a plugin's program drawn in a tab.
- Installing Zed from the board. One already installed is found.
- KDE's `kdialog` for the question before a plugin: `zenity` asks it there too. In `kdialog`'s questions Enter presses
  the yes, and with the buttons changed round a yes would be exit code 1, which a program that failed can give as well.

## When something is off

- **The page asks for the key and the button does nothing**: a browser from Snap or Flatpak may not read hidden
  folders, where the page that carries the key is written. Use one from your distribution's packages for the board.
- **The server ends as it draws a chat's icon**: Node without its language data. On Fedora it is a package of its own,
  `nodejs26-full-i18n`; `scripts/doctor.sh` looks for it.
- **`npm ci` fails to compile**: a compiler under another name is given as `CXX=g++-16 CC=gcc-16 make install`.
- **The launcher opens the browser, not the window**: something of the window's is missing, and `scripts/doctor.sh` says
  what.
- **Anything else**: `scripts/service.sh logs`; the window's own is in the desktop's journal (`journalctl --user -b`).

## Hacking

`scripts/linux.sh` runs the checks in a Fedora container (podman or docker), as CI does. It copies the working tree in,
mounts nothing, and gives the container no network:

```sh
scripts/linux.sh check
scripts/linux.sh test [test/<file>...]       # SHARD=1/2 for a part
scripts/linux.sh scenarios [<name>...]       # OUT=<folder> for the pictures; BROWSER=firefox for Firefox
scripts/linux.sh app [<name>...]             # the window for real, on a desktop with no screen
scripts/linux.sh service                     # the unit, for real, in a booted Fedora
```

A Linux's code is in files of its own (`lib/platform.mjs`, `server/linux/`, `lib/page-linux.mjs`,
`public/js/linux-keys.js`, `scripts/systemd.sh`, the window's `linux/app/`). A test of what only one system has says so with `ON_MAC` or
`ON_LINUX` (`lib/testserver.mjs`), a scenario with `meta.mac`. The page's source stays a Mac's, and is put in Linux's
words as it is served.

The window is GTK's, in JavaScript (`gjs`), run from the checkout: nothing to build. What it decides is in
`linux/app/rules.mjs`, which imports nothing of GTK's and is tested as any module (`test/linux-app.test.mjs`); what it
does is checked by `npm run app`, on a D-Bus, a compositor and a home of its own. Never start `linux/app/main.mjs` to try a
change: it opens on your desktop, on your own board.

## Open

- The window has been tried on GNOME alone.
