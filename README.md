# Zyphra-ofc
Beyond Point of Sale

The Netlify deploy errored, with the following guidance provided:

The build is failing at [line 28](#L28) due to a lockfile mismatch. The `pnpm-lock.yaml` file is out of sync with the current `overrides` configuration in `package.json`.

**Cause:** The `overrides` field in `package.json` has been modified but `pnpm-lock.yaml` was not regenerated and committed after the change.

**Solution:**

Run the following command locally to regenerate the lockfile, then commit and push the updated file:

```bash
pnpm install --no-frozen-lockfile
```

Then commit the updated lockfile:

```bash
git add pnpm-lock.yaml
git commit -m "Update pnpm lockfile to match package.json overrides"
git push
```

This will sync `pnpm-lock.yaml` with the current configuration and allow Netlify's frozen install to succeed.

The relevant error logs are:

Line 0: Failed during stage 'Install dependencies': dependency_installation script returned non-zero exit code: 1
Line 1: build-image version: 68138673d9c15dfacf49b185c032f01630de8210 (noble-new-builds)
Line 2: buildbot version: 5fbc910911ab627bd228c3352e36f2ec53c5455e
Line 3: Fetching cached dependencies
Line 4: Failed to fetch cache, continuing with build
Line 5: Starting to prepare the repo for build
Line 6: No cached dependencies found. Cloning fresh repo
Line 7: git clone --filter=blob:none https://github.com/MrNadun/3d-pos-web
Line 8: Preparing Git Reference refs/heads/main
Line 9: Installing dependencies
Line 10: mise by @jdx – installing 1 tool
Line 11: mise ⇢ python@3.14.3  6ms · already installed
Line 12: mise ████████████████ 1/1 · installed 0 tools · 1 already installed in 8ms
Line 13: mise ~/.config/mise/config.toml tools: python@3.14.3
Line 14: mise by @jdx – installing 1 tool
Line 20: mise ████████████████ 1/1 · installed 0 tools · 1 already installed in 4ms
Line 21: mise ~/.config/mise/config.toml tools: go@1.26.2
Line 22: v20.20.2 is already installed.
Line 23: Now using node v20.20.2 (npm v10.8.2)
Line 24: Enabling Node.js Corepack
Line 25: pnpm workspaces detected
Line 26: Installing npm packages using pnpm version 10.30.3
Line 27: Scope: all 9 workspace projects
Line 28:  ERR_PNPM_LOCKFILE_CONFIG_MISMATCH  Cannot proceed with the frozen installation. The current "overrides" configuration doesn't m
Line 29: Update your lockfile using "pnpm install --no-frozen-lockfile"
Line 30: Error during pnpm install
Line 31: Failing build: Failed to install dependencies
Line 32: Finished processing build request in 4.267s
