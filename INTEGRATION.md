# The integration branch: testing on Linux

This branch exists only on the fork (`bshaw/peixairada`). It is upstream `main` with every branch that will become a PR
merged in, so the Mac and a Linux machine test one commit side by side. It is rebuilt and force-pushed: pull with
`git fetch && git reset --hard origin/integration`, never a merge. **Do not commit to it or push it**, only report.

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
