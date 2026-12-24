// The keys on Linux (2026-12-24): the board's are a Mac's, by ⌘, which a Linux keyboard's desktop keeps for itself (Super).
// The server says which system it is on the page's root (data-os; lib/page-linux.mjs, which rewrites what the page says of
// its keys by the same table), and here a press becomes the Mac's it stands for — [mods, code] as runHotkey takes them:
//   Ctrl+Alt          ⌥⌘        the chat, the places
//   Ctrl+Alt+Shift    ⌥⌘⇧       and its T is ⌘T's too, whose own a browser keeps
//   Ctrl+Shift        ⌘         but T and W, a browser's: Ctrl+Alt+W closes a tab
//   Alt+Shift         ⇧⌘
//   Alt+Shift+arrows  ⌥⌘ arrows, and Ctrl+Shift+arrows ⌥⌘⇧'s: GNOME moves between workspaces by Ctrl+Alt and those
//   Ctrl+Alt+[ ]      ⌃⌘←→      Ctrl+Alt+Shift+⏎  ⌃⌥⌘T
// Ctrl and a digit alone is ⌃'s, as it is. AltGr is no Alt here: a layout that composes with it types as ever.
const onLinux = document.documentElement.dataset.os === 'linux';

/** ⌘ held, for a box's own ⌘⏎ or a ⌘-click: Ctrl on Linux. */
const cmdHeld = event => event.metaKey || (onLinux && event.ctrlKey);

const LINUX_NOT = ['KeyT', 'KeyW'];

const LINUX_CTRLALT = {
  BracketLeft: ['ctrlcmd', 'ArrowLeft'],
  BracketRight: ['ctrlcmd', 'ArrowRight'],
};

/** The Mac's press a Linux one stands for, or null: none of the board's. */
function linuxKey(event) {
  const { ctrlKey: ctrl, altKey: alt, shiftKey: shift, code } = event;
  const arrow = code.startsWith('Arrow');

  if (event.metaKey) return null;
  if (alt && shift && !ctrl) return [arrow ? 'altcmd' : 'cmdshift', code];

  if (ctrl && shift && !alt) {
    if (!arrow) return LINUX_NOT.includes(code) ? null : ['cmd', code];
    // a box selects by words with these
    return event.target?.closest?.('input, textarea, select, [contenteditable]') && !event.target.closest('.xterm')
      ? null
      : ['shift', code];
  }

  if (!ctrl || !alt || arrow) return null;
  if (shift) return code === 'Enter' ? ['ctrlalt', 'KeyT'] : ['shift', code];
  return LINUX_CTRLALT[code] || ['altcmd', code];
}
