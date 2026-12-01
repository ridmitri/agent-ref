# Agent Reference repository instructions

## Extension packaging

### Versioning

- Use the `x.x.x.alpha.x` model for testing builds, encoded as the npm/VSIX-compatible SemVer prerelease form `x.x.x-alpha.x` (for example, `1.0.16-alpha.1`).
- Increment the final alpha number for each new testing build of the same prospective release.
- Use the stable `x.x.x` form only for release builds.

Build the VS Code extension as a VSIX with:

```sh
npm run package:extension
```

The `package:extension` script in `package.json` creates `./build/` and writes the versioned VSIX there. Always use this script; do not leave generated VSIX artifacts in the repository root. The package command runs the extension prepublish compilation step automatically. Verify the resulting artifact is under `build/` before handoff.
