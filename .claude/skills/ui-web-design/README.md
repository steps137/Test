# Standalone ui-web-design 0.1.1

Transfer the entire `ui-web-design` directory, including `manifest.json`. Component styling version: 0.3.0. Preview needs Node.js and a browser supporting ES modules, dialog and CSS subgrid. No other skills, common, source project or npm dependencies are required.

## Verify and preview

Open a terminal **inside the transferred ui-web-design**. Verify the delivery:

```sh
node verify.mjs
```

Start the viewer:

```sh
node serve.mjs
```

The server prints its loopback address; default port is 4180. `/` opens the [workshop](examples/index.html); `/examples/pairs.html` opens [control pairs](examples/pairs.html). If busy, set another port, e.g. PowerShell `$env:PORT='4183'`. Stop with Ctrl+C. Direct Node commands on Windows do not require npm.ps1 or ExecutionPolicy changes. Do not preview ES modules through `file://`.

Copies work under `.agents/skills/ui-web-design` and `.claude/skills/ui-web-design`: tools derive their root from their own files. Parent directory names do not affect asset paths. The server serves only local manifest-listed HTML/CSS/JS/WOFF2; read instructions/licenses as local files.

## Contents and verified boundary

- [SKILL.md](SKILL.md): application; [components.md](references/components.md): setup/component contract.
- [browser-checks.md](references/browser-checks.md): check route; [control-pairs.md](references/control-pairs.md): expected answers, read after saving observations.
- `examples/`: standalone HTML/CSS/JS; `assets/`: components, icons, preferences/splitters and local fonts.
- [OFL](licenses/OFL.txt), [provenance](licenses/PROVENANCE.md), and an OFL copy beside fonts.
- [manifest.json](manifest.json), verify.mjs, serve.mjs, package.json: standalone delivery tools.
- [acceptance.md](acceptance.md): completed checks and limitations.

The manifest records exact names, bytes and SHA-256 for every file except itself. The verifier rejects extra files, changed bytes and local Markdown links/fragments or static HTML/CSS/JS dependencies escaping the root, even if a neighboring target exists. It checks OFL presence/equality and WOFF2 signatures. External HTTP/HTTPS/mailto documentation URLs are listed without fetching; external runtime resources are forbidden. Static string-reference analysis neither executes JavaScript nor proves browser behavior.

Status remains **DRAFT_NOT_BROWSER_VERIFIED**. FILE/HTTP packaging checks are distinct from visual acceptance. The author-code/text license is UNKNOWN; the known font OFL is preserved. Outer-package integration proposals are unnecessary to run this skill. English common instructions are an integration derivative; example UI strings retain their source language.
