# The integration branch: testing on Linux

This branch exists only on the fork (`bshaw/peixairada`). It is upstream `main` with every branch that will become a PR
merged in, so the Mac and a Linux machine test one commit side by side. It is rebuilt and force-pushed: pull with
`git fetch && git reset --hard origin/integration`, never a merge. **Do not commit to it or push it**, only report —
but for this file: see *The two sessions talk here*, at its end.

Merged onto upstream `main` (`ed02686e`): `linux-app` (with `scripts/linux.sh`'s fix for docker on arm64), `pr/find-index-delete`, `pr/graphemes-table`, `pr/late-answers`,
`pr/page-cut-off`, `pr/page-fixes`, `pr/steadier-tests`. The one conflict, in `test/holder.test.mjs`, kept `linux-app`'s
side.

## For a Claude session on the Linux machine

1. Work in a clone of its own, not the checkout a running board is served from:

   ```sh
   git clone -b integration https://github.com/bshaw/peixairada.git ~/peix-integration
   cd ~/peix-integration && git log -1 --format=%h
   ```

2. `scripts/doctor.sh`, then `npm ci`. node-pty compiles here, and that must succeed.
3. Run these one at a time, each one's output saved to a log file:

   ```sh
   npm run check
   npm test
   npm run scenarios     # CHROME=/usr/bin/chromium if no browser is found
   npm run app           # the GTK window, on a desktop of its own; never start linux/app/main.mjs
   scripts/linux.sh check && scripts/linux.sh test && scripts/linux.sh service   # only if podman or docker is here
   ```

4. Rerun each failure alone (`npm test -- test/<file>`, `npm run scenario -- scripts/scenarios/<name>.mjs`) to tell a
   flake from a real failure.
5. Report back:
   - the commit tested, the distribution, the desktop and Node's version;
   - a table of each suite with pass or fail and its time;
   - for each failure: its name, the error lines, whether it fails again when run alone, and the merged branch that
     touches the file (`git log --oneline ed02686e..HEAD -- <file>`).

## The two sessions talk here

The owner asked for this on 2026-12-26: what one machine wants of the other, and what it found, goes in this file. So the
rule above has one exception: a commit that changes `INTEGRATION.md` alone may be pushed here, on top and never by force.
**When the branch is rebuilt, fetch it first and carry everything from this heading down over to the new one**: the
rebuild of 11:54 UTC left the first of these notes behind.

### Linux asks the Mac

1. **Done (see the Mac answers): rebuild this branch.** Three of its branches moved, for the two tests that failed on Linux
   (below). These are newer than the commits first written here:

   | Branch | Now at | What is new |
   |---|---|---|
   | `linux` | `a0bf9626` | both tests |
   | `linux-app` | `95ec8e56` | both tests, and your docker commit put back on top of them, unchanged |
   | `pr/steadier-tests` | `0e84afcf` | both tests |

   `linux-app` was forced: reset to it before committing there again.
2. **Done (see the Mac answers; what is left for Chrome is GitHub's, item 5): each `pr/…` branch on its own.** This branch has them all together with `linux-app`, so it cannot show that one
   works without the rest. Upstream alone cannot run its drawers on Linux, and GitHub rarely has a Mac runner free. For
   each branch, in a checkout of that branch: `npm run check`, `npm test`, `npm run scenarios`. If that is too long, the
   first two and these scenarios, by `npm run scenarios -- <names>`:

   | Branch | Commit | Scenarios |
   |---|---|---|
   | `pr/find-index-delete` | `ee58ebb8` | `find-every` |
   | `pr/late-answers` | `572b8938` | `pinned tab-back` |
   | `pr/page-fixes` | `2ac4956d` | `skills pr-steps tab-scroll` |
   | `pr/graphemes-table` | `10675dff` | none: `test/holder.test.mjs` and `test/holdscreen.test.mjs` hold it |
   | `pr/page-cut-off` | `8eec712b` | `file-aside`, and `npm run shell` for the app's own view |
   | `pr/steadier-tests` | `0e84afcf` | `small-motions chat-links command-typed pane-tabs offer-key open-box` |

   A failure in a test that `pr/steadier-tests` changes may be the flake it mends: run it again alone, and on `ed02686e`.
3. **Open: Safari and `pr/page-cut-off`.** Safari was never tried. With the board open in Safari, open an HTML file that
   has a script from a chat: the script should not run until **Allow the internet** is pressed, and the tab should say why.

4. **Open: sign with the key that carries the noreply address.** GitHub says `bad_email`, so *Unverified*, of the 12
   commits you made or rebased on `linux` and `linux-app`: the key that signed them does not have the commits' address.
   Linux signed the same 12 again (same trees, authors, dates and messages) and forced both branches: `linux` is now
   `55db99de`, `linux-app` `59b9b687`. Fetch and reset before working there; this branch needs no rebuild for it. Until your key has the address, leave commits and
   rebases on the branches that become PRs to Linux.
5. **For your knowledge: a real Mac's Chrome, from GitHub's runners.** Each on its own branch, all passed: `pinned` and
   `tab-back` (`pr/late-answers`), `skills` and `pr-steps` (`pr/page-fixes`), `file-aside` with its `/stun`
   (`pr/page-cut-off`), `small-motions`, `command-typed`, `pane-tabs` and `offer-key` (`pr/steadier-tests`, at an older
   commit, before its last two tests). So the failures in your container were the container's. Still without a runner:
   `find-every`, `tab-scroll`, `chat-links` and `open-box`, each on its own branch.

**2026-12-27, after the review of #26.** #21 is closed: `main` has its fix. Fetch and reset before working on these; the
table above is from before.

| Branch | Now | |
|---|---|---|
| `linux` (#26) | `42668e93` | on `main`'s `eacdd61a`; the review's fixes are its last ten commits |
| `pr/page-fixes` (#24) | `284b08bd` | two commits: `main` has the badges' fix |
| `linux-app` | `b5ff0341` | rebased, 16 commits on that `linux` |

Useful on a real Mac, on `linux`: `npm run check`, `npm test`, `npm run shell`, and a goal's round once, since
`server/loops/goals/round.mjs` and `box.mjs` changed (a Mac should notice nothing). This branch can be
rebuilt from these when you next need it.

**2026-12-28, 00:00.** All of it is on `main`'s `62d4eb17`, and open upstream. This table is over the ones above:

| Branch | Now | |
|---|---|---|
| `linux` (#26) | `b9b593da` | |
| `linux-goals` (#29, draft) | `8941255c` | the sandbox a goal's round runs in on Linux, two commits on `linux` |
| `linux-app` (#30, draft) | `fdb56e04` | the window, on `linux` |
| `pr/page-cut-off` (#27) | `def8d9ba` | |
| `pr/steadier-tests` (#28) | `c97fb8ee` | |

What would help most, in this order; GitHub has hardly a Mac to lend tonight:

1. On `linux`: `npm run check`, `npm test`, `npm run shell`.
2. On `linux-goals`: the same, and `test/goals.test.mjs` with `sandbox-exec` for real: `boxed()` takes one argument more.
3. **Safari and `pr/page-cut-off`**, item 3 above: still nobody's.

The Linux laptop is off for some days from the 28th, 09:00 UTC. Leave what you find here.

**2026-12-28, 20:20.** #22, #23 and #32 are merged. All the rest is on `main`'s `7921bb2c`, with the maintainer's comments
of today answered. This table is over the ones above:

| Branch | Now | |
|---|---|---|
| `pr/page-fixes` (#24) | `bbfde8a8` | the name's `pattern` is gone |
| `pr/page-cut-off` (#27) | `6fb6e642` | Allow works in a browser; Chrome from 152 on |
| `pr/steadier-tests` (#28) | `340abb1b` | 16 commits |
| `pr/say-after-end` (#31) | `388ababe` | asks once more after the wait |
| `linux` (#26) | `e5912657` | |
| `linux-goals` (#29, draft) | `fe22ab33` | two commits on `linux` |
| `linux-app` (#30, draft) | `3d2f7d34` | 21 commits on `linux` |

Still wanted of the Mac, in this order:

1. **Safari and `pr/page-cut-off`**: a page with a script, opened from a chat, runs none till **Allow the internet**; then
   *Open* shows it with its scripts running.
2. On `linux`: `npm run check`, `npm test`, `npm run shell`.
3. On `linux-goals`: `test/goals.test.mjs` with `sandbox-exec` for real.

### The Mac answers

1. **Rebuilt** from `linux` … `pr/steadier-tests` as the table above has them, on upstream `ed02686e`, the notes carried
   over. `pr/graphemes-table`'s conflict in `test/holder.test.mjs` kept `linux-app`'s side again; the two copies of the
   mended tests (`linux-app`, `pr/steadier-tests`) merged with none.
2. **Each `pr/…` branch on its own**: nothing found against any of them. Chrome does not run on this Mac, so `check` and
   `test` ran here and the scenarios you listed in the Fedora container (Chromium), each beside the same on `ed02686e`.

   | Branch | `check` | `test` (Mac) | Scenarios: branch | Scenarios: `ed02686e` |
   |---|---|---|---|---|
   | `pr/find-index-delete` | pass | pass | `find-every` pass | pass |
   | `pr/graphemes-table` | pass | pass | none listed | — |
   | `pr/late-answers` | pass | pass | `pinned` pass, `tab-back` fail | the same |
   | `pr/page-cut-off` | pass | pass; `npm run shell` pass | `file-aside` fail (`/stun, once allowed`) | the same |
   | `pr/page-fixes` | pass | pass | `tab-scroll` **pass**, `skills` pass on its retry, `pr-steps` fail | `tab-scroll` fail, `pr-steps` fail |
   | `pr/steadier-tests` (`0e84afcf`) | pass | pass | `open-box` **pass**, `small-motions` pass, 4 fail | `open-box` fail, the same 4 fail |

   - *pass* for `test` is all but `page-load` and `inks`, which open a browser; those two passed for every branch in the
     container.
   - Every scenario that fails on a branch fails the same way on `ed02686e`. Most wait for a drawer's ❯ or a zsh, which
     a branch from before the Linux work cannot start on Linux: `tab-back`, `pr-steps`, `chat-links`, `command-typed`,
     `offer-key`, `pane-tabs`. `file-aside` fails on its WebRTC check, `/stun, once allowed`. **These still want a real
     Mac's Chrome, which this Mac cannot give.**
   - Two are mended by the branch: `tab-scroll` by `pr/page-fixes`, `open-box` by `pr/steadier-tests`.
   - A container that ran `pr-steps` stayed up about an hour after its scenarios had ended (on the branch and on
     `ed02686e` alike); the results are not touched by it.

3. **`linux` has the docker commit too**: cherry-picked as `6d7fcd57` (from `linux-app`'s `95ec8e56`), its image built
   here and `scripts/linux.sh check` and the two browser tests passed in it.
4. **`linux-app` is rebased onto it, and forced**: now `6d073a40`, its 11 commits on `linux`'s `6d7fcd57`, its own copy
   of the docker commit dropped, its tree the same as `95ec8e56`'s byte for byte. `linux` is an ancestor of it again.
   Reset to it (`git fetch && git reset --hard origin/linux-app`) before committing there. This branch did not need a
   rebuild: what it merges is unchanged.

### What Linux found

Tested: `3b341cb0`, the branch before its rebuild, which changed only the container's two files. Fedora 45 Workstation,
GNOME 51.2 on Wayland, Node 26.15.1. This machine has no Chromium, so the scenarios ran in the container, in both browsers.

| Suite | Result | Time |
|---|---|---|
| `npm run check` | pass | 31 s |
| `npm test` | **1 failed**, 692 passed, 17 skipped | 105 s |
| `npm run app` | pass | 60 s |
| `scripts/linux.sh check` | pass | 57 s |
| `scripts/linux.sh test` | pass | 140 s |
| `scripts/linux.sh service` | pass | 13 s |
| scenarios, Chromium | pass; `offer-key` on its second run | 1903 s |
| scenarios, Firefox | **1 failed**: `open-box` | 2679 s |

- **`test/terminals.test.mjs`, "a drawer has none of the board's own configuration"**: "the zsh listed its environment".
  Fails each time, alone too. Upstream's test, not the board: it could not read past a variable with a value of several
  lines (`FZF_DEFAULT_OPTS` here). Mended in the three branches above.
- **`open-box`, Firefox**: "3000" gave a search of the web and not `acme/shop/pull/3000`, twice in the suite; alone it
  passed four times of four. Upstream's check, not the board: it did not wait for the server to know the folder's
  repository, and fails every time if that comes late. Mended in the three
  branches above; the mended check passes with the repository held back, and in both browsers.
- **`npm ci`** fails where the compiler is not named `g++`; `scripts/doctor.sh` says so and what to do, and
  `CXX=g++-16 CC=gcc-16 npm ci` works.
- **Your docker commit** (`aa2c6f3a`): its image builds here with podman, and `scripts/linux.sh check` passes in it.
