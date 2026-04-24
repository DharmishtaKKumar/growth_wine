# Impact Analysis: `ios/.xcode.env.local` NODE_BINARY Fix

## Change summary

Single line in [`ios/.xcode.env.local`](../ios/.xcode.env.local):

```diff
- export NODE_BINARY=/opt/homebrew/Cellar/node/25.4.0/bin/node
+ export NODE_BINARY=$(command -v node)
```

The hardcoded Homebrew Cellar path pointed at a node version that no longer exists (upgraded from `25.4.0` → `25.9.0`), which broke the Hermes `[CP-User] Replace Hermes` build-phase script and caused `xcodebuild` to exit 65.

## Scope of the change

- Single line in a **gitignored, machine-local** file.
- Not versioned, so no other developer, CI runner, or branch is affected. Only this Mac.
- Android build pipeline is completely untouched (it doesn't read this file).
- No JavaScript, no app code, no runtime behavior, no shipped binary semantics changed. Same compiled output as before — just resolvable now.

## What actually consumes `NODE_BINARY`

The variable is sourced by iOS CocoaPods build-phase scripts at `xcodebuild` time. Scripts that invoke `$NODE_BINARY` include:

- `[CP-User] [Hermes] Replace Hermes for the right configuration` (the one that was failing)
- `Bundle React Native code and images` (JS bundle produced into the `.app`)
- React Native codegen scripts (`[RN]Check rncore`, `[RN]Check FBReactNativeSpec`, `[CP-User] Config codegen`)
- `[CP-User] [RNFB] Core Configuration` and `[RNFB] Crashlytics Configuration` (Firebase)

All of these ran fine in the successful rebuild, so Debug builds across Hermes, Fabric/codegen, JS bundling, and Firebase config are all verified working. Release builds use the same phases, so they get the fix too.

## What is NOT affected

- **Metro dev server / `npm run start`** — uses node from your shell's PATH directly, never read `.xcode.env.local`.
- **The root [`ios/.xcode.env`](../ios/.xcode.env) (versioned)** — already did `$(command -v node)`; the local override was just shadowing it with a stale path. The local file is now effectively redundant but harmless.
- **Any other package or native module** — none of them resolve node through this variable.

## New failure modes introduced (small)

- If you switch to `nvm` and your shell-managed node isn't visible to Xcode's non-interactive shell, `$(command -v node)` would resolve to empty and scripts would fail with a clear `node: command not found`. The mitigation (sourcing nvm) is documented in the comments at the top of [`ios/.xcode.env`](../ios/.xcode.env). Currently on Homebrew node at `/opt/homebrew/bin/node`, which is on Xcode's default PATH, so this isn't a live concern.
- Versus the previous hardcoded path, this is strictly more robust — `brew upgrade node` will no longer break iOS builds.

## Bottom line

Local-only tooling fix, zero blast radius beyond this machine's iOS build, and it eliminates a recurring break-on-upgrade footgun. No follow-up cleanup needed.
